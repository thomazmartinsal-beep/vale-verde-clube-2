<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CONDO.io — Gestão & Reservas Condominiais</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --brand: #f59e0b;
      --brand-soft: rgba(245, 158, 11, 0.12);
      --brand-border: rgba(245, 158, 11, 0.35);
    }
    body { font-family: 'Inter', sans-serif; background-color: #09090b; color: #f4f4f5; }
    .bg-brand { background-color: var(--brand); }
    .text-brand { color: var(--brand); }
    .border-brand { border-color: var(--brand); }
    .bg-brand-soft { background-color: var(--brand-soft); }
    .border-brand-soft { border-color: var(--brand-border); }
    @media print {
      body { background: #fff !important; color: #000 !important; }
      .no-print { display: none !important; }
    }
  </style>
</head>
<body class="min-h-screen flex flex-col selection:bg-amber-500 selection:text-zinc-950">

  <!-- ===================================================================== -->
  <!-- 1. LANDING PAGE COMERCIAL (EXACT LAYOUT ADAPTADO PARA CONDOMÍNIOS)    -->
  <!-- ===================================================================== -->
  <div id="view-landing" class="hidden flex-1 flex flex-col bg-[#09090b] text-zinc-100">
    <!-- Top Navbar -->
    <header class="max-w-6xl w-full mx-auto px-4 py-5 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-amber-500 text-zinc-950 flex items-center justify-center font-extrabold text-lg shadow-lg shadow-amber-500/20">
          🏢
        </div>
        <div>
          <div class="flex items-center gap-1.5">
            <span class="font-extrabold tracking-tight text-white text-base">CONDO</span>
            <span class="px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-400 text-[10px] font-bold">.io</span>
          </div>
          <p class="text-[11px] text-zinc-400">Gestão & Reservas Condominiais</p>
        </div>
      </div>

      <div class="flex items-center gap-2.5">
        <a href="#secao-orcamento"
          class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-semibold transition">
          <span>💬</span> <span>Solicitar Orçamento</span>
        </a>
        <button onclick="abrirModalLogin()"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold transition shadow-lg shadow-amber-500/20">
          <span>🔐</span> <span>Entrar no Painel</span>
        </button>
      </div>
    </header>

    <!-- Hero + Interactive Phone Preview -->
    <main class="flex-1 max-w-6xl w-full mx-auto px-4 pt-6 pb-14 space-y-12">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

        <!-- Left Hero Copy -->
        <div class="lg:col-span-7 space-y-6">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
            <span>✨</span> <span>Plataforma SaaS Completa para Condomínios</span>
          </div>

          <h1 class="text-3xl sm:text-5xl font-extrabold text-white leading-[1.12] tracking-tight">
            Seu condomínio no controle total, com <span class="text-amber-400">reservas online em 15 segundos.</span>
          </h1>

          <p class="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
            Elimine planilhas e mensagens perdidas na portaria. O morador escolhe o salão ou churrasqueira e a data sozinho pelo link exclusivo — enquanto síndico e portaria acompanham taxas, chaves e convidados no painel.
          </p>

          <!-- 4 Passos Interativos -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button type="button" onclick="selecionarPassoDemo(1)" id="demo-step-1"
              class="text-left p-4 rounded-2xl border border-zinc-800 bg-[#121215] hover:border-zinc-700 transition">
              <div class="flex items-center gap-2 mb-1.5">
                <span class="w-5 h-5 rounded-md bg-zinc-800 text-zinc-300 text-[11px] font-bold flex items-center justify-center">1</span>
                <strong class="text-xs text-white">Morador abre o link exclusivo</strong>
              </div>
              <p class="text-[11px] text-zinc-400 leading-relaxed">Visualiza espaços, fotos, taxas e regulamento sem precisar baixar aplicativo.</p>
            </button>

            <button type="button" onclick="selecionarPassoDemo(2)" id="demo-step-2"
              class="text-left p-4 rounded-2xl border border-amber-500/60 bg-amber-500/5 transition">
              <div class="flex items-center gap-2 mb-1.5">
                <span class="w-5 h-5 rounded-md bg-amber-500 text-zinc-950 text-[11px] font-bold flex items-center justify-center">2</span>
                <strong class="text-xs text-amber-400">Valida unidade e escolhe o espaço</strong>
              </div>
              <p class="text-[11px] text-zinc-400 leading-relaxed">Identifica bloco e apartamento com código seguro e seleciona o ambiente.</p>
            </button>

            <button type="button" onclick="selecionarPassoDemo(3)" id="demo-step-3"
              class="text-left p-4 rounded-2xl border border-zinc-800 bg-[#121215] hover:border-zinc-700 transition">
              <div class="flex items-center gap-2 mb-1.5">
                <span class="w-5 h-5 rounded-md bg-zinc-800 text-zinc-300 text-[11px] font-bold flex items-center justify-center">3</span>
                <strong class="text-xs text-white">Marca a data livre no calendário</strong>
              </div>
              <p class="text-[11px] text-zinc-400 leading-relaxed">Dias já reservados ou em manutenção ficam bloqueados automaticamente.</p>
            </button>

            <button type="button" onclick="selecionarPassoDemo(4)" id="demo-step-4"
              class="text-left p-4 rounded-2xl border border-zinc-800 bg-[#121215] hover:border-zinc-700 transition">
              <div class="flex items-center gap-2 mb-1.5">
                <span class="w-5 h-5 rounded-md bg-zinc-800 text-zinc-300 text-[11px] font-bold flex items-center justify-center">4</span>
                <strong class="text-xs text-white">Portaria & Boleto sincronizados</strong>
              </div>
              <p class="text-[11px] text-zinc-400 leading-relaxed">Reserva entra na agenda da portaria com lista de convidados e taxa no boleto.</p>
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a href="https://wa.me/5582999362164?text=Ol%C3%A1!%20Quero%20solicitar%20um%20or%C3%A7amento%20do%20CONDO.io%20para%20meu%20condom%C3%ADnio." target="_blank"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs sm:text-sm transition shadow-lg shadow-emerald-500/20">
              <span>💬</span> <span>Solicitar Orçamento no WhatsApp</span>
            </a>
            <button onclick="abrirModalLogin()"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-700 bg-[#141417] hover:bg-zinc-800 text-zinc-200 font-semibold text-xs sm:text-sm transition">
              <span>🔐</span> <span>Já sou cliente</span>
            </button>
          </div>
        </div>

        <!-- Right Interactive Phone Mockup -->
        <div class="lg:col-span-5 flex flex-col items-center">
          <div class="w-full max-w-sm rounded-[28px] border border-zinc-800 bg-[#121215] p-4 shadow-2xl">
            <!-- Phone Top Chrome -->
            <div class="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800/80">
              <div class="flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              </div>
              <div class="px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400">
                condo.io/?condo=vale-verde
              </div>
              <span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-bold">00</span>
            </div>

            <!-- Phone Condo Header -->
            <div class="flex items-center justify-between bg-zinc-900/90 border border-zinc-800 rounded-2xl p-3 mb-4">
              <div class="flex items-center gap-2.5">
                <div class="w-9 h-9 rounded-xl bg-amber-500 text-zinc-950 font-extrabold text-xs flex items-center justify-center">VV</div>
                <div>
                  <p class="text-xs font-bold text-white">VALE VERDE CLUBE 2</p>
                  <p class="text-[10px] text-zinc-400">Reservas Online</p>
                </div>
              </div>
              <span id="phone-step-badge" class="px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300 text-[10px] font-semibold">Passo 2/4</span>
            </div>

            <!-- Dynamic Phone Content -->
            <div id="phone-demo-body" class="space-y-3 min-h-[210px]"></div>

            <!-- Phone Progress Bar -->
            <div class="grid grid-cols-4 gap-1.5 pt-4 mt-4 border-t border-zinc-800/80">
              <div id="phone-bar-1" class="h-1 rounded-full bg-zinc-800"></div>
              <div id="phone-bar-2" class="h-1 rounded-full bg-amber-500"></div>
              <div id="phone-bar-3" class="h-1 rounded-full bg-zinc-800"></div>
              <div id="phone-bar-4" class="h-1 rounded-full bg-zinc-800"></div>
            </div>
          </div>
          <p class="text-[11px] text-zinc-500 mt-3 flex items-center gap-1.5">
            <span>📱</span> <span>Demonstração interativa • Clique nos passos para testar</span>
          </p>
        </div>
      </div>

      <!-- 3 Feature Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="p-6 rounded-2xl border border-zinc-800/90 bg-[#121215] space-y-3">
          <div class="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center text-base">
            🔗
          </div>
          <h3 class="font-bold text-white text-sm">Link Exclusivo por Condomínio</h3>
          <p class="text-xs text-zinc-400 leading-relaxed">
            URL personalizada com nome, logo, cores e regulamento próprio de cada condomínio, com bloqueio automático de datas ocupadas.
          </p>
        </div>

        <div class="p-6 rounded-2xl border border-zinc-800/90 bg-[#121215] space-y-3">
          <div class="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center text-base">
            👥
          </div>
          <h3 class="font-bold text-white text-sm">Portaria & Lista de Convidados</h3>
          <p class="text-xs text-zinc-400 leading-relaxed">
            Todo morador que reserva pode cadastrar seus convidados direto no portal para liberação rápida e controle de chaves na portaria.
          </p>
        </div>

        <div class="p-6 rounded-2xl border border-zinc-800/90 bg-[#121215] space-y-3">
          <div class="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center text-base">
            📈
          </div>
          <h3 class="font-bold text-white text-sm">Financeiro & Lançamento no Boleto</h3>
          <p class="text-xs text-zinc-400 leading-relaxed">
            Cálculo automático de taxas de reserva, controle de adimplência por unidade e multas por cancelamento fora do prazo.
          </p>
        </div>
      </div>

      <!-- Bottom Lead Box -->
      <div id="secao-orcamento" class="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[#161512] via-[#121215] to-[#0f1715] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7 space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <span>💬</span> <span>Implantação Rápida • Suporte Direto</span>
          </div>
          <h2 class="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            Quer colocar o sistema no seu condomínio?
          </h2>
          <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-xl">
            Entregamos seu condomínio configurado com logo, link exclusivo, espaços, blocos e unidades cadastrados no mesmo dia. Fale direto com nosso consultor e peça seu orçamento.
          </p>
          <p class="text-xs sm:text-sm font-bold text-amber-400 flex items-center gap-2 pt-1">
            <span>📞</span> <span>WhatsApp Comercial: (82) 99936-2164</span>
          </p>
        </div>

        <div class="lg:col-span-5 bg-[#0d0d10] border border-zinc-800 rounded-2xl p-5 space-y-3.5">
          <div>
            <label class="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5">Nome do seu Condomínio</label>
            <input type="text" id="lead-nome-condo" placeholder="Ex: Residencial Jardim das Palmeiras"
              class="w-full rounded-xl border border-zinc-800 bg-[#141418] px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-500" />
          </div>
          <div>
            <label class="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5">Porte do Condomínio / Administradora</label>
            <select id="lead-porte-condo"
              class="w-full rounded-xl border border-zinc-800 bg-[#141418] px-3.5 py-2.5 text-xs text-white outline-none focus:border-amber-500">
              <option value="Até 60 unidades">Até 60 unidades</option>
              <option value="61 a 200 unidades">61 a 200 unidades</option>
              <option value="Acima de 200 unidades">Acima de 200 unidades</option>
              <option value="Administradora (Vários Condomínios)">Administradora (Vários Condomínios)</option>
            </select>
          </div>
          <button onclick="enviarOrcamentoWhatsapp()"
            class="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20">
            <span>✈️</span> <span>Solicitar Orçamento ((82) 99936-2164)</span>
          </button>
        </div>
      </div>
    </main>
  </div>

  <!-- ===================================================================== -->
  <!-- 2. CONSOLE MASTER • SUPER ADMIN (EXACT LAYOUT DA TELA GERENCIAMENTO)   -->
  <!-- ===================================================================== -->
  <div id="view-console-master" class="hidden flex-1 bg-[#09090b] text-zinc-100 p-4 sm:p-6">
    <div class="max-w-7xl mx-auto space-y-6">

      <!-- Top Header Card -->
      <header class="bg-[#121215] border border-zinc-800/90 rounded-2xl p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3.5 flex-wrap">
          <div class="w-11 h-11 rounded-xl bg-amber-500 text-zinc-950 flex items-center justify-center font-extrabold text-xl shadow-lg shadow-amber-500/20">
            🏢
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-extrabold text-white text-lg tracking-tight">CONDO</span>
              <span class="px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-400 text-[10px] font-bold">.io</span>
            </div>
            <p class="text-xs text-zinc-400">Console Master • Super Admin</p>
          </div>
          <span class="ml-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
            <span>👑</span> <span>Admin Geral</span>
          </span>
        </div>

        <div class="flex items-center gap-2.5">
          <button onclick="abrirModalNovoCondominio()"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold transition shadow-lg shadow-amber-500/20">
            <span>+</span> <span>Novo Condomínio</span>
          </button>
          <button onclick="sairSistema()"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#18181c] hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-semibold transition">
            <span>↪</span> <span>Sair</span>
          </button>
        </div>
      </header>

      <!-- Condomínios Credenciados Table Card -->
      <section class="bg-[#121215] border border-zinc-800/90 rounded-2xl overflow-hidden">
        <div class="px-6 py-4 border-b border-zinc-800/90 flex items-center justify-between">
          <h2 class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white">
            CONDOMÍNIOS CREDENCIADOS (<span id="master-total-condos">0</span>)
          </h2>
          <span class="text-[11px] text-zinc-500">Clique em "Gerenciar Painel" para configurar espaços, unidades, financeiro e portaria</span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-zinc-800/80 text-[10px] uppercase tracking-wider text-zinc-500 font-bold">
                <th class="py-3.5 px-6">Condomínio</th>
                <th class="py-3.5 px-4">Síndico / Responsável</th>
                <th class="py-3.5 px-4">Link Exclusivo</th>
                <th class="py-3.5 px-4">Plano & Módulos</th>
                <th class="py-3.5 px-6 text-right">Ações Master</th>
              </tr>
            </thead>
            <tbody id="tabela-condominios-master" class="divide-y divide-zinc-800/70 text-xs"></tbody>
          </table>
        </div>
      </section>

    </div>
  </div>

  <!-- ===================================================================== -->
  <!-- 3. PAINEL DE GERENCIAMENTO DO CONDOMÍNIO (CONFIGURAÇÕES COMPLETAS)    -->
  <!-- ===================================================================== -->
  <div id="view-painel-condo" class="hidden flex-1 flex flex-col lg:flex-row bg-[#09090b] text-zinc-100">

    <!-- Sidebar Escura do Condomínio -->
    <aside class="w-full lg:w-64 bg-[#121215] border-b lg:border-b-0 lg:border-r border-zinc-800/90 flex flex-col justify-between shrink-0 no-print">
      <div>
        <div class="p-4 border-b border-zinc-800/90 space-y-3">
          <button id="btn-voltar-master" onclick="voltarConsoleMaster()"
            class="hidden w-full py-2 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold flex items-center justify-center gap-1.5 transition">
            <span>←</span> <span>Voltar ao Console Master</span>
          </button>

          <div class="flex items-center gap-3">
            <div id="sidebar-logo-box" class="w-10 h-10 rounded-xl bg-amber-500 text-zinc-950 font-extrabold flex items-center justify-center text-xs overflow-hidden shrink-0"></div>
            <div class="min-w-0">
              <p id="sidebar-condo-nome" class="font-bold text-sm text-white truncate">—</p>
              <p id="sidebar-condo-cidade" class="text-[11px] text-zinc-400 truncate">—</p>
            </div>
          </div>
        </div>

        <nav class="p-3 space-y-1 text-xs font-semibold" id="sidebar-menu-itens">
          <button onclick="navegarPainelCondo('dashboard')" data-menu="dashboard" data-roles="master,gestao"
            class="menu-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition">
            <span>📊</span> <span>Visão Geral</span>
          </button>
          <button onclick="navegarPainelCondo('portaria')" data-menu="portaria" data-roles="master,gestao,portaria"
            class="menu-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition">
            <span>🔑</span> <span>Portaria & Convidados</span>
          </button>
          <button onclick="navegarPainelCondo('financeiro')" data-menu="financeiro" data-roles="master,gestao"
            class="menu-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition">
            <span>💰</span> <span>Financeiro ($)</span>
          </button>
          <button onclick="navegarPainelCondo('espacos')" data-menu="espacos" data-roles="master,gestao"
            class="menu-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition">
            <span>📅</span> <span>Espaços & Bloqueios</span>
          </button>
          <button onclick="navegarPainelCondo('unidades')" data-menu="unidades" data-roles="master,gestao"
            class="menu-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition">
            <span>🏢</span> <span>Unidades & CSV</span>
          </button>
          <button onclick="navegarPainelCondo('identidade')" data-menu="identidade" data-roles="master,gestao"
            class="menu-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition">
            <span>🎨</span> <span>Identidade, Logo & QR</span>
          </button>
          <button onclick="navegarPainelCondo('equipe')" data-menu="equipe" data-roles="master,gestao"
            class="menu-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition">
            <span>👤</span> <span>Equipe & Acessos</span>
          </button>
        </nav>
      </div>

      <div class="p-3 border-t border-zinc-800/90 space-y-2">
        <div class="px-1">
          <p id="user-logado-nome" class="text-xs font-bold text-white truncate">—</p>
          <p id="user-logado-role" class="text-[11px] text-zinc-400">—</p>
        </div>
        <button onclick="sairSistema()"
          class="w-full py-2 rounded-xl border border-zinc-700 bg-[#18181c] hover:bg-rose-950/50 hover:text-rose-300 hover:border-rose-800 text-xs font-semibold text-zinc-300 transition">
          ↪ Sair do Sistema
        </button>
      </div>
    </aside>

    <!-- Área Principal de Configuração do Condomínio -->
    <div class="flex-1 flex flex-col min-w-0">
      <header class="bg-[#121215] border-b border-zinc-800/90 px-6 py-4 flex flex-wrap items-center justify-between gap-3 no-print">
        <div>
          <h2 id="painel-page-title" class="text-base font-bold text-white">Visão Geral</h2>
          <p id="painel-page-subtitle" class="text-xs text-zinc-400">—</p>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="abrirLinkCondomino()"
            class="px-3.5 py-2 rounded-xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 text-xs font-bold transition">
            ↗ Abrir Portal do Morador
          </button>
        </div>
      </header>

      <main class="flex-1 p-6 max-w-6xl w-full space-y-6">

        <!-- MÓDULO: VISÃO GERAL -->
        <section id="sec-dashboard" class="saas-sec hidden space-y-6">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="bg-[#121215] p-4 rounded-2xl border border-zinc-800">
              <p class="text-xs text-zinc-400">Reservas Ativas</p>
              <p id="kpi-reservas-ativas" class="text-2xl font-extrabold text-white mt-1">0</p>
            </div>
            <div class="bg-[#121215] p-4 rounded-2xl border border-zinc-800">
              <p class="text-xs text-zinc-400">Eventos Hoje</p>
              <p id="kpi-eventos-hoje" class="text-2xl font-extrabold text-amber-400 mt-1">0</p>
            </div>
            <div class="bg-[#121215] p-4 rounded-2xl border border-zinc-800">
              <p class="text-xs text-zinc-400">A Lançar no Boleto</p>
              <p id="kpi-boleto-pendente" class="text-2xl font-extrabold text-emerald-400 mt-1">R$ 0,00</p>
            </div>
            <div class="bg-[#121215] p-4 rounded-2xl border border-zinc-800">
              <p class="text-xs text-zinc-400">Unidades Cadastradas</p>
              <p id="kpi-total-unidades" class="text-2xl font-extrabold text-white mt-1">0</p>
            </div>
          </div>

          <div class="bg-[#121215] rounded-2xl border border-zinc-800 p-5">
            <h3 class="font-bold text-sm text-white mb-3">Próximas Reservas Confirmadas</h3>
            <div id="lista-proximas-reservas-kpi" class="divide-y divide-zinc-800/80 text-sm"></div>
          </div>
        </section>

        <!-- MÓDULO: PORTARIA & CONVIDADOS -->
        <section id="sec-portaria" class="saas-sec hidden bg-[#121215] rounded-2xl border border-zinc-800 p-5 overflow-x-auto">
          <div class="mb-4">
            <h3 class="font-bold text-sm text-white">Agenda Operacional & Controle de Chaves</h3>
            <p class="text-xs text-zinc-400">Confira a lista de convidados cadastrada pelo morador e registre a entrega de chaves.</p>
          </div>
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="border-b border-zinc-800 text-[11px] uppercase text-zinc-500">
                <th class="py-3 px-3">Data</th>
                <th class="py-3 px-3">Espaço</th>
                <th class="py-3 px-3">Unidade / Morador</th>
                <th class="py-3 px-3">Convidados</th>
                <th class="py-3 px-3">Chaves / Vistoria</th>
                <th class="py-3 px-3">Observação</th>
                <th class="py-3 px-3 text-right">Salvar</th>
              </tr>
            </thead>
            <tbody id="tabela-coordenacao" class="divide-y divide-zinc-800/70"></tbody>
          </table>
        </section>

        <!-- MÓDULO: FINANCEIRO ($) -->
        <section id="sec-financeiro" class="saas-sec hidden bg-[#121215] rounded-2xl border border-zinc-800 p-5">
          <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 class="font-bold text-sm text-white">Lançamentos no Boleto Condominial</h3>
              <p class="text-xs text-zinc-400">Taxas de reserva e multas por cancelamento fora do prazo.</p>
            </div>
            <div class="bg-[#18181c] border border-zinc-800 px-4 py-2 rounded-xl text-right">
              <span class="text-[11px] text-zinc-400 block">Pendente de Lançamento</span>
              <strong class="text-base text-emerald-400" id="total-lancar-boleto">R$ 0,00</strong>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="border-b border-zinc-800 text-[11px] uppercase text-zinc-500">
                  <th class="py-3 px-3">Data</th>
                  <th class="py-3 px-3">Unidade / Proprietário</th>
                  <th class="py-3 px-3">Espaço</th>
                  <th class="py-3 px-3">Status</th>
                  <th class="py-3 px-3">Valor ($)</th>
                  <th class="py-3 px-3">Boleto</th>
                  <th class="py-3 px-3 text-right">Ação</th>
                </tr>
              </thead>
              <tbody id="tabela-lancamentos-gestao" class="divide-y divide-zinc-800/70"></tbody>
            </table>
          </div>
        </section>

        <!-- MÓDULO: ESPAÇOS & BLOQUEIOS -->
        <section id="sec-espacos" class="saas-sec hidden space-y-6">
          <div class="bg-[#121215] rounded-2xl border border-zinc-800 p-5 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="font-bold text-sm text-white">Configuração dos Espaços Comuns</h3>
                <p class="text-xs text-zinc-400">Personalize fotos, descrição, taxas e prazos de cancelamento.</p>
              </div>
              <button onclick="salvarEspacosCondominio()" class="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-4 py-2 rounded-xl text-xs">
                Salvar Espaços
              </button>
            </div>
            <div id="lista-edicao-espacos" class="grid grid-cols-1 md:grid-cols-3 gap-4"></div>
          </div>

          <div class="bg-[#121215] rounded-2xl border border-zinc-800 p-5 space-y-4">
            <div>
              <h3 class="font-bold text-sm text-white">Bloqueio de Datas (Manutenção / Evento Interno)</h3>
              <p class="text-xs text-zinc-400">Datas bloqueadas ficam indisponíveis no calendário dos moradores.</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <select id="bloq-espaco" class="rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white"></select>
              <input type="date" id="bloq-data" class="rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
              <input type="text" id="bloq-motivo" placeholder="Motivo (ex: Manutenção)" class="rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
              <button onclick="criarBloqueioData()" class="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-2 rounded-xl text-xs">
                + Bloquear Data
              </button>
            </div>
            <div id="lista-bloqueios-ativos" class="divide-y divide-zinc-800/70 text-xs"></div>
          </div>
        </section>

        <!-- MÓDULO: UNIDADES & CSV -->
        <section id="sec-unidades" class="saas-sec hidden bg-[#121215] rounded-2xl border border-zinc-800 p-5 space-y-5">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 pb-5 border-b border-zinc-800">
            <div class="lg:col-span-2">
              <h3 class="font-bold text-sm text-white mb-3">Cadastrar ou Atualizar Unidade</h3>
              <div class="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                <input type="text" id="novo-bloco" placeholder="Bloco 1" value="Bloco 1" class="rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
                <input type="text" id="novo-ap" placeholder="Ap (101)" class="rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
                <input type="text" id="novo-proprietario" placeholder="Proprietário" class="rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
                <input type="text" id="novo-whatsapp" placeholder="WhatsApp" class="rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
                <input type="email" id="novo-email" placeholder="E-mail" class="rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
              </div>
              <button onclick="adicionarUnidade()" class="mt-2.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-4 py-2 rounded-xl text-xs">
                + Salvar Unidade
              </button>
            </div>

            <div class="bg-[#18181c] border border-zinc-800 rounded-xl p-3.5 space-y-2">
              <h4 class="font-bold text-xs text-white">📥 Importar Moradores (CSV)</h4>
              <p class="text-[11px] text-zinc-400">Colunas: <code class="text-amber-400">Bloco;Ap;Proprietario;WhatsApp;Email</code></p>
              <input type="file" id="input-csv-moradores" accept=".csv,.txt" onchange="importarCSV(event)"
                class="block w-full text-xs text-zinc-400 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-amber-500 file:text-zinc-950" />
            </div>
          </div>

          <div class="bg-rose-950/30 border border-rose-900/50 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p class="text-xs font-bold text-rose-300">Excluir Bloco Inteiro</p>
              <p class="text-[11px] text-rose-400/80">Remove o bloco e todos os apartamentos dele:</p>
            </div>
            <div id="lista-botoes-excluir-bloco" class="flex flex-wrap gap-2"></div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3">
            <input type="text" id="busca-unidade" oninput="renderizarTabelaUnidades()"
              placeholder="Buscar bloco, apartamento, nome, WhatsApp ou e-mail..."
              class="flex-1 max-w-md rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white outline-none" />
            <span class="text-xs text-zinc-400 font-medium" id="contador-unidades">—</span>
          </div>

          <div class="max-h-96 overflow-y-auto border border-zinc-800 rounded-xl">
            <table class="w-full text-left border-collapse text-sm">
              <thead class="sticky top-0 bg-[#18181c] border-b border-zinc-800 text-[11px] uppercase text-zinc-400">
                <tr>
                  <th class="py-2.5 px-3">Bloco</th>
                  <th class="py-2.5 px-3">Ap</th>
                  <th class="py-2.5 px-3">Proprietário</th>
                  <th class="py-2.5 px-3">Contato</th>
                  <th class="py-2.5 px-3">Situação</th>
                  <th class="py-2.5 px-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody id="tabela-unidades-gestao" class="divide-y divide-zinc-800/70"></tbody>
            </table>
          </div>
        </section>

        <!-- MÓDULO: IDENTIDADE, LOGO & QR CODE -->
        <section id="sec-identidade" class="saas-sec hidden space-y-6">
          <div class="bg-[#121215] rounded-2xl border border-zinc-800 p-6 space-y-5">
            <h3 class="font-bold text-sm text-white">Identidade Visual & Informações do Condomínio</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-zinc-400 mb-1">Nome do Condomínio</label>
                <input type="text" id="id-nome" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-zinc-400 mb-1">Síndico / Responsável</label>
                <input type="text" id="id-responsavel" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-zinc-400 mb-1">Cidade / UF</label>
                <input type="text" id="id-cidade" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-zinc-400 mb-1">CNPJ</label>
                <input type="text" id="id-cnpj" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
              </div>
              <div class="md:col-span-2">
                <label class="block text-xs font-semibold text-zinc-400 mb-1">Endereço Completo</label>
                <input type="text" id="id-endereco" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-zinc-400 mb-1">Telefone / WhatsApp</label>
                <input type="text" id="id-telefone" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-zinc-400 mb-1">E-mail Institucional</label>
                <input type="email" id="id-email" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
              </div>

              <div class="p-4 rounded-xl bg-[#18181c] border border-zinc-800 space-y-2">
                <label class="block text-xs font-bold text-white">Logo do Condomínio</label>
                <input type="file" accept="image/*" onchange="processarUploadLogo(event, 'id-logo-url')"
                  class="block w-full text-xs text-zinc-400 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-amber-500 file:text-zinc-950" />
                <input type="text" id="id-logo-url" placeholder="Ou cole URL da imagem" class="w-full rounded-lg border border-zinc-800 bg-[#121215] px-3 py-1.5 text-xs text-white" />
              </div>

              <div class="p-4 rounded-xl bg-[#18181c] border border-zinc-800 space-y-2">
                <label class="block text-xs font-bold text-white">Cor de Destaque do Portal</label>
                <div class="flex items-center gap-3">
                  <input type="color" id="id-cor" value="#f59e0b" class="w-12 h-10 rounded-lg border border-zinc-700 cursor-pointer bg-transparent" />
                  <div class="flex gap-1.5">
                    <button type="button" onclick="document.getElementById('id-cor').value='#f59e0b'" class="w-6 h-6 rounded-full bg-[#f59e0b]"></button>
                    <button type="button" onclick="document.getElementById('id-cor').value='#10b981'" class="w-6 h-6 rounded-full bg-[#10b981]"></button>
                    <button type="button" onclick="document.getElementById('id-cor').value='#0ea5e9'" class="w-6 h-6 rounded-full bg-[#0ea5e9]"></button>
                    <button type="button" onclick="document.getElementById('id-cor').value='#8b5cf6'" class="w-6 h-6 rounded-full bg-[#8b5cf6]"></button>
                    <button type="button" onclick="document.getElementById('id-cor').value='#f43f5e'" class="w-6 h-6 rounded-full bg-[#f43f5e]"></button>
                  </div>
                </div>
              </div>

              <div class="md:col-span-2">
                <label class="block text-xs font-semibold text-zinc-400 mb-1">Comunicado na Tela do Morador</label>
                <textarea id="id-aviso" rows="2" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white"></textarea>
              </div>
            </div>
            <div class="flex justify-end">
              <button onclick="salvarIdentidadeCondominio()" class="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-5 py-2.5 rounded-xl text-xs">
                Salvar Identidade
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="bg-[#121215] rounded-2xl border border-zinc-800 p-6 text-center">
              <span class="inline-block px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 text-xs font-bold mb-2" id="qr-badge-condo">CONDOMÍNIO</span>
              <h4 class="font-bold text-white text-sm">QR Code Exclusivo dos Moradores</h4>
              <div class="inline-block p-3 bg-white rounded-xl my-3">
                <img id="img-qrcode-portaria" src="" alt="QR Code" class="w-40 h-40 mx-auto" />
              </div>
              <p id="url-placa-portaria" class="text-xs font-mono text-amber-400 bg-[#18181c] border border-zinc-800 py-2 px-3 rounded-lg mb-3 break-all"></p>
              <div class="flex justify-center gap-2 no-print">
                <button onclick="copiarTextoDireto('url-placa-portaria')" class="bg-amber-500 text-zinc-950 text-xs font-bold px-4 py-2 rounded-lg">Copiar Link</button>
                <button onclick="window.print()" class="bg-zinc-800 text-white text-xs font-semibold px-4 py-2 rounded-lg">Imprimir Placa</button>
              </div>
            </div>

            <div class="bg-[#121215] rounded-2xl border border-zinc-800 p-6 flex flex-col justify-between space-y-3">
              <div>
                <h4 class="font-bold text-sm text-white mb-2">Mensagem para WhatsApp do Condomínio</h4>
                <textarea id="texto-whatsapp" rows="7" readonly class="w-full rounded-xl border border-zinc-800 bg-[#18181c] p-3 text-xs text-zinc-300 leading-relaxed"></textarea>
              </div>
              <button onclick="copiarInputDireto('texto-whatsapp')" class="w-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-2.5 rounded-xl text-xs">
                Copiar Mensagem
              </button>
            </div>
          </div>
        </section>

        <!-- MÓDULO: EQUIPE & PERMISSÕES -->
        <section id="sec-equipe" class="saas-sec hidden bg-[#121215] rounded-2xl border border-zinc-800 p-5 space-y-5">
          <div>
            <h3 class="font-bold text-sm text-white">Usuários com Permissão neste Condomínio</h3>
            <p class="text-xs text-zinc-400">Cada usuário entra com seu próprio e-mail e senha e acessa apenas o seu condomínio.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
            <input type="text" id="eq-nome" placeholder="Nome completo" class="rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
            <select id="eq-perfil" class="rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white">
              <option value="gestao">Gestão (Síndico / Admin)</option>
              <option value="portaria">Portaria / Coordenação</option>
            </select>
            <input type="email" id="eq-email" placeholder="E-mail de login" class="rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
            <input type="text" id="eq-senha" placeholder="Senha / PIN" class="rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-sm text-white" />
            <button onclick="cadastrarUsuarioEquipe()" class="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-xl text-xs py-2">
              + Adicionar Acesso
            </button>
          </div>
          <div id="lista-equipe-condo" class="divide-y divide-zinc-800/70 text-xs"></div>
        </section>

      </main>
    </div>
  </div>

  <!-- ===================================================================== -->
  <!-- 4. PORTAL EXCLUSIVO DO CONDÔMINO (?condo=slug)                        -->
  <!-- ===================================================================== -->
  <div id="view-morador" class="hidden flex-1 flex flex-col bg-[#09090b] text-zinc-100">
    <header class="bg-[#121215] border-b border-zinc-800">
      <div class="h-1 w-full bg-brand"></div>
      <div class="max-w-5xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3.5">
          <div id="morador-logo-box" class="w-12 h-12 rounded-xl bg-brand text-zinc-950 flex items-center justify-center font-extrabold text-base overflow-hidden shrink-0"></div>
          <div>
            <h1 id="morador-titulo-condo" class="text-lg sm:text-xl font-extrabold text-white">—</h1>
            <p id="morador-subtitulo-condo" class="text-xs text-zinc-400 mt-0.5">—</p>
          </div>
        </div>
        <div class="text-right hidden sm:block text-xs text-zinc-400">
          <p id="morador-contato-header" class="font-semibold text-zinc-200">—</p>
          <p id="morador-cnpj-header" class="text-[11px] text-zinc-500">—</p>
        </div>
      </div>
    </header>

    <main class="flex-1 max-w-5xl w-full mx-auto px-4 py-6 space-y-5">
      <div id="banner-aviso-condo" class="hidden bg-[#121215] border border-zinc-800 rounded-xl p-3.5 flex items-start gap-3">
        <span class="w-6 h-6 rounded-lg bg-brand-soft text-brand flex items-center justify-center text-xs font-bold shrink-0">i</span>
        <p class="text-xs text-zinc-300 leading-relaxed" id="texto-aviso-condo"></p>
      </div>

      <!-- Etapa 1: Identificação da Unidade -->
      <div id="card-login-morador" class="max-w-md mx-auto bg-[#121215] rounded-2xl border border-zinc-800 p-6">
        <div class="text-center mb-5">
          <span class="inline-block px-3 py-1 rounded-full bg-brand-soft text-brand text-xs font-bold mb-2">
            Portal do Morador • Acesso Verificado
          </span>
          <h2 class="text-lg font-extrabold text-white">Identifique sua Unidade</h2>
          <p class="text-xs text-zinc-400 mt-1">Selecione seu bloco e apartamento para receber o código de acesso.</p>
        </div>

        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-zinc-400 mb-1">Bloco</label>
              <select id="sel-bloco" onchange="atualizarSelectApartamentos()"
                class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2.5 text-sm text-white outline-none"></select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-zinc-400 mb-1">Apartamento</label>
              <select id="sel-ap" onchange="mostrarProprietarioPreview()"
                class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2.5 text-sm text-white outline-none"></select>
            </div>
          </div>

          <div class="bg-[#18181c] border border-zinc-800 rounded-xl p-3.5 space-y-1">
            <p class="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Titular Cadastrado</p>
            <p id="preview-proprietario" class="text-sm font-bold text-white">—</p>
            <div class="flex flex-wrap gap-3 pt-1 text-xs text-zinc-400">
              <span id="preview-whatsapp">📱 —</span>
              <span id="preview-email">✉️ —</span>
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-zinc-400 mb-1.5">Canal para envio do código:</label>
            <div class="grid grid-cols-2 gap-2.5">
              <button type="button" onclick="selecionarCanalValidacao('whatsapp')" id="btn-canal-whatsapp"
                class="py-2.5 px-3 rounded-xl border-2 border-brand bg-brand-soft text-brand text-xs font-bold transition">
                WhatsApp
              </button>
              <button type="button" onclick="selecionarCanalValidacao('email')" id="btn-canal-email"
                class="py-2.5 px-3 rounded-xl border border-zinc-800 bg-[#18181c] text-zinc-400 text-xs font-semibold transition">
                E-mail
              </button>
            </div>
          </div>

          <button type="button" onclick="enviarCodigoValidacao()"
            class="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-2.5 rounded-xl text-sm transition">
            Enviar Código de Verificação
          </button>

          <div id="box-codigo-validacao" class="hidden pt-3 border-t border-zinc-800 space-y-3">
            <div class="bg-brand-soft border border-brand-soft rounded-xl p-3 text-xs text-zinc-200" id="aviso-envio-token"></div>
            <div>
              <label class="block text-xs font-semibold text-zinc-400 mb-1">Código de 6 dígitos</label>
              <input type="text" id="input-token-acesso" maxlength="6" placeholder="000000"
                class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2.5 text-center text-base font-mono font-bold tracking-[0.35em] text-white outline-none" />
            </div>
            <button type="button" onclick="validarCodigoEEntrar()"
              class="w-full bg-brand hover:opacity-95 text-zinc-950 font-extrabold py-3 rounded-xl text-sm transition">
              Validar e Acessar Reservas
            </button>
          </div>
        </div>
      </div>

      <!-- Etapa 2: Área Logada do Condômino -->
      <div id="area-logada-morador" class="hidden space-y-6">
        <div class="bg-[#121215] rounded-2xl p-4 border border-zinc-800 flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-xl bg-brand-soft text-brand font-extrabold flex items-center justify-center text-xs border border-brand-soft" id="badge-unidade">B1-101</div>
            <div>
              <p class="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Unidade Autenticada</p>
              <h2 class="font-bold text-white text-sm sm:text-base" id="lbl-morador-nome">—</h2>
              <p class="text-xs text-brand font-semibold" id="lbl-morador-unidade">—</p>
            </div>
          </div>
          <button onclick="sairMorador()" class="px-3 py-1.5 rounded-lg border border-zinc-700 text-xs font-semibold text-zinc-300 hover:bg-zinc-800">
            Trocar Unidade
          </button>
        </div>

        <div class="space-y-2.5">
          <h3 class="font-bold text-white text-sm">1. Escolha o Espaço</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4" id="lista-espacos-cards"></div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="lg:col-span-2 bg-[#121215] rounded-2xl border border-zinc-800 p-5">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div class="flex items-center gap-2">
                <button onclick="navegarMes(-1)" class="px-2.5 py-1 rounded-lg border border-zinc-800 bg-[#18181c] text-xs font-bold">◀</button>
                <h3 class="font-bold text-white text-sm capitalize" id="titulo-mes-calendario">—</h3>
                <button onclick="navegarMes(1)" class="px-2.5 py-1 rounded-lg border border-zinc-800 bg-[#18181c] text-xs font-bold">▶</button>
              </div>
              <div class="flex items-center gap-3 text-[11px] text-zinc-400">
                <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Livre</span>
                <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Ocupado</span>
                <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span> Bloqueado</span>
              </div>
            </div>

            <div class="grid grid-cols-7 text-center text-[11px] font-semibold text-zinc-500 mb-2">
              <div>Dom</div><div>Seg</div><div>Ter</div><div>Qua</div><div>Qui</div><div>Sex</div><div>Sáb</div>
            </div>
            <div id="grid-calendario" class="grid grid-cols-7 gap-1.5"></div>
          </div>

          <div class="space-y-5">
            <div class="bg-[#121215] rounded-2xl border border-zinc-800 p-5">
              <h3 class="font-bold text-white mb-1 text-sm">2. Resumo da Reserva</h3>
              <p class="text-xs text-zinc-400 mb-4">Selecione uma data livre no calendário.</p>

              <div id="detalhe-selecao" class="hidden space-y-4">
                <div class="bg-[#18181c] rounded-xl p-3.5 border border-zinc-800 space-y-2 text-xs">
                  <div class="flex justify-between"><span class="text-zinc-400">Espaço:</span><span class="font-semibold text-white" id="res-espaco">—</span></div>
                  <div class="flex justify-between"><span class="text-zinc-400">Capacidade:</span><span class="font-semibold text-white" id="res-capacidade">—</span></div>
                  <div class="flex justify-between"><span class="text-zinc-400">Data:</span><span class="font-semibold text-white" id="res-data">—</span></div>
                  <div class="flex justify-between"><span class="text-zinc-400">Unidade:</span><span class="font-semibold text-white" id="res-unidade">—</span></div>
                  <div class="flex justify-between pt-2 border-t border-zinc-800">
                    <span class="text-zinc-300 font-medium">Taxa no Boleto:</span>
                    <span class="font-bold text-brand" id="res-valor">—</span>
                  </div>
                </div>

                <div class="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-xs text-amber-300">
                  Cancelamento gratuito com pelo menos <strong id="res-prazo-cancelamento">7 dias</strong> de antecedência.
                </div>

                <label class="flex items-start gap-2 text-xs text-zinc-400 cursor-pointer">
                  <input type="checkbox" id="chk-termo" class="mt-0.5 rounded" />
                  <span>Concordo com o regulamento interno e autorizo o lançamento no boleto condominial.</span>
                </label>

                <button onclick="confirmarReserva()"
                  class="w-full bg-brand hover:opacity-95 text-zinc-950 font-extrabold py-2.5 rounded-xl text-sm transition">
                  Confirmar Reserva
                </button>
              </div>
            </div>

            <div class="bg-[#121215] rounded-2xl border border-zinc-800 p-5">
              <h3 class="font-bold text-white mb-3 text-sm">Minhas Reservas</h3>
              <div id="lista-minhas-reservas" class="space-y-3"></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>

  <!-- ===================================================================== -->
  <!-- MODAL GLOBAL DARK (LOGIN, NOVO CONDOMÍNIO, EDITAR, CONVIDADOS)        -->
  <!-- ===================================================================== -->
  <div id="modal-overlay" class="fixed inset-0 bg-black/75 backdrop-blur-xs hidden items-center justify-center p-4 z-50">
    <div class="bg-[#121215] border border-zinc-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden text-zinc-100">
      <div class="px-5 py-4 border-b border-zinc-800 flex items-center justify-between">
        <h3 id="modal-titulo" class="font-bold text-sm text-white">—</h3>
        <button onclick="fecharModal()" class="text-zinc-400 hover:text-white text-sm font-bold">✕</button>
      </div>
      <div id="modal-corpo" class="p-5 text-xs text-zinc-300 space-y-3 max-h-[75vh] overflow-y-auto"></div>
      <div id="modal-rodape" class="px-5 py-3.5 bg-[#0e0e11] border-t border-zinc-800 flex justify-end gap-2"></div>
    </div>
  </div>

  <div id="toast" class="fixed bottom-5 right-5 bg-zinc-900 border border-zinc-700 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl hidden z-50"></div>

  <script>
    const SESSION_KEY = 'condo_io_session_v5';
    const URL_BASE_OFICIAL = 'https://gestao-condominios-app.vercel.app';
    const TODOS_MODULOS = ['Espaços', 'Portaria', 'Financeiro', 'Unidades', 'Convidados'];

    const state = {
      user: null,
      slugMorador: null,
      condominios: [],
      perfis: [],
      unidades: [],
      reservas: [],
      bloqueios: [],
      condominioAtivoId: null,
      menuSaasAtivo: 'dashboard',
      canalValidacao: 'whatsapp',
      tokenGerado: null,
      unidadePendenteValidacaoId: null,
      unidadeLogadaId: null,
      espacoSelecionadoId: null,
      mesCalendario: new Date().getMonth(),
      anoCalendario: new Date().getFullYear(),
      dataSelecionada: null
    };

    function mostrarToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('hidden');
      setTimeout(() => t.classList.add('hidden'), 3800);
    }

    function abrirModal({ titulo, html, botoes = [] }) {
      document.getElementById('modal-titulo').textContent = titulo;
      document.getElementById('modal-corpo').innerHTML = html;
      const rodape = document.getElementById('modal-rodape');
      rodape.innerHTML = '';
      botoes.forEach(b => {
        const btn = document.createElement('button');
        btn.textContent = b.label;
        btn.className = b.primary
          ? 'px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold transition'
          : b.danger
            ? 'px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition'
            : 'px-4 py-2 rounded-xl border border-zinc-700 bg-[#18181c] hover:bg-zinc-800 text-zinc-300 text-xs font-semibold transition';
        btn.onclick = () => {
          if (b.onClick) b.onClick();
          if (!b.keepOpen) fecharModal();
        };
        rodape.appendChild(btn);
      });
      const ov = document.getElementById('modal-overlay');
      ov.classList.remove('hidden');
      ov.classList.add('flex');
    }

    function fecharModal() {
      const ov = document.getElementById('modal-overlay');
      ov.classList.add('hidden');
      ov.classList.remove('flex');
    }

    function pedirConfirmacao(titulo, mensagem, onConfirm, danger = true) {
      abrirModal({
        titulo,
        html: `<p class="leading-relaxed text-zinc-300">${mensagem}</p>`,
        botoes: [
          { label: 'Cancelar' },
          { label: 'Confirmar', danger, primary: !danger, onClick: onConfirm }
        ]
      });
    }

    function getBaseUrl() {
      return (window.location.origin && !window.location.origin.includes('localhost') && !window.location.origin.includes('127.0.0.1'))
        ? window.location.origin : URL_BASE_OFICIAL;
    }

    function getCondoAtivo() {
      return state.condominios.find(c => c.id === Number(state.condominioAtivoId));
    }

    function getModulosCondo(condo) {
      try {
        if (condo?.modulos_json) {
          const parsed = JSON.parse(condo.modulos_json);
          if (Array.isArray(parsed) && parsed.length) return parsed;
        }
      } catch {}
      return TODOS_MODULOS;
    }

    function getEspacosCondo(condo) {
      if (!condo) return [];
      try {
        if (condo.espacos_json) {
          const parsed = JSON.parse(condo.espacos_json);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {}
      return [
        { id: 'salao', nome: 'Salão de Festas', tipo: 'salao', capacidade: 120, taxa: Number(condo.taxa_salao || 0), prazo: Number(condo.prazo_salao || 7), foto_url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80', descricao: 'Ambiente climatizado com mesas, cadeiras e freezer.' },
        { id: 'churras1', nome: 'Churrasqueira 01', tipo: 'churrasqueira', capacidade: 20, taxa: Number(condo.taxa_churras || 0), prazo: Number(condo.prazo_churras || 2), foto_url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80', descricao: 'Churrasqueira coberta com bancada e mesas.' },
        { id: 'churras2', nome: 'Churrasqueira 02', tipo: 'churrasqueira', capacidade: 20, taxa: Number(condo.taxa_churras || 0), prazo: Number(condo.prazo_churras || 2), foto_url: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80', descricao: 'Espaço gourmet integrado ao jardim.' }
      ];
    }

    function aplicarTemaCondominio(condo) {
      const cor = (condo && condo.cor_primaria) ? condo.cor_primaria : '#f59e0b';
      document.documentElement.style.setProperty('--brand', cor);
      document.documentElement.style.setProperty('--brand-soft', `${cor}1f`);
      document.documentElement.style.setProperty('--brand-border', `${cor}55`);
    }

    function renderizarLogo(boxEl, condo) {
      if (!boxEl || !condo) return;
      const sigla = condo.nome.split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase();
      boxEl.innerHTML = condo.logo_url
        ? `<img src="${condo.logo_url}" alt="${condo.nome}" class="w-full h-full object-cover bg-white" />`
        : `<span>${sigla}</span>`;
    }

    function processarUploadLogo(event, inputId) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const max = 260;
          let w = img.width, h = img.height;
          if (w > max || h > max) {
            if (w > h) { h = Math.round((h * max) / w); w = max; }
            else { w = Math.round((w * max) / h); h = max; }
          }
          canvas.width = w; canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          document.getElementById(inputId).value = canvas.toDataURL('image/png', 0.9);
          mostrarToast('🖼️ Logo carregada!');
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }

    function mostrarView(id) {
      ['view-landing', 'view-console-master', 'view-painel-condo', 'view-morador'].forEach(v => {
        document.getElementById(v).classList.toggle('hidden', v !== id);
      });
    }

    // ==================== LANDING PAGE INTERATIVA ====================
    function selecionarPassoDemo(passo) {
      for (let i = 1; i <= 4; i++) {
        const btn = document.getElementById(`demo-step-${i}`);
        const bar = document.getElementById(`phone-bar-${i}`);
        if (btn) {
          btn.className = i === passo
            ? 'text-left p-4 rounded-2xl border border-amber-500/60 bg-amber-500/5 transition'
            : 'text-left p-4 rounded-2xl border border-zinc-800 bg-[#121215] hover:border-zinc-700 transition';
          const num = btn.querySelector('span');
          const title = btn.querySelector('strong');
          if (num) num.className = i === passo ? 'w-5 h-5 rounded-md bg-amber-500 text-zinc-950 text-[11px] font-bold flex items-center justify-center' : 'w-5 h-5 rounded-md bg-zinc-800 text-zinc-300 text-[11px] font-bold flex items-center justify-center';
          if (title) title.className = i === passo ? 'text-xs text-amber-400' : 'text-xs text-white';
        }
        if (bar) bar.className = i === passo ? 'h-1 rounded-full bg-amber-500' : 'h-1 rounded-full bg-zinc-800';
      }

      document.getElementById('phone-step-badge').textContent = `Passo ${passo}/4`;
      const body = document.getElementById('phone-demo-body');
      const conteudos = {
        1: `
          <p class="text-[10px] font-bold uppercase tracking-wider text-zinc-500">1. IDENTIFICAÇÃO DA UNIDADE</p>
          <div class="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2 text-xs">
            <div class="flex justify-between"><span class="text-zinc-400">Unidade:</span><strong class="text-white">Bloco 2 • Ap 401</strong></div>
            <div class="flex justify-between"><span class="text-zinc-400">Titular:</span><strong class="text-zinc-200">Mariana Costa</strong></div>
            <div class="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] text-center font-semibold">✔ Código validado via WhatsApp</div>
          </div>`,
        2: `
          <p class="text-[10px] font-bold uppercase tracking-wider text-zinc-500">2. ESCOLHA O ESPAÇO</p>
          <div class="p-3 rounded-xl border border-amber-500/50 bg-amber-500/5 flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 rounded-lg bg-amber-500 text-zinc-950 font-bold text-xs flex items-center justify-center">SF</div>
              <div><p class="text-xs font-bold text-white">Salão de Festas ✓</p><p class="text-[10px] text-zinc-400">Até 120 pessoas</p></div>
            </div>
            <span class="text-[10px] font-bold text-emerald-400">Disponível</span>
          </div>
          <div class="p-3 rounded-xl border border-zinc-800 bg-zinc-900/60 flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 rounded-lg bg-zinc-800 text-zinc-400 font-bold text-xs flex items-center justify-center">CH</div>
              <div><p class="text-xs font-bold text-zinc-200">Churrasqueira 01</p><p class="text-[10px] text-zinc-500">Até 20 pessoas</p></div>
            </div>
            <span class="text-[10px] text-zinc-400">Gratuita</span>
          </div>
          <div class="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-center text-[11px] text-zinc-300 font-semibold">
            Espaço: Salão de Festas (R$ 150,00)
          </div>`,
        3: `
          <p class="text-[10px] font-bold uppercase tracking-wider text-zinc-500">3. CALENDÁRIO EM TEMPO REAL</p>
          <div class="grid grid-cols-4 gap-1.5 text-center text-[11px] font-bold">
            <div class="p-2 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-400">12<span class="block text-[8px]">Ocupado</span></div>
            <div class="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">13<span class="block text-[8px]">Livre</span></div>
            <div class="p-2 rounded-lg bg-amber-500 text-zinc-950">14<span class="block text-[8px]">Selecionado</span></div>
            <div class="p-2 rounded-lg bg-zinc-800 text-zinc-500">15<span class="block text-[8px]">Manut.</span></div>
          </div>
          <div class="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-400 text-center">
            Sábado, 14 • Lançamento direto no boleto
          </div>`,
        4: `
          <p class="text-[10px] font-bold uppercase tracking-wider text-zinc-500">4. SINCRONIZADO COM PORTARIA</p>
          <div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-1.5 text-xs">
            <p class="font-bold text-emerald-400">✅ Reserva Confirmada!</p>
            <p class="text-[11px] text-zinc-300">• Lista com 28 convidados enviada à portaria</p>
            <p class="text-[11px] text-zinc-300">• Taxa de R$ 150,00 enviada ao financeiro</p>
          </div>`
      };
      body.innerHTML = conteudos[passo] || conteudos[2];
    }

    function enviarOrcamentoWhatsapp() {
      const nome = document.getElementById('lead-nome-condo').value.trim() || 'Meu Condomínio';
      const porte = document.getElementById('lead-porte-condo').value;
      const texto = `Olá! Gostaria de solicitar um orçamento do *CONDO.io*.\n\n🏢 *Condomínio:* ${nome}\n📊 *Porte:* ${porte}`;
      window.open(`https://wa.me/5582999362164?text=${encodeURIComponent(texto)}`, '_blank');
    }

    // ==================== LOGIN MODAL ====================
    function abrirModalLogin() {
      abrirModal({
        titulo: '🔐 Entrar no Painel CONDO.io',
        html: `
          <div class="space-y-3.5">
            <p class="text-zinc-400">Acesse com seu e-mail e senha de Super Admin, Síndico ou Portaria:</p>
            <div>
              <label class="block text-[11px] font-bold uppercase text-zinc-400 mb-1">E-mail</label>
              <input type="email" id="modal-login-email" placeholder="admin@sistema.com"
                class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-500" />
            </div>
            <div>
              <label class="block text-[11px] font-bold uppercase text-zinc-400 mb-1">Senha</label>
              <input type="password" id="modal-login-senha" placeholder="••••"
                onkeydown="if(event.key==='Enter') executarLoginModal()"
                class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-500" />
            </div>
          </div>
        `,
        botoes: [
          { label: 'Cancelar' },
          { label: 'Acessar Painel', primary: true, keepOpen: true, onClick: executarLoginModal }
        ]
      });
      setTimeout(() => document.getElementById('modal-login-email')?.focus(), 50);
    }

    async function executarLoginModal() {
      const email = document.getElementById('modal-login-email').value.trim();
      const senha = document.getElementById('modal-login-senha').value.trim();
      if (!email || !senha) return mostrarToast('⚠️ Informe e-mail e senha.');

      try {
        const resp = await fetch('/api/db', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'login', payload: { email, senha } })
        });
        const data = await resp.json();
        if (!resp.ok) {
          mostrarToast(`❌ ${data.error || 'Credenciais inválidas.'}`);
          return;
        }
        fecharModal();
        state.user = data.user;
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(state.user));
        state.condominioAtivoId = state.user.condominioId ? Number(state.user.condominioId) : null;
        state.menuSaasAtivo = state.user.role === 'portaria' ? 'portaria' : 'dashboard';
        await carregarDadosIsolados();
      } catch {
        mostrarToast('❌ Erro de conexão com o servidor.');
      }
    }

    // ==================== INICIALIZAÇÃO & CARREGAMENTO ====================
    async function inicializar() {
      selecionarPassoDemo(2);
      const params = new URLSearchParams(window.location.search);
      state.slugMorador = params.get('condo');

      if (state.slugMorador) {
        await carregarDadosIsolados();
        return;
      }

      const salvo = sessionStorage.getItem(SESSION_KEY);
      if (salvo) {
        try { state.user = JSON.parse(salvo); } catch {}
      }

      if (state.user) {
        await carregarDadosIsolados();
      } else {
        mostrarView('view-landing');
      }
    }

    function sairSistema() {
      state.user = null;
      state.condominioAtivoId = null;
      state.condominios = [];
      sessionStorage.removeItem(SESSION_KEY);
      mostrarView('view-landing');
    }

    async function carregarDadosIsolados() {
      let query = '';
      if (state.slugMorador) {
        query = `?slug=${encodeURIComponent(state.slugMorador)}`;
      } else if (state.user.role === 'master') {
        query = '?master=1';
      } else {
        query = `?condominioId=${state.user.condominioId}`;
      }

      const resp = await fetch(`/api/db${query}`);
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        if (state.slugMorador) {
          mostrarView('view-morador');
          document.getElementById('morador-titulo-condo').textContent = 'Portal Indisponível';
          document.getElementById('card-login-morador').innerHTML = `<p class="text-xs text-center text-zinc-400">${err.error || 'Condomínio não encontrado.'}</p>`;
        }
        return;
      }

      const data = await resp.json();
      state.condominios = data.condominios || [];
      state.perfis = data.perfis || [];
      state.unidades = data.unidades || [];
      state.reservas = data.reservas || [];
      state.bloqueios = data.bloqueios || [];

      if (state.slugMorador) {
        state.condominioAtivoId = state.condominios[0]?.id || null;
        renderizarTelaMorador();
      } else if (state.user.role === 'master') {
        if (state.condominioAtivoId && state.condominios.some(c => c.id === Number(state.condominioAtivoId))) {
          renderizarPainelCondo();
        } else {
          state.condominioAtivoId = null;
          renderizarConsoleMaster();
        }
      } else {
        state.condominioAtivoId = Number(state.user.condominioId);
        renderizarPainelCondo();
      }
    }

    async function executarAcao(action, payload) {
      const resp = await fetch('/api/db', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, payload })
      });
      const data = await resp.json();
      if (!resp.ok) {
        mostrarToast(`❌ ${data.error || 'Erro ao salvar.'}`);
        return false;
      }
      await carregarDadosIsolados();
      return true;
    }

    // ==================== CONSOLE MASTER (TELA GERENCIAMENTO) ====================
    function renderizarConsoleMaster() {
      mostrarView('view-console-master');
      document.getElementById('master-total-condos').textContent = state.condominios.length;
      const base = getBaseUrl();

      document.getElementById('tabela-condominios-master').innerHTML = state.condominios.map(c => {
        const modulos = getModulosCondo(c);
        const linkCurto = `/?condo=${c.slug}`;
        const linkCompleto = `${base}${linkCurto}`;
        const ativo = c.ativo !== false;
        const sigla = c.nome.split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase();

        return `
          <tr class="hover:bg-zinc-900/40 transition ${ativo ? '' : 'opacity-60'}">
            <td class="py-4 px-6">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 text-amber-400 font-extrabold flex items-center justify-center overflow-hidden shrink-0">
                  ${c.logo_url ? `<img src="${c.logo_url}" class="w-full h-full object-cover bg-white" />` : sigla}
                </div>
                <div>
                  <p class="font-bold text-white text-sm">${c.nome}</p>
                  <p class="text-[11px] text-zinc-500">${c.cidade || 'Brasil'}</p>
                </div>
              </div>
            </td>

            <td class="py-4 px-4">
              <p class="font-bold text-white text-xs">${c.responsavel_nome || 'Síndico Geral'}</p>
              <p class="text-[11px] text-zinc-400">${c.email_contato || '—'}</p>
              ${c.telefone_contato ? `<p class="text-[11px] text-amber-400 mt-0.5">📞 ${c.telefone_contato}</p>` : ''}
            </td>

            <td class="py-4 px-4">
              <div class="inline-flex items-center gap-1.5">
                <button onclick="navigator.clipboard.writeText('${linkCompleto}'); mostrarToast('📋 Link exclusivo copiado!');"
                  class="px-3 py-1.5 rounded-xl bg-[#18181c] hover:bg-zinc-800 border border-zinc-800 text-amber-400 font-mono text-[11px] flex items-center gap-1.5 transition"
                  title="Copiar link completo">
                  <span>📋</span> <span>${linkCurto}</span>
                </button>
                <a href="${linkCompleto}" target="_blank"
                  class="p-2 rounded-xl bg-[#18181c] hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition"
                  title="Abrir Portal do Condomínio">
                  ↗
                </a>
              </div>
            </td>

            <td class="py-4 px-4">
              <div class="space-y-1.5 max-w-[230px]">
                <span class="inline-block px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/40 text-amber-400 text-[10px] font-extrabold">
                  ${c.plano || 'PRO'}
                </span>
                <div class="flex flex-wrap gap-1">
                  ${modulos.map(m => `<span class="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold">${m}</span>`).join('')}
                </div>
              </div>
            </td>

            <td class="py-4 px-6 text-right">
              <div class="inline-flex items-center gap-1.5">
                <button onclick="entrarPainelCondominioMaster(${c.id})"
                  class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs transition shadow-md shadow-amber-500/10">
                  <span>👁️</span> <span>Gerenciar Painel</span>
                </button>
                <button onclick="abrirModalEditarCondominioMaster(${c.id})"
                  class="p-2 rounded-xl bg-[#18181c] hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition"
                  title="Editar Cadastro Master">
                  ✏️
                </button>
                <button onclick="alternarStatusCondominioMaster(${c.id})"
                  class="p-2 rounded-xl bg-[#18181c] hover:bg-zinc-800 border border-zinc-800 ${ativo ? 'text-emerald-400' : 'text-rose-400'} transition"
                  title="${ativo ? 'Bloquear Acesso' : 'Desbloquear Acesso'}">
                  ${ativo ? '🔓' : '🔒'}
                </button>
              </div>
            </td>
          </tr>`;
      }).join('');
    }

    function entrarPainelCondominioMaster(condoId) {
      state.condominioAtivoId = Number(condoId);
      state.menuSaasAtivo = 'dashboard';
      renderizarPainelCondo();
    }

    function voltarConsoleMaster() {
      state.condominioAtivoId = null;
      renderizarConsoleMaster();
    }

    function abrirModalNovoCondominio() {
      abrirModal({
        titulo: '+ Novo Condomínio Credenciado',
        html: `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="sm:col-span-2">
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">Nome do Condomínio *</label>
              <input type="text" id="mc-nome" placeholder="Ex: Residencial Solar das Acácias" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">Síndico / Responsável</label>
              <input type="text" id="mc-resp" placeholder="Nome do Síndico" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">Cidade / UF</label>
              <input type="text" id="mc-cidade" placeholder="Maceió - AL" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">E-mail de Acesso do Síndico</label>
              <input type="email" id="mc-email" placeholder="sindico@condominio.com" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">Senha Inicial do Síndico</label>
              <input type="text" id="mc-senha" value="1234" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">WhatsApp</label>
              <input type="text" id="mc-tel" placeholder="(82) 99999-0000" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">Taxa Salão Padrão (R$)</label>
              <input type="number" id="mc-taxa" value="150" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
            </div>
            <div class="sm:col-span-2 grid grid-cols-3 gap-2">
              <div>
                <label class="block text-[10px] font-bold text-zinc-400 mb-1">Blocos</label>
                <input type="number" id="mc-blocos" value="2" min="0" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
              </div>
              <div>
                <label class="block text-[10px] font-bold text-zinc-400 mb-1">Andares</label>
                <input type="number" id="mc-andares" value="4" min="0" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
              </div>
              <div>
                <label class="block text-[10px] font-bold text-zinc-400 mb-1">Aps / Andar</label>
                <input type="number" id="mc-aps" value="4" min="0" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
              </div>
            </div>
            <div class="sm:col-span-2">
              <label class="block text-[11px] font-bold text-zinc-400 mb-1.5">Módulos Liberados</label>
              <div class="flex flex-wrap gap-2">
                ${TODOS_MODULOS.map(m => `
                  <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#18181c] border border-zinc-800 text-xs cursor-pointer">
                    <input type="checkbox" class="mc-mod" value="${m}" checked />
                    <span>${m}</span>
                  </label>`).join('')}
              </div>
            </div>
          </div>
        `,
        botoes: [
          { label: 'Cancelar' },
          {
            label: 'Credenciar Condomínio',
            primary: true,
            keepOpen: true,
            onClick: async () => {
              const nome = document.getElementById('mc-nome').value.trim();
              if (!nome) return mostrarToast('⚠️ Informe o nome do condomínio.');
              const modulos = [...document.querySelectorAll('.mc-mod:checked')].map(el => el.value);
              const ok = await executarAcao('criar_condominio', {
                nome,
                responsavelNome: document.getElementById('mc-resp').value.trim(),
                cidade: document.getElementById('mc-cidade').value.trim(),
                emailContato: document.getElementById('mc-email').value.trim(),
                senhaSindico: document.getElementById('mc-senha').value.trim() || '1234',
                telefoneContato: document.getElementById('mc-tel').value.trim(),
                taxaSalao: Number(document.getElementById('mc-taxa').value || 0),
                qtdBlocos: Number(document.getElementById('mc-blocos').value || 0),
                qtdAndares: Number(document.getElementById('mc-andares').value || 0),
                apsPorAndar: Number(document.getElementById('mc-aps').value || 0),
                modulos
              });
              if (ok) {
                fecharModal();
                mostrarToast('🏢 Condomínio credenciado com sucesso!');
              }
            }
          }
        ]
      });
    }

    function abrirModalEditarCondominioMaster(id) {
      const c = state.condominios.find(x => x.id === id);
      if (!c) return;
      const modulosAtuais = getModulosCondo(c);

      abrirModal({
        titulo: `✏️ Editar Condomínio — ${c.nome}`,
        html: `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="sm:col-span-2">
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">Nome do Condomínio</label>
              <input type="text" id="ed-nome" value="${c.nome}" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">Síndico / Responsável</label>
              <input type="text" id="ed-resp" value="${c.responsavel_nome || ''}" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">Cidade / UF</label>
              <input type="text" id="ed-cidade" value="${c.cidade || ''}" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">E-mail</label>
              <input type="email" id="ed-email" value="${c.email_contato || ''}" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">Telefone / WhatsApp</label>
              <input type="text" id="ed-tel" value="${c.telefone_contato || ''}" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">Plano</label>
              <select id="ed-plano" class="w-full rounded-xl border border-zinc-800 bg-[#18181c] px-3 py-2 text-white">
                <option value="PRO" ${(c.plano || 'PRO') === 'PRO' ? 'selected' : ''}>PRO</option>
                <option value="ENTERPRISE" ${c.plano === 'ENTERPRISE' ? 'selected' : ''}>ENTERPRISE</option>
                <option value="ESSENCIAL" ${c.plano === 'ESSENCIAL' ? 'selected' : ''}>ESSENCIAL</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-zinc-400 mb-1">Logo (Upload)</label>
              <input type="file" accept="image/*" onchange="processarUploadLogo(event, 'ed-logo')"
                class="block w-full text-[11px] text-zinc-400 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:font-bold file:bg-amber-500 file:text-zinc-950" />
              <input type="hidden" id="ed-logo" value="${c.logo_url || ''}" />
            </div>
            <div class="sm:col-span-2">
              <label class="block text-[11px] font-bold text-zinc-400 mb-1.5">Módulos Ativos</label>
              <div class="flex flex-wrap gap-2">
                ${TODOS_MODULOS.map(m => `
                  <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#18181c] border border-zinc-800 text-xs cursor-pointer">
                    <input type="checkbox" class="ed-mod" value="${m}" ${modulosAtuais.includes(m) ? 'checked' : ''} />
                    <span>${m}</span>
                  </label>`).join('')}
              </div>
            </div>
          </div>
        `,
        botoes: [
          ...(state.condominios.length > 1 ? [{
            label: 'Excluir Condomínio',
            danger: true,
            onClick: () => {
              pedirConfirmacao('Excluir Condomínio', `Remover permanentemente <strong>${c.nome}</strong>?`, async () => {
                await executarAcao('excluir_condominio', { id: c.id });
                mostrarToast('🗑️ Condomínio excluído.');
              });
            }
          }] : []),
          { label: 'Cancelar' },
          {
            label: 'Salvar Alterações',
            primary: true,
            onClick: async () => {
              const modulos = [...document.querySelectorAll('.ed-mod:checked')].map(el => el.value);
              await executarAcao('editar_condominio_master', {
                id: c.id,
                nome: document.getElementById('ed-nome').value.trim() || c.nome,
                responsavelNome: document.getElementById('ed-resp').value.trim(),
                cidade: document.getElementById('ed-cidade').value.trim(),
                emailContato: document.getElementById('ed-email').value.trim(),
                telefoneContato: document.getElementById('ed-tel').value.trim(),
                plano: document.getElementById('ed-plano').value,
                logoUrl: document.getElementById('ed-logo').value,
                modulos
              });
              mostrarToast('✅ Condomínio atualizado!');
            }
          }
        ]
      });
    }

    async function alternarStatusCondominioMaster(id) {
      await executarAcao('alternar_status_condominio', { id });
      mostrarToast('🔒 Status do condomínio alterado.');
    }

    // ==================== PAINEL DO CONDOMÍNIO (GERENCIAR PAINEL) ====================
    function renderizarPainelCondo() {
      mostrarView('view-painel-condo');
      const condo = getCondoAtivo();
      if (!condo) return voltarConsoleMaster();

      const role = state.user.role;
      const isMaster = role === 'master';
      document.getElementById('btn-voltar-master').classList.toggle('hidden', !isMaster);

      renderizarLogo(document.getElementById('sidebar-logo-box'), condo);
      document.getElementById('sidebar-condo-nome').textContent = condo.nome;
      document.getElementById('sidebar-condo-cidade').textContent = condo.cidade || 'Painel Operacional';

      document.getElementById('user-logado-nome').textContent = state.user.nome;
      const roleLabels = { master: 'Admin Geral (Master)', gestao: 'Gestão do Condomínio', portaria: 'Portaria / Operação' };
      document.getElementById('user-logado-role').textContent = roleLabels[role] || role;

      const menusPermitidos = [];
      document.querySelectorAll('.menu-btn').forEach(btn => {
        const allowed = btn.dataset.roles.split(',').includes(role);
        btn.classList.toggle('hidden', !allowed);
        if (allowed) menusPermitidos.push(btn.dataset.menu);
      });

      if (!menusPermitidos.includes(state.menuSaasAtivo)) {
        state.menuSaasAtivo = menusPermitidos[0];
      }
      navegarPainelCondo(state.menuSaasAtivo);
    }

    function navegarPainelCondo(menu) {
      state.menuSaasAtivo = menu;

      document.querySelectorAll('.menu-btn').forEach(btn => {
        const ativo = btn.dataset.menu === menu;
        btn.className = ativo
          ? 'menu-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition bg-amber-500 text-zinc-950 font-bold'
          : 'menu-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition text-zinc-400 hover:bg-zinc-800/70 hover:text-white';
      });

      document.querySelectorAll('.saas-sec').forEach(sec => {
        sec.classList.toggle('hidden', sec.id !== `sec-${menu}`);
      });

      const titulos = {
        dashboard: ['Visão Geral', 'Indicadores operacionais e próximos eventos do condomínio'],
        portaria: ['Portaria & Convidados', 'Controle de chaves, vistorias e lista de convidados'],
        financeiro: ['Financeiro ($)', 'Lançamento de taxas e multas no boleto condominial'],
        espacos: ['Espaços & Bloqueios', 'Gestão de fotos, valores, prazos e bloqueios de manutenção'],
        unidades: ['Unidades & CSV', 'Cadastro de blocos, apartamentos e situação financeira'],
        identidade: ['Identidade, Logo & QR', 'Personalização visual, dados institucionais e link dos moradores'],
        equipe: ['Equipe & Acessos', 'Gerenciamento de usuários autorizados neste condomínio']
      };
      const [t, sub] = titulos[menu] || ['Painel', ''];
      document.getElementById('painel-page-title').textContent = t;
      document.getElementById('painel-page-subtitle').textContent = sub;

      if (menu === 'dashboard') renderizarDashboard();
      if (menu === 'portaria') renderizarPortaria();
      if (menu === 'financeiro') renderizarFinanceiro();
      if (menu === 'espacos') renderizarEspacosEBloqueios();
      if (menu === 'unidades') renderizarUnidades();
      if (menu === 'identidade') renderizarIdentidade();
      if (menu === 'equipe') renderizarEquipe();
    }

    function abrirLinkCondomino() {
      const condo = getCondoAtivo();
      if (!condo) return;
      window.open(`${getBaseUrl()}/?condo=${condo.slug}`, '_blank');
    }

    function getUnidadesAtivas() { return state.unidades.filter(u => u.condominio_id === Number(state.condominioAtivoId)); }
    function getReservasAtivas() { return state.reservas.filter(r => r.condominio_id === Number(state.condominioAtivoId)); }
    function getBloqueiosAtivos() { return state.bloqueios.filter(b => b.condominio_id === Number(state.condominioAtivoId)); }

    function formatarDataBR(iso) { const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; }
    function diasAteData(iso) {
      const alvo = new Date(iso + 'T12:00:00');
      const agora = new Date(); agora.setHours(12, 0, 0, 0);
      return Math.ceil((alvo - agora) / (1000 * 60 * 60 * 24));
    }

    // --- Dashboard ---
    function renderizarDashboard() {
      const condo = getCondoAtivo();
      const espacos = getEspacosCondo(condo);
      const unids = getUnidadesAtivas();
      const res = getReservasAtivas();
      const hojeIso = new Date().toISOString().slice(0, 10);
      const confirmadas = res.filter(r => r.status === 'confirmada');
      const eventosHoje = confirmadas.filter(r => r.data_evento === hojeIso);
      const pendenteBoleto = res.reduce((acc, r) => (Number(r.valor) > 0 && !r.lancado_boleto ? acc + Number(r.valor) : acc), 0);

      document.getElementById('kpi-reservas-ativas').textContent = confirmadas.length;
      document.getElementById('kpi-eventos-hoje').textContent = eventosHoje.length;
      document.getElementById('kpi-boleto-pendente').textContent = `R$ ${pendenteBoleto.toFixed(2)}`;
      document.getElementById('kpi-total-unidades').textContent = unids.length;

      const proximas = confirmadas.filter(r => r.data_evento >= hojeIso).slice(0, 6);
      const box = document.getElementById('lista-proximas-reservas-kpi');
      box.innerHTML = proximas.length
        ? proximas.map(r => {
            const u = unids.find(x => x.id === r.unidade_id) || { bloco: '?', ap: '?', proprietario: '—' };
            const esp = espacos.find(e => e.id === r.espaco_id) || { nome: r.espaco_id };
            return `
              <div class="py-3 flex items-center justify-between gap-2 text-xs">
                <div>
                  <strong class="text-white">${formatarDataBR(r.data_evento)} — ${esp.nome}</strong>
                  <span class="block text-zinc-400">${u.bloco} • Ap ${u.ap} (${u.proprietario})</span>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold">Confirmada</span>
              </div>`;
          }).join('')
        : '<p class="text-xs text-zinc-500 py-3">Nenhuma reserva futura agendada.</p>';
    }

    // --- Portaria ---
    function renderizarPortaria() {
      const condo = getCondoAtivo();
      const espacos = getEspacosCondo(condo);
      const unids = getUnidadesAtivas();
      const confirmadas = getReservasAtivas().filter(r => r.status === 'confirmada');
      const tbody = document.getElementById('tabela-coordenacao');

      if (!confirmadas.length) {
        tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-xs text-zinc-500">Nenhuma reserva confirmada neste condomínio.</td></tr>`;
        return;
      }

      tbody.innerHTML = confirmadas.map(r => {
        const u = unids.find(x => x.id === r.unidade_id) || { bloco: '?', ap: '?', proprietario: '—' };
        const esp = espacos.find(e => e.id === r.espaco_id) || { nome: r.espaco_id };
        let convidados = [];
        try { convidados = JSON.parse(r.convidados_json || '[]'); } catch {}

        return `
          <tr>
            <td class="py-3 px-3 font-bold text-white">${formatarDataBR(r.data_evento)}</td>
            <td class="py-3 px-3 text-zinc-300">${esp.nome}</td>
            <td class="py-3 px-3"><strong class="text-white">${u.bloco} - Ap ${u.ap}</strong><span class="block text-xs text-zinc-400">${u.proprietario}</span></td>
            <td class="py-3 px-3">
              <button onclick="verConvidadosPortaria(${r.id})" class="px-2.5 py-1 rounded-lg bg-[#18181c] hover:bg-zinc-800 border border-zinc-700 text-amber-400 text-xs font-semibold">
                👥 Ver Lista (${convidados.length})
              </button>
            </td>
            <td class="py-3 px-3">
              <label class="inline-flex items-center gap-2 text-xs font-semibold text-zinc-300 cursor-pointer">
                <input type="checkbox" id="chk-chave-${r.id}" ${r.chaves_entregues ? 'checked' : ''} class="rounded" />
                <span>Chaves / Vistoria</span>
              </label>
            </td>
            <td class="py-3 px-3">
              <input type="text" id="obs-port-${r.id}" value="${r.observacao_portaria || ''}" placeholder="Anotações..."
                class="w-full rounded-lg border border-zinc-800 bg-[#18181c] px-2.5 py-1.5 text-xs text-white" />
            </td>
            <td class="py-3 px-3 text-right">
              <button onclick="salvarPortaria(${r.id})" class="px-3 py-1.5 bg-amber-500 text-zinc-950 rounded-lg text-xs font-bold">Salvar</button>
            </td>
          </tr>`;
      }).join('');
    }

    function verConvidadosPortaria(reservaId) {
      const r = state.reservas.find(x => x.id === reservaId);
      let lista = [];
      try { lista = JSON.parse(r?.convidados_json || '[]'); } catch {}
      abrirModal({
        titulo: `👥 Convidados Autorizados — ${formatarDataBR(r.data_evento)}`,
        html: lista.length
          ? `<div class="divide-y divide-zinc-800">${lista.map(c => `<div class="py-2 flex justify-between"><strong class="text-white">${c.nome}</strong><span class="text-zinc-400">${c.doc || 'Sem doc.'}</span></div>`).join('')}</div>`
          : '<p class="text-zinc-400">O morador ainda não cadastrou convidados para este evento.</p>',
        botoes: [{ label: 'Fechar', primary: true }]
      });
    }

    async function salvarPortaria(id) {
      const chavesEntregues = document.getElementById(`chk-chave-${id}`).checked;
      const observacaoPortaria = document.getElementById(`obs-port-${id}`).value.trim();
      await executarAcao('atualizar_portaria', { id, chavesEntregues, observacaoPortaria });
      mostrarToast('🔑 Registro da portaria salvo!');
    }

    // --- Financeiro ---
    function renderizarFinanceiro() {
      const condo = getCondoAtivo();
      const espacos = getEspacosCondo(condo);
      const unids = getUnidadesAtivas();
      const res = getReservasAtivas();
      let totalPendente = 0;

      document.getElementById('tabela-lancamentos-gestao').innerHTML = res.map(r => {
        const u = unids.find(x => x.id === r.unidade_id) || { bloco: '?', ap: '?', proprietario: '—' };
        const esp = espacos.find(e => e.id === r.espaco_id) || { nome: r.espaco_id };
        const val = Number(r.valor);
        if (val > 0 && !r.lancado_boleto) totalPendente += val;

        const st = r.status === 'confirmada'
          ? '<span class="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">Confirmada</span>'
          : r.status === 'cancelada_com_multa'
            ? '<span class="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 text-xs font-semibold">Multa</span>'
            : '<span class="px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-xs">Cancelada</span>';

        return `
          <tr>
            <td class="py-3 px-3 font-medium text-white">${formatarDataBR(r.data_evento)}</td>
            <td class="py-3 px-3"><strong class="text-white">${u.bloco} - Ap ${u.ap}</strong><span class="block text-xs text-zinc-400">${u.proprietario}</span></td>
            <td class="py-3 px-3 text-zinc-300">${esp.nome}</td>
            <td class="py-3 px-3">${st}</td>
            <td class="py-3 px-3 font-bold text-white">R$ ${val.toFixed(2)}<span class="block text-[10px] font-normal text-zinc-400">${r.observacao_financeira}</span></td>
            <td class="py-3 px-3 text-xs">${val === 0 ? '—' : r.lancado_boleto ? '<span class="text-emerald-400 font-semibold">✔ Lançado</span>' : '<span class="text-amber-400 font-semibold">⏳ Pendente</span>'}</td>
            <td class="py-3 px-3 text-right">${val > 0 && !r.lancado_boleto ? `<button onclick="marcarLancadoBoleto(${r.id})" class="px-3 py-1 bg-amber-500 text-zinc-950 rounded-lg text-xs font-bold">Lançar Boleto $</button>` : ''}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="7" class="py-6 text-center text-xs text-zinc-500">Nenhum lançamento registrado.</td></tr>`;

      document.getElementById('total-lancar-boleto').textContent = `R$ ${totalPendente.toFixed(2)}`;
    }

    async function marcarLancadoBoleto(id) {
      await executarAcao('marcar_boleto', { id });
      mostrarToast('💰 Marcado como lançado no boleto!');
    }

    // --- Espaços & Bloqueios ---
    function renderizarEspacosEBloqueios() {
      const condo = getCondoAtivo();
      const espacos = getEspacosCondo(condo);
      const bloqueios = getBloqueiosAtivos();

      document.getElementById('lista-edicao-espacos').innerHTML = espacos.map((e, idx) => `
        <div class="p-4 rounded-xl border border-zinc-800 bg-[#18181c] space-y-2.5 text-xs">
          <img src="${e.foto_url || ''}" class="w-full h-24 object-cover rounded-lg bg-zinc-900" />
          <div>
            <label class="font-semibold text-zinc-400">Nome do Espaço</label>
            <input type="text" id="esp-nome-${idx}" value="${e.nome}" class="w-full mt-0.5 rounded-lg border border-zinc-800 bg-[#121215] px-2.5 py-1.5 text-white" />
          </div>
          <div class="grid grid-cols-3 gap-1.5">
            <div>
              <label class="font-semibold text-zinc-400">Capac.</label>
              <input type="number" id="esp-cap-${idx}" value="${e.capacidade}" class="w-full mt-0.5 rounded-lg border border-zinc-800 bg-[#121215] px-2 py-1.5 text-white" />
            </div>
            <div>
              <label class="font-semibold text-zinc-400">Taxa R$</label>
              <input type="number" id="esp-taxa-${idx}" value="${e.taxa}" class="w-full mt-0.5 rounded-lg border border-zinc-800 bg-[#121215] px-2 py-1.5 text-white" />
            </div>
            <div>
              <label class="font-semibold text-zinc-400">Prazo (d)</label>
              <input type="number" id="esp-prazo-${idx}" value="${e.prazo}" class="w-full mt-0.5 rounded-lg border border-zinc-800 bg-[#121215] px-2 py-1.5 text-white" />
            </div>
          </div>
          <div>
            <label class="font-semibold text-zinc-400">URL da Foto</label>
            <input type="text" id="esp-foto-${idx}" value="${e.foto_url || ''}" class="w-full mt-0.5 rounded-lg border border-zinc-800 bg-[#121215] px-2.5 py-1.5 text-white" />
          </div>
          <div>
            <label class="font-semibold text-zinc-400">Descrição / Itens</label>
            <input type="text" id="esp-desc-${idx}" value="${e.descricao || ''}" class="w-full mt-0.5 rounded-lg border border-zinc-800 bg-[#121215] px-2.5 py-1.5 text-white" />
          </div>
        </div>
      `).join('');

      document.getElementById('bloq-espaco').innerHTML = espacos.map(e =>
        `<option value="${e.id}">${e.nome}</option>`
      ).join('');

      document.getElementById('lista-bloqueios-ativos').innerHTML = bloqueios.map(b => {
        const esp = espacos.find(e => e.id === b.espaco_id) || { nome: b.espaco_id };
        return `
          <div class="py-2.5 flex items-center justify-between">
            <span><strong class="text-white">${formatarDataBR(b.data_evento)}</strong> • ${esp.nome} — <span class="text-zinc-400">${b.motivo}</span></span>
            <button onclick="excluirBloqueioData(${b.id})" class="text-rose-400 hover:underline font-semibold">Remover</button>
          </div>`;
      }).join('') || '<p class="text-zinc-500 py-2">Nenhuma data bloqueada.</p>';
    }

    async function salvarEspacosCondominio() {
      const condo = getCondoAtivo();
      const atuais = getEspacosCondo(condo);
      const atualizados = atuais.map((e, idx) => ({
        ...e,
        nome: document.getElementById(`esp-nome-${idx}`).value.trim() || e.nome,
        capacidade: Number(document.getElementById(`esp-cap-${idx}`).value || 0),
        taxa: Number(document.getElementById(`esp-taxa-${idx}`).value || 0),
        prazo: Number(document.getElementById(`esp-prazo-${idx}`).value || 0),
        foto_url: document.getElementById(`esp-foto-${idx}`).value.trim(),
        descricao: document.getElementById(`esp-desc-${idx}`).value.trim()
      }));

      await executarAcao('salvar_espacos', {
        condominioId: condo.id,
        espacos: atualizados,
        atualizadoPor: state.user.nome
      });
      mostrarToast('✅ Espaços atualizados!');
    }

    async function criarBloqueioData() {
      const condo = getCondoAtivo();
      const espacoId = document.getElementById('bloq-espaco').value;
      const dataEvento = document.getElementById('bloq-data').value;
      const motivo = document.getElementById('bloq-motivo').value.trim() || 'Manutenção';
      if (!dataEvento) return mostrarToast('⚠️ Selecione a data.');

      await executarAcao('criar_bloqueio', { condominioId: condo.id, espacoId, dataEvento, motivo });
      document.getElementById('bloq-motivo').value = '';
      mostrarToast('🔒 Data bloqueada no calendário!');
    }

    async function excluirBloqueioData(id) {
      await executarAcao('excluir_bloqueio', { id });
      mostrarToast('🔓 Bloqueio removido.');
    }

    // --- Unidades ---
    function renderizarUnidades() {
      const unids = getUnidadesAtivas();
      const blocos = [...new Set(unids.map(u => u.bloco))];
      document.getElementById('lista-botoes-excluir-bloco').innerHTML = blocos.map(b => {
        const qtd = unids.filter(u => u.bloco === b).length;
        return `<button onclick="excluirBloco('${b}')" class="px-3 py-1.5 rounded-lg bg-[#18181c] border border-rose-800 text-rose-300 hover:bg-rose-600 hover:text-white text-xs font-semibold transition">Excluir ${b} (${qtd})</button>`;
      }).join('') || '<span class="text-xs text-zinc-500">Nenhum bloco.</span>';

      renderizarTabelaUnidades();
    }

    function renderizarTabelaUnidades() {
      const termo = (document.getElementById('busca-unidade')?.value || '').toLowerCase();
      const unids = getUnidadesAtivas();
      const filtradas = unids.filter(u =>
        u.bloco.toLowerCase().includes(termo) || u.ap.toLowerCase().includes(termo) ||
        u.proprietario.toLowerCase().includes(termo) || (u.whatsapp || '').toLowerCase().includes(termo) || (u.email || '').toLowerCase().includes(termo)
      );
      document.getElementById('contador-unidades').textContent = `Exibindo ${filtradas.length} de ${unids.length} unidades`;
      document.getElementById('tabela-unidades-gestao').innerHTML = filtradas.map(u => `
        <tr>
          <td class="py-2.5 px-3 font-medium text-zinc-300">${u.bloco}</td>
          <td class="py-2.5 px-3 font-bold text-white">Ap ${u.ap}</td>
          <td class="py-2.5 px-3 text-zinc-200">${u.proprietario}</td>
          <td class="py-2.5 px-3 text-xs text-zinc-400"><div>📱 ${u.whatsapp || '—'}</div><div class="text-zinc-500">✉️ ${u.email || '—'}</div></td>
          <td class="py-2.5 px-3">
            <button onclick="alternarAdimplencia(${u.id})" class="px-2.5 py-1 rounded-full text-xs font-semibold ${u.adimplente ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'}">
              ${u.adimplente ? 'Adimplente' : 'Inadimplente'}
            </button>
          </td>
          <td class="py-2.5 px-3 text-right">
            <button onclick="excluirUnidade(${u.id})" class="px-2.5 py-1 rounded-lg border border-rose-800 text-rose-300 hover:bg-rose-600 hover:text-white text-xs font-semibold">Excluir</button>
          </td>
        </tr>`).join('');
    }

    async function adicionarUnidade() {
      const condo = getCondoAtivo();
      const bloco = document.getElementById('novo-bloco').value.trim();
      const ap = document.getElementById('novo-ap').value.trim();
      const proprietario = document.getElementById('novo-proprietario').value.trim();
      const whatsapp = document.getElementById('novo-whatsapp').value.trim();
      const email = document.getElementById('novo-email').value.trim();
      if (!bloco || !ap || !proprietario) return mostrarToast('⚠️ Preencha Bloco, Apartamento e Proprietário.');

      await executarAcao('upsert_unidade', { condominioId: condo.id, bloco, ap, proprietario, whatsapp, email });
      ['novo-ap', 'novo-proprietario', 'novo-whatsapp', 'novo-email'].forEach(id => document.getElementById(id).value = '');
      mostrarToast('🏢 Unidade salva!');
    }

    function importarCSV(event) {
      const file = event.target.files[0];
      if (!file) return;
      const condo = getCondoAtivo();
      const reader = new FileReader();
      reader.onload = async (e) => {
        const linhas = e.target.result.split(/\r?\n/).filter(l => l.trim());
        const lista = [];
        linhas.forEach((linha, idx) => {
          const cols = linha.split(/[;,]/).map(c => c.trim());
          if (idx === 0 && cols[0].toLowerCase().includes('bloco')) return;
          if (cols.length >= 3 && cols[0] && cols[1] && cols[2]) {
            lista.push({ bloco: cols[0], ap: cols[1], proprietario: cols[2], whatsapp: cols[3] || '', email: cols[4] || '' });
          }
        });
        if (!lista.length) return mostrarToast('⚠️ Nenhuma linha válida encontrada.');
        await executarAcao('importar_unidades', { condominioId: condo.id, lista });
        mostrarToast(`📥 ${lista.length} unidades importadas!`);
      };
      reader.readAsText(file, 'UTF-8');
    }

    function excluirBloco(bloco) {
      const condo = getCondoAtivo();
      pedirConfirmacao('Excluir Bloco', `Remover o <strong>${bloco}</strong> inteiro e todas as suas unidades?`, async () => {
        await executarAcao('excluir_bloco', { condominioId: condo.id, bloco });
        mostrarToast(`🗑️ ${bloco} excluído.`);
      });
    }

    function excluirUnidade(id) {
      pedirConfirmacao('Excluir Unidade', 'Remover este apartamento do cadastro?', async () => {
        await executarAcao('excluir_unidade', { id });
        mostrarToast('🗑️ Unidade excluída.');
      });
    }

    async function alternarAdimplencia(id) {
      await executarAcao('alternar_adimplencia', { id });
    }

    // --- Identidade & QR ---
    function renderizarIdentidade() {
      const condo = getCondoAtivo();
      if (!condo) return;

      document.getElementById('id-nome').value = condo.nome || '';
      document.getElementById('id-responsavel').value = condo.responsavel_nome || '';
      document.getElementById('id-cidade').value = condo.cidade || '';
      document.getElementById('id-endereco').value = condo.endereco || '';
      document.getElementById('id-cnpj').value = condo.cnpj || '';
      document.getElementById('id-telefone').value = condo.telefone_contato || '';
      document.getElementById('id-email').value = condo.email_contato || '';
      document.getElementById('id-aviso').value = condo.aviso_morador || '';
      document.getElementById('id-logo-url').value = condo.logo_url || '';
      document.getElementById('id-cor').value = condo.cor_primaria || '#f59e0b';

      const linkCondo = `${getBaseUrl()}/?condo=${condo.slug}`;
      document.getElementById('qr-badge-condo').textContent = condo.nome.toUpperCase();
      document.getElementById('img-qrcode-portaria').src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(linkCondo)}`;
      document.getElementById('url-placa-portaria').textContent = linkCondo;
      document.getElementById('texto-whatsapp').value =
        `🏡 *${condo.nome.toUpperCase()} — RESERVAS ONLINE*\n\nOlá, moradores! Os agendamentos do *Salão de Festas* e das *Churrasqueiras* agora são feitos pelo link exclusivo abaixo:\n\n🔗 ${linkCondo}\n\n✅ Selecione seu Bloco e Apartamento\n✅ Valide com código no WhatsApp ou E-mail\n\n_Administração ${condo.nome}_`;
    }

    async function salvarIdentidadeCondominio() {
      const condo = getCondoAtivo();
      const nome = document.getElementById('id-nome').value.trim();
      if (!nome) return mostrarToast('⚠️ Informe o nome do condomínio.');

      await executarAcao('salvar_identidade', {
        condominioId: condo.id,
        nome,
        responsavelNome: document.getElementById('id-responsavel').value.trim(),
        cidade: document.getElementById('id-cidade').value.trim(),
        endereco: document.getElementById('id-endereco').value.trim(),
        cnpj: document.getElementById('id-cnpj').value.trim(),
        telefoneContato: document.getElementById('id-telefone').value.trim(),
        emailContato: document.getElementById('id-email').value.trim(),
        avisoMorador: document.getElementById('id-aviso').value.trim(),
        logoUrl: document.getElementById('id-logo-url').value.trim(),
        corPrimaria: document.getElementById('id-cor').value,
        atualizadoPor: state.user.nome
      });
      mostrarToast('🎨 Identidade atualizada!');
    }

    function copiarTextoDireto(id) {
      navigator.clipboard.writeText(document.getElementById(id).textContent);
      mostrarToast('📋 Link copiado!');
    }

    function copiarInputDireto(id) {
      const el = document.getElementById(id);
      el.select();
      navigator.clipboard.writeText(el.value);
      mostrarToast('📋 Copiado!');
    }

    // --- Equipe ---
    function renderizarEquipe() {
      const condo = getCondoAtivo();
      const usuarios = state.perfis.filter(p => p.condominio_id === condo.id);
      const roleLabels = { gestao: 'Gestão (Síndico/Admin)', portaria: 'Portaria / Coordenação' };

      document.getElementById('lista-equipe-condo').innerHTML = usuarios.map(p => `
        <div class="py-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <strong class="text-white">${p.nome}</strong>
            <span class="ml-2 px-2 py-0.5 rounded-full bg-zinc-800 text-amber-400 text-[11px] font-semibold">${roleLabels[p.perfil] || p.perfil}</span>
            <span class="block text-zinc-400 mt-0.5">E-mail: <strong class="text-zinc-200">${p.email}</strong> • Senha: <code class="text-amber-400">${p.senha}</code></span>
          </div>
          <div class="flex items-center gap-2">
            <button onclick="alternarPerfil(${p.id})" class="px-2.5 py-1 rounded-lg font-semibold ${p.ativo ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-zinc-800 text-zinc-500'}">
              ${p.ativo ? 'Ativo' : 'Bloqueado'}
            </button>
            <button onclick="excluirPerfil(${p.id})" class="px-2.5 py-1 rounded-lg border border-rose-800 text-rose-300 hover:bg-rose-600 hover:text-white font-semibold">Remover</button>
          </div>
        </div>
      `).join('') || '<p class="text-zinc-500 py-3">Nenhum usuário cadastrado para este condomínio.</p>';
    }

    async function cadastrarUsuarioEquipe() {
      const condo = getCondoAtivo();
      const nome = document.getElementById('eq-nome').value.trim();
      const perfil = document.getElementById('eq-perfil').value;
      const email = document.getElementById('eq-email').value.trim();
      const senha = document.getElementById('eq-senha').value.trim() || '1234';
      if (!nome || !email) return mostrarToast('⚠️ Informe nome e e-mail.');

      await executarAcao('criar_perfil', { condominioId: condo.id, nome, perfil, email, senha });
      ['eq-nome', 'eq-email', 'eq-senha'].forEach(id => document.getElementById(id).value = '');
      mostrarToast('👤 Acesso criado!');
    }

    async function alternarPerfil(id) { await executarAcao('alternar_perfil', { id }); }

    function excluirPerfil(id) {
      pedirConfirmacao('Remover Acesso', 'Revogar o acesso deste usuário?', async () => {
        await executarAcao('excluir_perfil', { id });
        mostrarToast('🗑️ Acesso removido.');
      });
    }

    // ==================== PORTAL DO CONDÔMINO (?condo=slug) ====================
    function mascararWhatsapp(t) { return t ? t.replace(/(\(\d{2}\)\s*\d)\d{4}(-\d{4})/, '$1****$2') : 'Não cadastrado'; }
    function mascararEmail(e) { if (!e || !e.includes('@')) return 'Não cadastrado'; const [u, d] = e.split('@'); return `${u.slice(0, 2)}****@${d}`; }

    function renderizarTelaMorador() {
      mostrarView('view-morador');
      const condo = getCondoAtivo();
      if (!condo) return;
      aplicarTemaCondominio(condo);
      renderizarLogo(document.getElementById('morador-logo-box'), condo);

      document.getElementById('morador-titulo-condo').textContent = condo.nome;
      document.getElementById('morador-subtitulo-condo').textContent =
        [condo.endereco, condo.cidade].filter(Boolean).join(' • ') || 'Portal Oficial de Reservas';
      document.getElementById('morador-contato-header').textContent =
        [condo.telefone_contato, condo.email_contato].filter(Boolean).join(' • ') || '';
      document.getElementById('morador-cnpj-header').textContent = condo.cnpj ? `CNPJ: ${condo.cnpj}` : '';

      const banner = document.getElementById('banner-aviso-condo');
      if (condo.aviso_morador && condo.aviso_morador.trim()) {
        banner.classList.remove('hidden');
        document.getElementById('texto-aviso-condo').textContent = condo.aviso_morador;
      } else {
        banner.classList.add('hidden');
      }

      const blocos = [...new Set(state.unidades.map(u => u.bloco))];
      const selBloco = document.getElementById('sel-bloco');
      const atualBloco = selBloco.value;
      selBloco.innerHTML = blocos.map(b => `<option value="${b}" ${b === atualBloco ? 'selected' : ''}>${b}</option>`).join('');
      atualizarSelectApartamentos();

      if (state.unidadeLogadaId) renderizarAreaLogadaMorador();
    }

    function atualizarSelectApartamentos() {
      const bloco = document.getElementById('sel-bloco').value;
      const filtradas = state.unidades.filter(u => u.bloco === bloco);
      const selAp = document.getElementById('sel-ap');
      const atualAp = Number(selAp.value);
      selAp.innerHTML = filtradas.map(u => `<option value="${u.id}" ${u.id === atualAp ? 'selected' : ''}>Ap ${u.ap}</option>`).join('');
      mostrarProprietarioPreview();
    }

    function mostrarProprietarioPreview() {
      const id = Number(document.getElementById('sel-ap').value);
      const u = state.unidades.find(x => x.id === id);
      document.getElementById('preview-proprietario').textContent = u ? u.proprietario : '—';
      document.getElementById('preview-whatsapp').textContent = u ? `📱 ${mascararWhatsapp(u.whatsapp)}` : '📱 —';
      document.getElementById('preview-email').textContent = u ? `✉️ ${mascararEmail(u.email)}` : '✉️ —';
      document.getElementById('box-codigo-validacao').classList.add('hidden');
      state.tokenGerado = null;
    }

    function selecionarCanalValidacao(canal) {
      state.canalValidacao = canal;
      const zap = canal === 'whatsapp';
      document.getElementById('btn-canal-whatsapp').className = zap
        ? 'py-2.5 px-3 rounded-xl border-2 border-brand bg-brand-soft text-brand text-xs font-bold transition'
        : 'py-2.5 px-3 rounded-xl border border-zinc-800 bg-[#18181c] text-zinc-400 text-xs font-semibold transition';
      document.getElementById('btn-canal-email').className = !zap
        ? 'py-2.5 px-3 rounded-xl border-2 border-brand bg-brand-soft text-brand text-xs font-bold transition'
        : 'py-2.5 px-3 rounded-xl border border-zinc-800 bg-[#18181c] text-zinc-400 text-xs font-semibold transition';
    }

    function enviarCodigoValidacao() {
      const id = Number(document.getElementById('sel-ap').value);
      const u = state.unidades.find(x => x.id === id);
      if (!u) return mostrarToast('⚠️ Selecione uma unidade.');

      const codigo = String(Math.floor(100000 + Math.random() * 900000));
      state.tokenGerado = codigo;
      state.unidadePendenteValidacaoId = u.id;
      const canalNome = state.canalValidacao === 'whatsapp' ? 'WhatsApp' : 'E-mail';
      const destino = state.canalValidacao === 'whatsapp' ? mascararWhatsapp(u.whatsapp) : mascararEmail(u.email);

      document.getElementById('box-codigo-validacao').classList.remove('hidden');
      document.getElementById('aviso-envio-token').innerHTML =
        `Código enviado via <strong>${canalNome}</strong> (${destino}).<br><span class="text-[11px] text-zinc-400">Código gerado: <strong class="text-white">${codigo}</strong></span>`;
      document.getElementById('input-token-acesso').value = codigo;
    }

    function validarCodigoEEntrar() {
      const id = Number(document.getElementById('sel-ap').value);
      const digitado = document.getElementById('input-token-acesso').value.trim();
      if (!state.tokenGerado || state.unidadePendenteValidacaoId !== id || digitado !== state.tokenGerado) {
        return mostrarToast('❌ Código inválido.');
      }
      state.unidadeLogadaId = id;
      state.tokenGerado = null;
      document.getElementById('card-login-morador').classList.add('hidden');
      document.getElementById('area-logada-morador').classList.remove('hidden');
      renderizarAreaLogadaMorador();
    }

    function sairMorador() {
      state.unidadeLogadaId = null;
      state.dataSelecionada = null;
      document.getElementById('card-login-morador').classList.remove('hidden');
      document.getElementById('area-logada-morador').classList.add('hidden');
    }

    function renderizarAreaLogadaMorador() {
      const condo = getCondoAtivo();
      const u = state.unidades.find(x => x.id === state.unidadeLogadaId);
      if (!u || !condo) return sairMorador();

      const espacos = getEspacosCondo(condo);
      if (!state.espacoSelecionadoId || !espacos.some(e => e.id === state.espacoSelecionadoId)) {
        state.espacoSelecionadoId = espacos[0]?.id;
      }

      document.getElementById('badge-unidade').textContent = `${u.bloco.replace('Bloco ', 'B')}-${u.ap}`;
      document.getElementById('lbl-morador-nome').textContent = u.proprietario;
      document.getElementById('lbl-morador-unidade').textContent = `${u.bloco} • Apartamento ${u.ap}`;

      document.getElementById('lista-espacos-cards').innerHTML = espacos.map(e => {
        const ativo = e.id === state.espacoSelecionadoId;
        const taxa = Number(e.taxa || 0);
        return `
          <div onclick="selecionarEspaco('${e.id}')"
            class="cursor-pointer rounded-2xl border overflow-hidden bg-[#121215] transition ${ativo ? 'border-brand ring-2 ring-amber-500/20' : 'border-zinc-800 hover:border-zinc-700'}">
            <div class="h-28 bg-zinc-900 relative overflow-hidden">
              <img src="${e.foto_url || 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80'}"
                alt="${e.nome}" class="w-full h-full object-cover" />
              <span class="absolute top-2 right-2 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-zinc-950/90 text-amber-400 border border-zinc-800">
                ${taxa > 0 ? `R$ ${taxa.toFixed(2)}` : 'Gratuito'}
              </span>
            </div>
            <div class="p-3.5 space-y-1">
              <div class="flex items-center justify-between">
                <h4 class="font-bold text-sm text-white">${e.nome}</h4>
                <span class="text-[11px] font-semibold text-zinc-400">Até ${e.capacidade} pess.</span>
              </div>
              <p class="text-[11px] text-zinc-400 line-clamp-2">${e.descricao || ''}</p>
            </div>
          </div>`;
      }).join('');

      renderizarCalendario();
      renderizarMinhasReservas();
    }

    function selecionarEspaco(id) {
      state.espacoSelecionadoId = id;
      state.dataSelecionada = null;
      document.getElementById('detalhe-selecao').classList.add('hidden');
      renderizarAreaLogadaMorador();
    }

    function navegarMes(delta) {
      state.mesCalendario += delta;
      if (state.mesCalendario > 11) { state.mesCalendario = 0; state.anoCalendario++; }
      if (state.mesCalendario < 0) { state.mesCalendario = 11; state.anoCalendario--; }
      state.dataSelecionada = null;
      document.getElementById('detalhe-selecao').classList.add('hidden');
      renderizarCalendario();
    }

    function renderizarCalendario() {
      const ano = state.anoCalendario;
      const mes = state.mesCalendario;
      document.getElementById('titulo-mes-calendario').textContent =
        new Date(ano, mes, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

      const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
      const totalDias = new Date(ano, mes + 1, 0).getDate();
      const hojeIso = new Date().toISOString().slice(0, 10);

      let html = '';
      for (let i = 0; i < primeiroDiaSemana; i++) html += `<div></div>`;

      for (let dia = 1; dia <= totalDias; dia++) {
        const iso = `${ano}-${String(mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
        const ocupado = state.reservas.some(r => r.espaco_id === state.espacoSelecionadoId && r.data_evento === iso && r.status === 'confirmada');
        const bloqueio = state.bloqueios.find(b => b.espaco_id === state.espacoSelecionadoId && b.data_evento === iso);
        const passado = iso < hojeIso;
        const sel = state.dataSelecionada === iso;

        if (passado) {
          html += `<div class="h-11 rounded-lg bg-zinc-900/60 text-zinc-600 flex items-center justify-center text-xs">${dia}</div>`;
        } else if (bloqueio) {
          html += `<div title="${bloqueio.motivo}" class="h-11 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold flex flex-col items-center justify-center text-xs"><span>${dia}</span><span class="text-[9px]">Bloq.</span></div>`;
        } else if (ocupado) {
          html += `<div class="h-11 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 font-semibold flex flex-col items-center justify-center text-xs"><span>${dia}</span><span class="text-[9px]">Ocupado</span></div>`;
        } else {
          html += `<button onclick="selecionarDia('${iso}')" class="h-11 rounded-lg font-bold flex flex-col items-center justify-center text-xs transition border ${sel ? 'bg-brand text-zinc-950 border-brand' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'}"><span>${dia}</span><span class="text-[9px]">Livre</span></button>`;
        }
      }
      document.getElementById('grid-calendario').innerHTML = html;
    }

    function selecionarDia(iso) {
      state.dataSelecionada = iso;
      renderizarCalendario();
      const condo = getCondoAtivo();
      const u = state.unidades.find(x => x.id === state.unidadeLogadaId);
      const esp = getEspacosCondo(condo).find(e => e.id === state.espacoSelecionadoId);
      const taxa = Number(esp.taxa || 0);
      const prazo = Number(esp.prazo || 7);

      document.getElementById('detalhe-selecao').classList.remove('hidden');
      document.getElementById('res-espaco').textContent = esp.nome;
      document.getElementById('res-capacidade').textContent = `Até ${esp.capacidade} pessoas`;
      document.getElementById('res-data').textContent = formatarDataBR(iso);
      document.getElementById('res-unidade').textContent = `${u.bloco} - Ap ${u.ap}`;
      document.getElementById('res-valor').textContent = taxa > 0 ? `R$ ${taxa.toFixed(2)}` : 'Gratuito';
      document.getElementById('res-prazo-cancelamento').textContent = `${prazo} dias`;
      document.getElementById('chk-termo').checked = false;
    }

    async function confirmarReserva() {
      const condo = getCondoAtivo();
      const u = state.unidades.find(x => x.id === state.unidadeLogadaId);
      if (!u.adimplente) return mostrarToast('❌ Unidade com pendência financeira. Procure a administração.');
      if (!document.getElementById('chk-termo').checked) return mostrarToast('⚠️ Aceite o termo antes de confirmar.');

      const esp = getEspacosCondo(condo).find(e => e.id === state.espacoSelecionadoId);
      const taxa = Number(esp.taxa || 0);

      const ok = await executarAcao('criar_reserva', {
        condominioId: condo.id,
        espacoId: esp.id,
        unidadeId: u.id,
        dataEvento: state.dataSelecionada,
        valor: taxa,
        lancadoBoleto: taxa === 0,
        observacaoFinanceira: taxa > 0 ? `Taxa ${esp.nome}` : 'Isento'
      });

      if (ok) {
        state.dataSelecionada = null;
        document.getElementById('detalhe-selecao').classList.add('hidden');
        mostrarToast('✅ Reserva confirmada!');
      }
    }

    function renderizarMinhasReservas() {
      const condo = getCondoAtivo();
      const espacos = getEspacosCondo(condo);
      const minhas = state.reservas.filter(r => r.unidade_id === state.unidadeLogadaId && r.status === 'confirmada');
      const box = document.getElementById('lista-minhas-reservas');
      if (!minhas.length) { box.innerHTML = `<p class="text-xs text-zinc-500">Nenhuma reserva ativa.</p>`; return; }

      box.innerHTML = minhas.map(r => {
        const esp = espacos.find(e => e.id === r.espaco_id) || { nome: r.espaco_id, prazo: 7 };
        const dias = diasAteData(r.data_evento);
        const noPrazo = dias >= Number(esp.prazo || 7);
        let convidados = [];
        try { convidados = JSON.parse(r.convidados_json || '[]'); } catch {}

        return `
          <div class="p-3 rounded-xl border border-zinc-800 bg-[#18181c] text-xs space-y-2.5">
            <div class="flex justify-between font-bold text-white">
              <span>${esp.nome}</span>
              <span>${formatarDataBR(r.data_evento)}</span>
            </div>
            <div class="flex justify-between text-zinc-400">
              <span>${Number(r.valor) > 0 ? `R$ ${Number(r.valor).toFixed(2)}` : 'Gratuita'}</span>
              <span class="${noPrazo ? 'text-emerald-400' : 'text-amber-400 font-semibold'}">${noPrazo ? `Grátis (${dias}d antes)` : 'Fora do prazo'}</span>
            </div>
            <div class="grid grid-cols-2 gap-1.5 pt-1">
              <button onclick="abrirModalConvidadosMorador(${r.id})"
                class="py-1.5 rounded-lg bg-[#121215] border border-zinc-700 text-amber-400 hover:bg-zinc-800 font-semibold">
                👥 Convidados (${convidados.length})
              </button>
              <button onclick="solicitarCancelamentoMorador(${r.id})"
                class="py-1.5 rounded-lg border border-rose-800 text-rose-300 hover:bg-rose-950 font-semibold">
                Cancelar
              </button>
            </div>
          </div>`;
      }).join('');
    }

    function abrirModalConvidadosMorador(reservaId) {
      const r = state.reservas.find(x => x.id === reservaId);
      if (!r) return;
      let lista = [];
      try { lista = JSON.parse(r.convidados_json || '[]'); } catch {}

      const renderLista = () => {
        const container = document.getElementById('modal-lista-convidados');
        if (!container) return;
        container.innerHTML = lista.length
          ? lista.map((c, i) => `
              <div class="flex items-center justify-between py-1.5 border-b border-zinc-800">
                <span><strong class="text-white">${c.nome}</strong> ${c.doc ? `<span class="text-zinc-400">(${c.doc})</span>` : ''}</span>
                <button onclick="removerConvidadoTemp(${i})" class="text-rose-400 font-bold px-1.5">✕</button>
              </div>`).join('')
          : '<p class="text-zinc-500 py-2">Nenhum convidado adicionado ainda.</p>';
      };

      window.removerConvidadoTemp = (idx) => { lista.splice(idx, 1); renderLista(); };
      window.adicionarConvidadoTemp = () => {
        const nome = document.getElementById('conv-nome').value.trim();
        const doc = document.getElementById('conv-doc').value.trim();
        if (!nome) return;
        lista.push({ nome, doc });
        document.getElementById('conv-nome').value = '';
        document.getElementById('conv-doc').value = '';
        renderLista();
      };

      abrirModal({
        titulo: `👥 Lista de Convidados — ${formatarDataBR(r.data_evento)}`,
        html: `
          <p class="text-zinc-400">Cadastre os convidados para liberação rápida na portaria:</p>
          <div class="flex gap-1.5">
            <input type="text" id="conv-nome" placeholder="Nome completo" class="flex-1 rounded-xl border border-zinc-800 bg-[#18181c] px-2.5 py-1.5 text-xs text-white" />
            <input type="text" id="conv-doc" placeholder="RG/CPF (opc.)" class="w-28 rounded-xl border border-zinc-800 bg-[#18181c] px-2.5 py-1.5 text-xs text-white" />
            <button onclick="adicionarConvidadoTemp()" class="px-3 py-1.5 rounded-xl bg-amber-500 text-zinc-950 font-bold">+</button>
          </div>
          <div id="modal-lista-convidados" class="max-h-48 overflow-y-auto pt-1"></div>
        `,
        botoes: [
          { label: 'Fechar' },
          {
            label: 'Salvar Lista na Portaria',
            primary: true,
            onClick: async () => {
              await executarAcao('salvar_convidados', { id: reservaId, convidados: lista });
              mostrarToast('👥 Lista de convidados atualizada!');
            }
          }
        ]
      });
      renderLista();
    }

    function solicitarCancelamentoMorador(id) {
      const condo = getCondoAtivo();
      const r = state.reservas.find(x => x.id === id);
      const esp = getEspacosCondo(condo).find(e => e.id === r.espaco_id) || { prazo: 7 };
      const prazo = Number(esp.prazo || 7);
      const noPrazo = diasAteData(r.data_evento) >= prazo;
      const valorAtual = Number(r.valor);

      const msg = (!noPrazo && valorAtual > 0)
        ? `Este cancelamento está fora do prazo gratuito de <strong>${prazo} dias</strong>. A taxa de <strong>R$ ${valorAtual.toFixed(2)}</strong> será mantida no boleto condominial. Deseja prosseguir?`
        : `Deseja confirmar o cancelamento gratuito desta reserva para o dia <strong>${formatarDataBR(r.data_evento)}</strong>?`;

      pedirConfirmacao('Cancelar Reserva', msg, async () => {
        const novoStatus = (!noPrazo && valorAtual > 0) ? 'cancelada_com_multa' : 'cancelada';
        const novoValor = (!noPrazo && valorAtual > 0) ? valorAtual : 0;
        const obs = (!noPrazo && valorAtual > 0) ? 'Multa Cancelamento Fora do Prazo' : 'Cancelada no prazo';

        await executarAcao('cancelar_reserva', {
          id, status: novoStatus, valor: novoValor, lancadoBoleto: novoValor === 0, observacaoFinanceira: obs
        });
        mostrarToast(novoValor > 0 ? '⚠️ Cancelada fora do prazo (taxa mantida).' : '✅ Reserva cancelada.');
      });
    }

    inicializar();
  </script>
</body>
</html>