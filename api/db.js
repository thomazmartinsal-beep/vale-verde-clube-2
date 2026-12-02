import { neon } from '@neondatabase/serverless';

const ESPACOS_DEFAULT = [
  {
    id: 'salao',
    nome: 'Salão de Festas',
    tipo: 'salao',
    capacidade: 120,
    taxa: 150,
    prazo: 7,
    foto_url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
    descricao: 'Ambiente climatizado com mesas, cadeiras, freezer, cozinha de apoio e banheiros.'
  },
  {
    id: 'churras1',
    nome: 'Churrasqueira 01',
    tipo: 'churrasqueira',
    capacidade: 20,
    taxa: 0,
    prazo: 2,
    foto_url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    descricao: 'Espaço gourmet coberto com churrasqueira a carvão, pia, bancada e jogos de mesa.'
  },
  {
    id: 'churras2',
    nome: 'Churrasqueira 02',
    tipo: 'churrasqueira',
    capacidade: 20,
    taxa: 0,
    prazo: 2,
    foto_url: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80',
    descricao: 'Área aberta integrada ao jardim com churrasqueira, bancada e iluminação noturna.'
  }
];

const MODULOS_DEFAULT = ['Espaços', 'Portaria', 'Financeiro', 'Unidades', 'Convidados'];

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
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS cor_primaria TEXT DEFAULT '#f59e0b'`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS endereco TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS cnpj TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS telefone_contato TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS email_contato TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS aviso_morador TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS espacos_json TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS responsavel_nome TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS plano TEXT DEFAULT 'PRO'`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS modulos_json TEXT DEFAULT ''`;
  await sql`ALTER TABLE condominios ADD COLUMN IF NOT EXISTS ativo BOOLEAN DEFAULT TRUE`;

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
  await sql`ALTER TABLE perfis ADD COLUMN IF NOT EXISTS senha TEXT DEFAULT '1234'`;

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
  await sql`ALTER TABLE reservas ADD COLUMN IF NOT EXISTS convidados_json TEXT DEFAULT '[]'`;

  await sql`
    CREATE TABLE IF NOT EXISTS bloqueios (
      id SERIAL PRIMARY KEY,
      condominio_id INTEGER REFERENCES condominios(id) ON DELETE CASCADE,
      espaco_id TEXT NOT NULL,
      data_evento TEXT NOT NULL,
      motivo TEXT DEFAULT 'Manutenção / Uso Interno',
      criado_em TIMESTAMP DEFAULT NOW()
    )
  `;

  const existentes = await sql`SELECT id FROM condominios LIMIT 1`;
  if (existentes.length === 0) {
    const [condo] = await sql`
      INSERT INTO condominios (
        slug, nome, cidade, endereco, responsavel_nome, telefone_contato, email_contato,
        aviso_morador, cor_primaria, plano, modulos_json, espacos_json,
        prazo_salao, prazo_churras, taxa_salao, taxa_churras, ativo, atualizado_por
      )
      VALUES (
        'vale-verde-clube-2',
        'Vale Verde Clube 2',
        'Maceió - AL',
        'Av. Principal, s/n — Maceió/AL',
        'Síndico Geral',
        '(82) 99936-2164',
        'administracao@valeverde2.com.br',
        'Bem-vindo ao portal oficial de reservas. Consulte o regulamento interno antes de confirmar seu evento.',
        '#f59e0b',
        'PRO',
        ${JSON.stringify(MODULOS_DEFAULT)},
        ${JSON.stringify(ESPACOS_DEFAULT)},
        7, 2, 150, 0, TRUE,
        'Padrão do sistema'
      )
      RETURNING id
    `;

    await sql`
      INSERT INTO perfis (condominio_id, nome, perfil, email, whatsapp, senha)
      VALUES
        (NULL, 'Admin Geral', 'master', 'admin@sistema.com', '(82) 99936-2164', '1234'),
        (${condo.id}, 'Síndico Vale Verde', 'gestao', 'sindico@valeverde2.com', '(82) 99999-0001', '1234'),
        (${condo.id}, 'Portaria Principal', 'portaria', 'portaria@valeverde2.com', '(82) 99999-0002', '0000')
    `;

    const unidadesSeed = gerarUnidadesValeVerde();
    const values = unidadesSeed.map(u =>
      `(${condo.id}, '${u.bloco.replace(/'/g, "''")}', '${u.ap}', '${u.proprietario.replace(/'/g, "''")}', '${u.whatsapp}', '${u.email}', ${u.adimplente})`
    ).join(',');

    await sql.unsafe(`
      INSERT INTO unidades (condominio_id, bloco, ap, proprietario, whatsapp, email, adimplente)
      VALUES ${values}
    `);
  } else {
    const masters = await sql`SELECT id FROM perfis WHERE perfil = 'master' LIMIT 1`;
    if (masters.length === 0) {
      await sql`
        INSERT INTO perfis (condominio_id, nome, perfil, email, whatsapp, senha)
        VALUES (NULL, 'Admin Geral', 'master', 'admin@sistema.com', '', '1234')
      `;
    }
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
      const { slug, condominioId, master } = req.query || {};

      if (slug) {
        const condos = await sql`SELECT * FROM condominios WHERE slug = ${slug} LIMIT 1`;
        if (condos.length === 0) {
          return res.status(404).json({ error: 'Condomínio não encontrado.' });
        }
        const condo = condos[0];
        if (condo.ativo === false) {
          return res.status(403).json({ error: 'Portal temporariamente suspenso pela administração.' });
        }
        const [unidades, reservas, bloqueios] = await Promise.all([
          sql`SELECT id, condominio_id, bloco, ap, proprietario, whatsapp, email, adimplente FROM unidades WHERE condominio_id = ${condo.id} ORDER BY bloco ASC, ap ASC`,
          sql`SELECT * FROM reservas WHERE condominio_id = ${condo.id} ORDER BY data_evento ASC, id DESC`,
          sql`SELECT * FROM bloqueios WHERE condominio_id = ${condo.id} ORDER BY data_evento ASC`
        ]);
        return res.status(200).json({ condominios: [condo], perfis: [], unidades, reservas, bloqueios });
      }

      if (condominioId) {
        const cid = Number(condominioId);
        const [condominios, perfis, unidades, reservas, bloqueios] = await Promise.all([
          sql`SELECT * FROM condominios WHERE id = ${cid}`,
          sql`SELECT * FROM perfis WHERE condominio_id = ${cid} ORDER BY id ASC`,
          sql`SELECT * FROM unidades WHERE condominio_id = ${cid} ORDER BY bloco ASC, ap ASC`,
          sql`SELECT * FROM reservas WHERE condominio_id = ${cid} ORDER BY data_evento ASC, id DESC`,
          sql`SELECT * FROM bloqueios WHERE condominio_id = ${cid} ORDER BY data_evento ASC`
        ]);
        return res.status(200).json({ condominios, perfis, unidades, reservas, bloqueios });
      }

      if (master === '1') {
        const [condominios, perfis, unidades, reservas, bloqueios] = await Promise.all([
          sql`SELECT * FROM condominios ORDER BY id ASC`,
          sql`SELECT * FROM perfis ORDER BY id ASC`,
          sql`SELECT * FROM unidades ORDER BY bloco ASC, ap ASC`,
          sql`SELECT * FROM reservas ORDER BY data_evento ASC, id DESC`,
          sql`SELECT * FROM bloqueios ORDER BY data_evento ASC`
        ]);
        return res.status(200).json({ condominios, perfis, unidades, reservas, bloqueios });
      }

      return res.status(403).json({ error: 'Escopo de acesso não informado.' });
    }

    if (req.method === 'POST') {
      const { action, payload } = req.body || {};

      if (action === 'login') {
        const email = (payload.email || '').trim().toLowerCase();
        const senha = (payload.senha || '').trim();
        const rows = await sql`
          SELECT p.*, c.nome AS condominio_nome, c.slug AS condominio_slug, c.ativo AS condominio_ativo
          FROM perfis p
          LEFT JOIN condominios c ON c.id = p.condominio_id
          WHERE LOWER(p.email) = ${email} AND p.senha = ${senha} AND p.ativo = TRUE
          LIMIT 1
        `;
        if (rows.length === 0) {
          return res.status(401).json({ error: 'E-mail ou senha inválidos, ou usuário inativo.' });
        }
        const user = rows[0];
        if (user.perfil !== 'master' && user.condominio_ativo === false) {
          return res.status(403).json({ error: 'Condomínio bloqueado no Console Master.' });
        }
        return res.status(200).json({
          ok: true,
          user: {
            id: user.id,
            nome: user.nome,
            email: user.email,
            role: user.perfil,
            condominioId: user.condominio_id,
            condominioNome: user.condominio_nome || 'Console Master'
          }
        });
      }

      if (action === 'criar_condominio') {
        const slug = criarSlug(payload.nome);
        const espacosIniciais = ESPACOS_DEFAULT.map(e =>
          e.tipo === 'salao' ? { ...e, taxa: Number(payload.taxaSalao || 0) } : e
        );
        const modulos = Array.isArray(payload.modulos) && payload.modulos.length ? payload.modulos : MODULOS_DEFAULT;

        const [novo] = await sql`
          INSERT INTO condominios (
            slug, nome, cidade, endereco, cnpj, responsavel_nome, telefone_contato, email_contato,
            aviso_morador, logo_url, cor_primaria, plano, modulos_json, espacos_json, taxa_salao, ativo, atualizado_por
          )
          VALUES (
            ${slug},
            ${payload.nome},
            ${payload.cidade || ''},
            ${payload.endereco || ''},
            ${payload.cnpj || ''},
            ${payload.responsavelNome || ''},
            ${payload.telefoneContato || ''},
            ${payload.emailContato || ''},
            ${payload.avisoMorador || ''},
            ${payload.logoUrl || ''},
            ${payload.corPrimaria || '#f59e0b'},
            ${payload.plano || 'PRO'},
            ${JSON.stringify(modulos)},
            ${JSON.stringify(espacosIniciais)},
            ${Number(payload.taxaSalao || 0)},
            TRUE,
            'Admin Geral'
          )
          RETURNING *
        `;

        // Se informou e-mail e senha do síndico ao criar, já cria o login da gestão automaticamente
        if (payload.emailContato && payload.senhaSindico) {
          await sql`
            INSERT INTO perfis (condominio_id, nome, perfil, email, whatsapp, senha)
            VALUES (
              ${novo.id},
              ${payload.responsavelNome || 'Síndico ' + payload.nome},
              'gestao',
              ${payload.emailContato},
              ${payload.telefoneContato || ''},
              ${payload.senhaSindico}
            )
          `;
        }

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

      if (action === 'editar_condominio_master') {
        const modulos = Array.isArray(payload.modulos) && payload.modulos.length ? payload.modulos : MODULOS_DEFAULT;
        await sql`
          UPDATE condominios
          SET nome = ${payload.nome},
              cidade = ${payload.cidade || ''},
              responsavel_nome = ${payload.responsavelNome || ''},
              email_contato = ${payload.emailContato || ''},
              telefone_contato = ${payload.telefoneContato || ''},
              plano = ${payload.plano || 'PRO'},
              modulos_json = ${JSON.stringify(modulos)},
              logo_url = ${payload.logoUrl || ''}
          WHERE id = ${Number(payload.id)}
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'alternar_status_condominio') {
        await sql`UPDATE condominios SET ativo = NOT COALESCE(ativo, TRUE) WHERE id = ${Number(payload.id)}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'salvar_identidade') {
        await sql`
          UPDATE condominios
          SET nome = ${payload.nome},
              cidade = ${payload.cidade || ''},
              endereco = ${payload.endereco || ''},
              cnpj = ${payload.cnpj || ''},
              responsavel_nome = ${payload.responsavelNome || ''},
              telefone_contato = ${payload.telefoneContato || ''},
              email_contato = ${payload.emailContato || ''},
              aviso_morador = ${payload.avisoMorador || ''},
              logo_url = ${payload.logoUrl || ''},
              cor_primaria = ${payload.corPrimaria || '#f59e0b'},
              atualizado_por = ${payload.atualizadoPor || 'Gestão'}
          WHERE id = ${Number(payload.condominioId)}
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'salvar_espacos') {
        await sql`
          UPDATE condominios
          SET espacos_json = ${JSON.stringify(payload.espacos)},
              atualizado_por = ${payload.atualizadoPor || 'Gestão'}
          WHERE id = ${Number(payload.condominioId)}
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'criar_bloqueio') {
        await sql`
          INSERT INTO bloqueios (condominio_id, espaco_id, data_evento, motivo)
          VALUES (${Number(payload.condominioId)}, ${payload.espacoId}, ${payload.dataEvento}, ${payload.motivo || 'Manutenção'})
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'excluir_bloqueio') {
        await sql`DELETE FROM bloqueios WHERE id = ${Number(payload.id)}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'excluir_condominio') {
        await sql`DELETE FROM condominios WHERE id = ${Number(payload.id)}`;
        return res.status(200).json({ ok: true });
      }

      if (action === 'criar_perfil') {
        const cid = payload.condominioId ? Number(payload.condominioId) : null;
        await sql`
          INSERT INTO perfis (condominio_id, nome, perfil, email, whatsapp, senha)
          VALUES (${cid}, ${payload.nome}, ${payload.perfil}, ${payload.email}, ${payload.whatsapp || ''}, ${payload.senha || '1234'})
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
        const bloqueado = await sql`
          SELECT id FROM bloqueios
          WHERE condominio_id = ${Number(payload.condominioId)}
            AND espaco_id = ${payload.espacoId}
            AND data_evento = ${payload.dataEvento}
          LIMIT 1
        `;
        if (conflito.length > 0 || bloqueado.length > 0) {
          return res.status(409).json({ error: 'Esta data não está mais disponível.' });
        }

        await sql`
          INSERT INTO reservas (condominio_id, espaco_id, unidade_id, data_evento, status, valor, lancado_boleto, observacao_financeira, convidados_json)
          VALUES (
            ${Number(payload.condominioId)},
            ${payload.espacoId},
            ${Number(payload.unidadeId)},
            ${payload.dataEvento},
            'confirmada',
            ${Number(payload.valor)},
            ${Boolean(payload.lancadoBoleto)},
            ${payload.observacaoFinanceira || ''},
            '[]'
          )
        `;
        return res.status(200).json({ ok: true });
      }

      if (action === 'salvar_convidados') {
        await sql`
          UPDATE reservas
          SET convidados_json = ${JSON.stringify(payload.convidados || [])}
          WHERE id = ${Number(payload.id)}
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