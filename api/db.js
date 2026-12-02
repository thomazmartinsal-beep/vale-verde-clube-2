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
        const nomeBase = nomes[(idx - 1) % nomes.length];
        lista.push({
          bloco: `Bloco ${b}`,
          ap,
          proprietario: `${nomeBase} (B${b}-${ap})`,
          whatsapp: `(82) 99${String(100 + idx).slice(-3)}-${String(4000 + idx).slice(-4)}`,
          email: `${nomeBase.split(' ')[0].toLowerCase()}.b${b}ap${ap}@email.com`,
          adimplente: idx % 25 !== 0
        });
        idx++;
      }
    }
  }
  return lista;
}

function criarSlug(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') + '-' + Math.floor(100 + Math.random() * 900);
}

async function ensureSchema(sql) {
  await sql`
    CREATE TABLE IF NOT EXISTS condominios (
      id SERIAL PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      nome TEXT NOT NULL,
      cidade TEXT DEFAULT '',
      prazo_salao INTEGER DEFAULT 7,
      prazo_churras INTEGER DEFAULT 2,
      taxa_salao NUMERIC(10,2) DEFAULT 150,
      taxa_churras NUMERIC(10,2) DEFAULT 0,
      atualizado_por TEXT DEFAULT 'Sistema',
      criado_em TIMESTAMP DEFAULT NOW()
    )
  `;

  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS logo_url TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS cor_primaria TEXT DEFAULT '#0f766e'`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS endereco TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS cnpj TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS telefone_contato TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS email_contato TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS aviso_morador TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS pin_gestao TEXT DEFAULT '1234'`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS pin_portaria TEXT DEFAULT '0000'`;

  await sql`
    CREATE TABLE IF NOT EXISTS perfis (
      id SERIAL PRIMARY KEY,
      condominio_id INTEGER REFERENCES condominios(id) ON DELETE CASCADE,
      nome TEXT NOT NULL,
      perfil TEXT NOT NULL,
      email TEXT DEFAULT '',
      whatsapp TEXT DEFAULT '',
      ativo BOOLEAN DEFAULT TRUE
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS unidades (
      id SERIAL PRIMARY KEY,
      condominio_id INTEGER REFERENCES condominios(id) ON DELETE CASCADE,
      bloco TEXT NOT NULL,
      ap TEXT NOT NULL,
      proprietario TEXT NOT NULL,
      whatsapp TEXT DEFAULT '',
      email TEXT DEFAULT '',
      adimplente BOOLEAN DEFAULT TRUE,
      UNIQUE(condominio_id, bloco, ap)
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS reservas (
      id SERIAL PRIMARY KEY,
      condominio_id INTEGER REFERENCES condominios(id) ON DELETE CASCADE,
      espaco_id TEXT NOT NULL,
      unidade_id INTEGER REFERENCES unidades(id) ON DELETE CASCADE,
      data_evento TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'confirmada',
      valor NUMERIC(10,2) DEFAULT 0,
      lancado_boleto BOOLEAN DEFAULT FALSE,
      chaves_entregues BOOLEAN DEFAULT FALSE,
      observacao_financeira TEXT DEFAULT '',
      observacao_portaria TEXT DEFAULT '',
      criado_em TIMESTAMP DEFAULT NOW()
    )
  `;

  const existentes = await sql`SELECT id FROM condominios LIMIT 1`;
  if (existentes.length === 0) {
    const [condo] = await sql`
      INSERT INTO condominios (
        slug, nome, cidade, endereco, telefone_contato, email_contato,
        aviso_morador, cor_primaria, prazo_salao, prazo_churras, taxa_salao, taxa_churras, atualizado_por
      )
      VALUES (
        'vale-verde-clube-2',
        'Vale Verde Clube 2',
        'Maceió - AL',
        'Av. Principal, s/n — Maceió/AL',
        '(82) 3333-0000',
        'administracao@valeverde2.com.br',
        'Bem-vindo ao portal oficial de reservas. Consulte o regulamento interno antes de confirmar seu evento.',
        '#0f766e',
        7, 2, 150, 0,
        'Padrão do sistema'
      )
      RETURNING id
    `;

    await sql`
      INSERT INTO perfis (condominio_id, nome, perfil, email, whatsapp)
      VALUES
        (${condo.id}, 'Administração Geral', 'Gestão (Síndico/Admin)', 'sindico@valeverde2.com', '(82) 99999-0001'),
        (${condo.id}, 'Portaria Principal', 'Coordenação / Portaria', 'portaria@valeverde2.com', '(82) 99999-0002')
    `;

    const unidadesSeed = gerarUnidadesValeVerde();
    const values = unidadesSeed.map(u =>
      `(${condo.id}, '${u.bloco.replace(/'/g, "''")}', '${u.ap}', '${u.proprietario.replace(/'/g, "''")}', '${u.whatsapp}', '${u.email}', ${u.adimplente})`
    ).join(',');

    await sql.unsafe(`
      INSERT INTO unidades (condominio_id, bloco, ap, proprietario, whatsapp, email, adimplente)
      VALUES ${values}
    `);
  }
}

export default async function handler(req, res) {
  if (!process.env.DATABASE_URL) {
    return res.status(503).json({
      error: 'DATABASE_URL não configurada. Conecte o banco Neon PostgreSQL na Vercel.'
    });
  }

  const sql = neon(process.env.DATABASE_URL);

  try {
    await ensureSchema(sql);

    if (req.method === 'GET') {
      const [condominios, perfis, unidades, reservas] = await Promise.all([
        sql`SELECT * FROM condominios ORDER BY id ASC`,
        sql`SELECT * FROM perfis ORDER BY id ASC`,
        sql`SELECT * FROM unidades ORDER BY bloco ASC, ap ASC`,
        sql`SELECT * FROM reservas ORDER BY data_evento ASC, id DESC`
      ]);
      return res.status(200).json({ condominios, perfis, unidades, reservas });
    }

    if (req.method === 'POST') {
      const { action, payload } = req.body || {};

      if (action === 'criar_condominio') {
        const slug = criarSlug(payload.nome);
        const [novo] = await sql`
          INSERT INTO condominios (
            slug, nome, cidade, endereco, cnpj, telefone_contato, email_contato,
            aviso_morador, logo_url, cor_primaria, taxa_salao, pin_gestao, pin_portaria, atualizado_por
          )
          VALUES (
            ${slug},
            ${payload.nome},
            ${payload.cidade || ''},
            ${payload.endereco || ''},
            ${payload.cnpj || ''},
            ${payload.telefoneContato || ''},
            ${payload.emailContato || ''},
            ${payload.avisoMorador || ''},
            ${payload.logoUrl || ''},
            ${payload.corPrimaria || '#0f766e'},
            ${Number(payload.taxaSalao || 0)},
            ${payload.pinGestao || '1234'},
            ${payload.pinPortaria || '0000'},
            'Super Admin'
          )
          RETURNING *
        `;

        const qtdBlocos = Number(payload.qtdBlocos || 0);
        const qtdAndares = Number(payload.qtdAndares || 0);
        const apsPorAndar = Number(payload.apsPorAndar || 0);

        if (qtdBlocos > 0 && qtdAndares > 0 && apsPorAndar > 0) {
          const rows = [];
          for (let b = 1; b <= qtdBlocos; b++) {
            for (let a = 1; a <= qtdAndares; a++) {
              for (let f = 1; f <= apsPorAndar; f++) {
                const ap = `${a}0${f}`;
                rows.push(`(${novo.id}, 'Bloco ${b}', '${ap}', 'Proprietário B${b}-${ap}', '', '', true)`);
              }
            }
          }
          if (rows.length > 0) {
            await sql.unsafe(`
              INSERT INTO unidades (condominio_id, bloco, ap, proprietario, whatsapp, email, adimplente)
              VALUES ${rows.join(',')}
            `);
          }
        }
        return res.status(200).json({ ok: true, condominio: novo });
      }

      if (action === 'salvar_identidade') {
        await sql`
          UPDATE condominios
          SET nome = ${payload.nome},
              cidade = ${payload.cidade || ''},
              endereco = ${payload.endereco || ''},
              cnpj = ${payload.cnpj || ''},
              telefone_contato = ${payload.telefoneContato || ''},
              email_contato = ${payload.emailContato || ''},
              aviso_morador = ${payload.avisoMorador || ''},
              logo_url = ${payload.logoUrl || ''},
              cor_primaria = ${payload.corPrimaria || '#0f766e'},
              pin_gestao = ${payload.pinGestao || '1234'},
              pin_portaria = ${payload.pinPortaria || '0000'},
              atualizado_por = ${payload.atualizadoPor || 'Gestão'}
          WHERE id = ${Number(payload.condominioId)}
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'excluir_condominio') {
        await sql`DELETE FROM condominios WHERE id = ${Number(payload.id)}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'salvar_config') {
        await sql`
          UPDATE condominios
          SET prazo_salao = ${Number(payload.prazoSalao)},
              taxa_salao = ${Number(payload.taxaSalao)},
              prazo_churras = ${Number(payload.prazoChurras)},
              taxa_churras = ${Number(payload.taxaChurras)},
              atualizado_por = ${payload.atualizadoPor}
          WHERE id = ${Number(payload.condominioId)}
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'criar_perfil') {
        await sql`
          INSERT INTO perfis (condominio_id, nome, perfil, email, whatsapp)
          VALUES (${Number(payload.condominioId)}, ${payload.nome}, ${payload.perfil}, ${payload.email || ''}, ${payload.whatsapp || ''})
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'alternar_perfil') {
        await sql`UPDATE perfis SET ativo = NOT ativo WHERE id = ${Number(payload.id)}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'excluir_perfil') {
        await sql`DELETE FROM perfis WHERE id = ${Number(payload.id)}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'upsert_unidade') {
        await sql`
          INSERT INTO unidades (condominio_id, bloco, ap, proprietario, whatsapp, email, adimplente)
          VALUES (${Number(payload.condominioId)}, ${payload.bloco}, ${payload.ap}, ${payload.proprietario}, ${payload.whatsapp || ''}, ${payload.email || ''}, true)
          ON CONFLICT (condominio_id, bloco, ap)
          DO UPDATE SET
            proprietario = EXCLUDED.proprietario,
            whatsapp = EXCLUDED.whatsapp,
            email = EXCLUDED.email
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'importar_unidades') {
        for (const u of payload.lista) {
          await sql`
            INSERT INTO unidades (condominio_id, bloco, ap, proprietario, whatsapp, email, adimplente)
            VALUES (${Number(payload.condominioId)}, ${u.bloco}, ${u.ap}, ${u.proprietario}, ${u.whatsapp || ''}, ${u.email || ''}, true)
            ON CONFLICT (condominio_id, bloco, ap)
            DO UPDATE SET
              proprietario = EXCLUDED.proprietario,
              whatsapp = EXCLUDED.whatsapp,
              email = EXCLUDED.email
          `;
        }
        return res.status(200).json({ ok: true });
      }

      if (action === 'excluir_bloco') {
        await sql`
          DELETE FROM unidades
          WHERE condominio_id = ${Number(payload.condominioId)} AND bloco = ${payload.bloco}
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'excluir_unidade') {
        await sql`DELETE FROM unidades WHERE id = ${Number(payload.id)}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'alternar_adimplencia') {
        await sql`UPDATE unidades SET adimplente = NOT adimplente WHERE id = ${Number(payload.id)}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'criar_reserva') {
        const conflito = await sql`
          SELECT id FROM reservas
          WHERE condominio_id = ${Number(payload.condominioId)}
            AND espaco_id = ${payload.espacoId}
            AND data_evento = ${payload.dataEvento}
            AND status = 'confirmada'
          LIMIT 1
        `;
        if (conflito.length > 0) {
          return res.status(409).json({ error: 'Esta data já está reservada para este espaço.' });
        }

        await sql`
          INSERT INTO reservas (condominio_id, espaco_id, unidade_id, data_evento, status, valor, lancado_boleto, observacao_financeira)
          VALUES (
            ${Number(payload.condominioId)},
            ${payload.espacoId},
            ${Number(payload.unidadeId)},
            ${payload.dataEvento},
            'confirmada',
            ${Number(payload.valor)},
            ${Boolean(payload.lancadoBoleto)},
            ${payload.observacaoFinanceira || ''}
          )
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'cancelar_reserva') {
        await sql`
          UPDATE reservas
          SET status = ${payload.status},
              valor = ${Number(payload.valor)},
              lancado_boleto = ${Boolean(payload.lancadoBoleto)},
              observacao_financeira = ${payload.observacaoFinanceira}
          WHERE id = ${Number(payload.id)}
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'marcar_boleto') {
        await sql`UPDATE reservas SET lancado_boleto = TRUE WHERE id = ${Number(payload.id)}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'atualizar_portaria') {
        await sql`
          UPDATE reservas
          SET chaves_entregues = ${Boolean(payload.chavesEntregues)},
              observacao_portaria = ${payload.observacaoPortaria || ''}
          WHERE id = ${Number(payload.id)}
        `;
        return res.status(200).json({ ok: true });
      }

      return res.status(400).json({ error: 'Ação desconhecida.' });
    }

    return res.status(405).json({ error: 'Método não permitido.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
}