import { neon } from '@neondatabase/serverless';

function gerarUnidadesValeVerde() {
  const nomes = [
    'Carlos Eduardo Silva', 'Mariana Costa Lima', 'Roberto Almeida Santos', 'Fernanda Oliveira Souza',
    'João Pedro Nascimento', 'Patrícia Gomes Rocha', 'Lucas Mendes Ferreira', 'Juliana Alves Pereira',
    'Marcos Vinícius Barbosa', 'Camila Ribeiro Martins', 'Rafael Araújo Correia', 'Beatriz Monteiro Dias'
  ];
  const lista = [];
  let idx = 1;
  for (let b = 1; b <= 5; b++) {
    for (let andar = 1; andar <= 9; andar++) {
      for (let f = 1; f <= 4; f++) {
        const ap = `${andar}0${f}`;
        const nome = nomes[(idx - 1) % nomes.length];
        const first = nome.split(' ')[0].toLowerCase();
        lista.push({
          bloco: `Bloco ${b}`,
          ap,
          proprietario: `${nome} (B${b}-${ap})`,
          whatsapp: `(82) 99${String(100 + idx).slice(-3)}-${String(4000 + idx).slice(-4)}`,
          email: `${first}.b${b}ap${ap}@email.com`,
          adimplente: idx % 25 !== 0
        });
        idx++;
      }
    }
  }
  return lista;
}

export default async function handler(req, res) {
  if (!process.env.DATABASE_URL) {
    return res.status(503).json({ error: 'DATABASE_URL não configurada na Vercel.' });
  }

  const sql = neon(process.env.DATABASE_URL);

  try {
    await sql`
      CREATE TABLE IF NOT EXISTS condominios (
        id SERIAL PRIMARY KEY,
        slug TEXT UNIQUE NOT NULL,
        nome TEXT NOT NULL,
        cidade TEXT DEFAULT '',
        prazo_salao INT NOT NULL DEFAULT 7,
        prazo_churras INT NOT NULL DEFAULT 2,
        taxa_salao NUMERIC(10,2) NOT NULL DEFAULT 150.00,
        taxa_churras NUMERIC(10,2) NOT NULL DEFAULT 0.00,
        atualizado_por TEXT DEFAULT 'Padrão do sistema'
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS usuarios_perfis (
        id SERIAL PRIMARY KEY,
        condominio_id INT REFERENCES condominios(id) ON DELETE CASCADE,
        nome TEXT NOT NULL,
        perfil TEXT NOT NULL,
        email TEXT DEFAULT '',
        whatsapp TEXT DEFAULT '',
        ativo BOOLEAN NOT NULL DEFAULT TRUE
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS unidades (
        id SERIAL PRIMARY KEY,
        condominio_id INT REFERENCES condominios(id) ON DELETE CASCADE,
        bloco TEXT NOT NULL,
        ap TEXT NOT NULL,
        proprietario TEXT NOT NULL,
        whatsapp TEXT DEFAULT '',
        email TEXT DEFAULT '',
        adimplente BOOLEAN NOT NULL DEFAULT TRUE,
        UNIQUE(condominio_id, bloco, ap)
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS reservas (
        id SERIAL PRIMARY KEY,
        condominio_id INT REFERENCES condominios(id) ON DELETE CASCADE,
        espaco_id TEXT NOT NULL,
        unidade_id INT REFERENCES unidades(id) ON DELETE CASCADE,
        data_evento TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'confirmada',
        valor NUMERIC(10,2) NOT NULL DEFAULT 0,
        lancado_boleto BOOLEAN NOT NULL DEFAULT FALSE,
        chaves_entregues BOOLEAN NOT NULL DEFAULT FALSE,
        observacao_financeira TEXT DEFAULT '',
        observacao_portaria TEXT DEFAULT ''
      );
    `;

    const existentes = await sql`SELECT COUNT(*)::int AS total FROM condominios`;
    if (existentes[0].total === 0) {
      const [vv] = await sql`
        INSERT INTO condominios (slug, nome, cidade, prazo_salao, prazo_churras, taxa_salao, taxa_churras)
        VALUES ('vale-verde-clube-2', 'Vale Verde Clube 2', 'Maceió - AL', 7, 2, 150.00, 0.00)
        RETURNING id
      `;

      const unidadesVV = gerarUnidadesValeVerde();
      await sql`
        INSERT INTO unidades (condominio_id, bloco, ap, proprietario, whatsapp, email, adimplente)
        SELECT ${vv.id}, x.bloco, x.ap, x.proprietario, x.whatsapp, x.email, x.adimplente
        FROM json_to_recordset(${JSON.stringify(unidadesVV)}) AS x(
          bloco TEXT, ap TEXT, proprietario TEXT, whatsapp TEXT, email TEXT, adimplente BOOLEAN
        )
        ON CONFLICT (condominio_id, bloco, ap) DO NOTHING
      `;

      await sql`
        INSERT INTO usuarios_perfis (condominio_id, nome, perfil, email, whatsapp)
        VALUES
          (${vv.id}, 'Administração Geral', 'Gestão (Síndico/Admin)', 'sindico@valeverde2.com', '(82) 99999-0001'),
          (${vv.id}, 'Portaria Principal', 'Coordenação / Portaria', 'portaria@valeverde2.com', '(82) 99999-0002')
      `;
    }

    if (req.method === 'GET') {
      const condominios = await sql`SELECT * FROM condominios ORDER BY id ASC`;
      const perfis = await sql`SELECT * FROM usuarios_perfis ORDER BY id ASC`;
      const unidades = await sql`SELECT * FROM unidades ORDER BY bloco ASC, ap ASC`;
      const reservas = await sql`SELECT * FROM reservas ORDER BY data_evento ASC, id DESC`;
      return res.status(200).json({ mode: 'cloud', condominios, perfis, unidades, reservas });
    }

    if (req.method === 'POST') {
      const { action, payload } = req.body;

      if (action === 'criar_condominio') {
        const slugBase = payload.nome
          .toLowerCase()
          .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
        const slug = `${slugBase}-${String(Date.now()).slice(-4)}`;

        const [novo] = await sql`
          INSERT INTO condominios (slug, nome, cidade, prazo_salao, prazo_churras, taxa_salao, taxa_churras)
          VALUES (${slug}, ${payload.nome}, ${payload.cidade || ''}, ${payload.prazoSalao ?? 7}, ${payload.prazoChurras ?? 2}, ${payload.taxaSalao ?? 150}, ${payload.taxaChurras ?? 0})
          RETURNING *
        `;

        const qtdBlocos = Number(payload.qtdBlocos || 0);
        const qtdAndares = Number(payload.qtdAndares || 0);
        const apsPorAndar = Number(payload.apsPorAndar || 0);

        if (qtdBlocos > 0 && qtdAndares > 0 && apsPorAndar > 0) {
          const lote = [];
          for (let b = 1; b <= qtdBlocos; b++) {
            for (let a = 1; a <= qtdAndares; a++) {
              for (let f = 1; f <= apsPorAndar; f++) {
                lote.push({
                  bloco: `Bloco ${b}`,
                  ap: `${a}0${f}`,
                  proprietario: `Proprietário B${b}-${a}0${f}`,
                  whatsapp: '',
                  email: '',
                  adimplente: true
                });
              }
            }
          }
          await sql`
            INSERT INTO unidades (condominio_id, bloco, ap, proprietario, whatsapp, email, adimplente)
            SELECT ${novo.id}, x.bloco, x.ap, x.proprietario, x.whatsapp, x.email, x.adimplente
            FROM json_to_recordset(${JSON.stringify(lote)}) AS x(
              bloco TEXT, ap TEXT, proprietario TEXT, whatsapp TEXT, email TEXT, adimplente BOOLEAN
            )
            ON CONFLICT (condominio_id, bloco, ap) DO NOTHING
          `;
        }
        return res.status(200).json({ ok: true, condominio: novo });
      }

      if (action === 'excluir_condominio') {
        await sql`DELETE FROM condominios WHERE id = ${payload.id}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'salvar_config') {
        await sql`
          UPDATE condominios SET
            prazo_salao = ${payload.prazoSalao},
            prazo_churras = ${payload.prazoChurras},
            taxa_salao = ${payload.taxaSalao},
            taxa_churras = ${payload.taxaChurras},
            atualizado_por = ${payload.atualizadoPor}
          WHERE id = ${payload.condominioId}
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'criar_perfil') {
        await sql`
          INSERT INTO usuarios_perfis (condominio_id, nome, perfil, email, whatsapp, ativo)
          VALUES (${payload.condominioId}, ${payload.nome}, ${payload.perfil}, ${payload.email || ''}, ${payload.whatsapp || ''}, TRUE)
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'alternar_perfil') {
        await sql`UPDATE usuarios_perfis SET ativo = NOT ativo WHERE id = ${payload.id}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'excluir_perfil') {
        await sql`DELETE FROM usuarios_perfis WHERE id = ${payload.id}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'upsert_unidade') {
        await sql`
          INSERT INTO unidades (condominio_id, bloco, ap, proprietario, whatsapp, email, adimplente)
          VALUES (${payload.condominioId}, ${payload.bloco}, ${payload.ap}, ${payload.proprietario}, ${payload.whatsapp || ''}, ${payload.email || ''}, TRUE)
          ON CONFLICT (condominio_id, bloco, ap) DO UPDATE SET
            proprietario = EXCLUDED.proprietario,
            whatsapp = EXCLUDED.whatsapp,
            email = EXCLUDED.email
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'importar_unidades') {
        await sql`
          INSERT INTO unidades (condominio_id, bloco, ap, proprietario, whatsapp, email, adimplente)
          SELECT ${payload.condominioId}, x.bloco, x.ap, x.proprietario, x.whatsapp, x.email, TRUE
          FROM json_to_recordset(${JSON.stringify(payload.lista)}) AS x(
            bloco TEXT, ap TEXT, proprietario TEXT, whatsapp TEXT, email TEXT
          )
          ON CONFLICT (condominio_id, bloco, ap) DO UPDATE SET
            proprietario = EXCLUDED.proprietario,
            whatsapp = EXCLUDED.whatsapp,
            email = EXCLUDED.email
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'excluir_unidade') {
        await sql`DELETE FROM unidades WHERE id = ${payload.id}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'excluir_bloco') {
        await sql`DELETE FROM unidades WHERE condominio_id = ${payload.condominioId} AND bloco = ${payload.bloco}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'alternar_adimplencia') {
        await sql`UPDATE unidades SET adimplente = NOT adimplente WHERE id = ${payload.id}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'criar_reserva') {
        const conflito = await sql`
          SELECT id FROM reservas
          WHERE condominio_id = ${payload.condominioId}
            AND espaco_id = ${payload.espacoId}
            AND data_evento = ${payload.dataEvento}
            AND status = 'confirmada'
        `;
        if (conflito.length > 0) {
          return res.status(409).json({ error: 'Esta data acabou de ser reservada por outro morador!' });
        }
        await sql`
          INSERT INTO reservas (condominio_id, espaco_id, unidade_id, data_evento, status, valor, lancado_boleto, observacao_financeira)
          VALUES (${payload.condominioId}, ${payload.espacoId}, ${payload.unidadeId}, ${payload.dataEvento}, 'confirmada', ${payload.valor}, ${payload.lancadoBoleto}, ${payload.observacaoFinanceira})
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'cancelar_reserva') {
        await sql`
          UPDATE reservas SET
            status = ${payload.status},
            valor = ${payload.valor},
            lancado_boleto = ${payload.lancadoBoleto},
            observacao_financeira = ${payload.observacaoFinanceira}
          WHERE id = ${payload.id}
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'marcar_boleto') {
        await sql`UPDATE reservas SET lancado_boleto = TRUE WHERE id = ${payload.id}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'atualizar_portaria') {
        await sql`
          UPDATE reservas SET
            chaves_entregues = ${payload.chavesEntregues},
            observacao_portaria = ${payload.observacaoPortaria || ''}
          WHERE id = ${payload.id}
        `;
        return res.status(200).json({ ok: true });
      }

      return res.status(400).json({ error: 'Ação inválida.' });
    }

    return res.status(405).json({ error: 'Método não permitido.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
}