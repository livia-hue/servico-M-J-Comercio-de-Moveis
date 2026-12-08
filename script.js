/* =========================================================
   LOJAS ELETROLAR - script.js
   Interações, renderização de produtos, filtros,
   modais, carrinho, busca e validação de formulário.
   ========================================================= */

'use strict';

/* ================= CONFIGURAÇÕES ================= */
const CONFIG = {
  whatsapp: '553538511081',
  whatsappMsg: 'Olá! Vim pelo site da Lojas Eletrolar e gostaria de mais informações.',
};

/* ================= PRODUTOS ================= */
const PRODUTOS = [
  // MÓVEIS
  {
    id: 1,
    nome: 'Sofá Retrátil 3 Lugares Veludo',
    categoria: 'moveis',
    categoriaLabel: 'Móveis',
    preco: 1899.9,
    precoAntigo: 2499.9,
    icone: 'fa-couch',
    badge: 'Oferta',
    descricao:
      'Sofá retrátil e reclinável em veludo premium, 3 lugares, estrutura em madeira maciça, espuma de alta densidade e pés em madeira. Conforto e sofisticação para sua sala.',
  },
  {
    id: 2,
    nome: 'Guarda-Roupa 6 Portas Casal',
    categoria: 'moveis',
    categoriaLabel: 'Móveis',
    preco: 1249.0,
    precoAntigo: 1599.0,
    icone: 'fa-door-closed',
    badge: 'Oferta',
    descricao:
      'Guarda-roupa casal com 6 portas, 4 gavetas e espelho. MDP de alta resistência, cor branco/off-white, puxadores em alumínio. Ideal para quartos grandes.',
  },
  {
    id: 3,
    nome: 'Mesa de Jantar 6 Cadeiras',
    categoria: 'moveis',
    categoriaLabel: 'Móveis',
    preco: 1499.9,
    precoAntigo: 1899.9,
    icone: 'fa-chair',
    badge: 'Novo',
    descricao:
      'Conjunto de mesa de jantar com 6 cadeiras estofadas, tampo em vidro temperado e estrutura em aço. Design moderno e sofisticado.',
  },
  {
    id: 4,
    nome: 'Rack para TV até 65"',
    categoria: 'moveis',
    categoriaLabel: 'Móveis',
    preco: 649.9,
    precoAntigo: 849.9,
    icone: 'fa-tv',
    badge: 'Promoção',
    descricao:
      'Rack para TV até 65 polegadas, com 2 portas e 2 gavetas, MDP resistente, acabamento amadeirado. Organização e elegância para sua sala.',
  },

  // ELETRODOMÉSTICOS
  {
    id: 5,
    nome: 'Geladeira Frost Free 375L',
    categoria: 'eletrodomesticos',
    categoriaLabel: 'Eletrodomésticos',
    preco: 2799.0,
    precoAntigo: 3299.0,
    icone: 'fa-snowflake',
    badge: 'Oferta',
    descricao:
      'Geladeira Frost Free 375 litros, 2 portas, classe A de eficiência energética, dispenser de água, prateleiras ajustáveis e controle de temperatura digital.',
  },
  {
    id: 6,
    nome: 'Fogão 5 Bocas Inox',
    categoria: 'eletrodomesticos',
    categoriaLabel: 'Eletrodomésticos',
    preco: 1299.9,
    precoAntigo: 1599.9,
    icone: 'fa-fire-burner',
    badge: 'Oferta',
    descricao:
      'Fogão 5 bocas em aço inox, acendimento automático, forno com iluminação e grade removível, timer digital e trava de segurança.',
  },
  {
    id: 7,
    nome: 'Micro-ondas 32L Espelhado',
    categoria: 'eletrodomesticos',
    categoriaLabel: 'Eletrodomésticos',
    preco: 589.9,
    precoAntigo: 749.9,
    icone: 'fa-microchip',
    badge: 'Promoção',
    descricao:
      'Micro-ondas 32 litros, painel espelhado, 10 níveis de potência, função descongelar, timer e trava infantil. Design moderno e compacto.',
  },
  {
    id: 8,
    nome: 'Máquina de Lavar 12kg',
    categoria: 'eletrodomesticos',
    categoriaLabel: 'Eletrodomésticos',
    preco: 1899.0,
    precoAntigo: 2299.0,
    icone: 'fa-soap',
    badge: 'Novo',
    descricao:
      'Lavadora automática 12kg, 15 programas de lavagem, cesto inox, função turbo e economia de água. Ideal para famílias grandes.',
  },

  // ELETRÔNICOS
  {
    id: 9,
    nome: 'Smart TV 55" 4K UHD',
    categoria: 'eletronicos',
    categoriaLabel: 'Eletrônicos',
    preco: 2299.9,
    precoAntigo: 2799.9,
    icone: 'fa-tv',
    badge: 'Oferta',
    descricao:
      'Smart TV 55 polegadas 4K UHD, com Wi-Fi, Bluetooth, 3 HDMI, 2 USB, sistema Android TV, controle por voz e HDR10+. Imagem imersiva e som cristalino.',
  },
  {
    id: 10,
    nome: 'Soundbar 2.1 Bluetooth 200W',
    categoria: 'eletronicos',
    categoriaLabel: 'Eletrônicos',
    preco: 749.9,
    precoAntigo: 999.9,
    icone: 'fa-volume-high',
    badge: 'Promoção',
    descricao:
      'Soundbar 2.1 canais, 200W RMS, subwoofer sem fio, Bluetooth, HDMI ARC, controle remoto e modo cinema. Transforme sua experiência sonora.',
  },
  {
    id: 11,
    nome: 'Notebook 15,6" 8GB 512GB SSD',
    categoria: 'eletronicos',
    categoriaLabel: 'Eletrônicos',
    preco: 2899.0,
    precoAntigo: 3499.0,
    icone: 'fa-laptop',
    badge: 'Novo',
    descricao:
      'Notebook 15,6", processador Intel Core i5, 8GB RAM, SSD 512GB, tela Full HD, teclado retroiluminado, Wi-Fi 6 e Windows 11. Ideal para trabalho e estudo.',
  },
  {
    id: 12,
    nome: 'Cafeteira Expresso Automática',
    categoria: 'eletrodomesticos',
    categoriaLabel: 'Eletrodomésticos',
    preco: 899.9,
    precoAntigo: 1199.9,
    icone: 'fa-mug-hot',
    badge: 'Oferta',
    descricao:
      'Cafeteira expresso automática, 15 bar de pressão, reservatório de 1,5L, vaporizador de leite, função limpeza automática. Café profissional em casa.',
  },
];

/* ================= ESTADO ================= */
const state = {
  filtroAtivo: 'todos',
  termoBusca: '',
  carrinho: 0,
};

/* ================= UTILITÁRIOS ================= */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const formatBRL = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const showToast = (msg, tipo = '') => {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.className = `toast show ${tipo}`;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    toast.className = 'toast';
  }, 3200);
};

/* ================= RENDERIZAÇÃO DE PRODUTOS ================= */
const renderProdutos = () => {
  const grid = $('#produtosGrid');
  if (!grid) return;

  const filtrados = PRODUTOS.filter((p) => {
    const okCategoria =
      state.filtroAtivo === 'todos' || p.categoria === state.filtroAtivo;
    const okBusca =
      !state.termoBusca ||
      p.nome.toLowerCase().includes(state.termoBusca) ||
      p.descricao.toLowerCase().includes(state.termoBusca) ||
      p.categoriaLabel.toLowerCase().includes(state.termoBusca);
    return okCategoria && okBusca;
  });

  if (!filtrados.length) {
    grid.innerHTML = `
      <div class="produtos-vazio">
        <i class="fa-solid fa-magnifying-glass"></i>
        <p>Nenhum produto encontrado para <strong>"${state.termoBusca}"</strong>.</p>
        <button class="btn btn-primary" id="limparBusca">Limpar busca</button>
      </div>`;
    const btn = $('#limparBusca');
    if (btn) {
      btn.addEventListener('click', () => {
        state.termoBusca = '';
        state.filtroAtivo = 'todos';
        $('#searchInput').value = '';
        $$('.filtro-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'todos'));
        renderProdutos();
      });
    }
    return;
  }

  grid.innerHTML = filtrados
    .map(
      (p) => `
      <article class="produto-card" data-id="${p.id}">
        ${p.badge ? `<span class="produto-badge">${p.badge}</span>` : ''}
        <div class="produto-img">
          <i class="fa-solid ${p.icone}"></i>
        </div>
        <div class="produto-info">
          <span class="produto-categoria">${p.categoriaLabel}</span>
          <h3 class="produto-nome">${p.nome}</h3>
          <p class="produto-preco">${formatBRL(p.preco)}</p>
          <p class="produto-preco-antigo">${p.precoAntigo ? formatBRL(p.precoAntigo) : ''}</p>
          <div class="produto-actions">
            <button class="produto-btn produto-btn-info" data-action="info" data-id="${p.id}">
              <i class="fa-solid fa-circle-info"></i> <span>Detalhes</span>
            </button>
            <button class="produto-btn produto-btn-buy" data-action="comprar" data-id="${p.id}">
              <i class="fa-brands fa-whatsapp"></i> <span>Comprar</span>
            </button>
          </div>
        </div>
      </article>`
    )
    .join('');
};

/* ================= FILTROS ================= */
const initFiltros = () => {
  $$('.filtro-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filtroAtivo = btn.dataset.filter;
      $$('.filtro-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProdutos();
    });
  });
};

/* ================= MODAL PRODUTO ================= */
const abrirModalProduto = (id) => {
  const p = PRODUTOS.find((x) => x.id === Number(id));
  if (!p) return;

  $('#modalTitulo').textContent = p.nome;
  $('#modalPreco').textContent = formatBRL(p.preco);
  $('#modalDesc').textContent = p.descricao;
  $('#modalImg').innerHTML = `<i class="fa-solid ${p.icone}"></i>`;
  $('#modalImg').style.fontSize = '130px';

  const btnComprar = $('.modal-actions .btn');
  btnComprar.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(
    `Olá! Tenho interesse no produto: ${p.nome} (${formatBRL(p.preco)}).`
  )}`;

  $('#modalProduto').classList.add('open');
  document.body.style.overflow = 'hidden';
};

const fecharModais = () => {
  $$('.modal').forEach((m) => m.classList.remove('open'));
  document.body.style.overflow = '';
};

/* ================= CARRINHO ================= */
const atualizarCarrinho = () => {
  const el = $('#cartCount');
  if (el) {
    el.textContent = state.carrinho;
    el.style.transform = 'scale(1.3)';
    setTimeout(() => (el.style.transform = 'scale(1)'), 220);
  }
};

const adicionarAoCarrinho = () => {
  state.carrinho++;
  atualizarCarrinho();
  showToast('Produto adicionado ao carrinho!', 'success');
};

/* ================= BUSCA ================= */
const initBusca = () => {
  const bar = $('#searchBar');
  const input = $('#searchInput');
  const btnOpen = $('#searchBtn');
  const btnClose = $('#searchClose');

  btnOpen?.addEventListener('click', () => {
    bar.classList.toggle('open');
    if (bar.classList.contains('open')) input.focus();
  });

  btnClose?.addEventListener('click', () => {
    bar.classList.remove('open');
    input.value = '';
    state.termoBusca = '';
    renderProdutos();
  });

  input?.addEventListener('input', (e) => {
    state.termoBusca = e.target.value.trim().toLowerCase();
    renderProdutos();
    if (state.termoBusca) {
      const topo = $('#produtos').offsetTop - 100;
      if (window.scrollY < topo - 200) {
        window.scrollTo({ top: topo, behavior: 'smooth' });
      }
    }
  });
};

/* ================= MENU MOBILE ================= */
const initMenu = () => {
  const toggle = $('#menuToggle');
  const nav = $('#nav');

  toggle?.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.innerHTML = nav.classList.contains('open')
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  $$('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      $$('.nav-link').forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
};

/* ================= VOLTAR AO TOPO ================= */
const initBackTop = () => {
  const btn = $('#backTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

/* ================= HEADER SCROLL ================= */
const initHeaderScroll = () => {
  const header = $('#header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) header.style.boxShadow = '0 6px 24px rgba(0,0,0,0.1)';
    else header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
  });
};

/* ================= MÁSCARA DE TELEFONE ================= */
const mascaraTelefone = (input) => {
  input.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 10) {
      v = v.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
    } else if (v.length > 6) {
      v = v.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
    } else if (v.length > 2) {
      v = v.replace(/^(\d{2})(\d{0,5}).*/, '($1) $2');
    } else if (v.length > 0) {
      v = v.replace(/^(\d*)/, '($1');
    }
    e.target.value = v;
  });
};

/* ================= VALIDAÇÃO DO FORMULÁRIO ================= */
const initFormulario = () => {
  const form = $('#contatoForm');
  if (!form) return;

  mascaraTelefone($('#telefone'));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = $('#formFeedback');

    const nome = $('#nome').value.trim();
    const email = $('#email').value.trim();
    const telefone = $('#telefone').value.trim();
    const mensagem = $('#mensagem').value.trim();

    $$('.form-group input, .form-group textarea').forEach((el) => el.classList.remove('error'));

    let erro = '';
    if (nome.length < 3) {
      $('#nome').classList.add('error');
      erro = 'Informe seu nome completo.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $('#email').classList.add('error');
      erro = 'Informe um e-mail válido.';
    } else if (telefone.replace(/\D/g, '').length < 10) {
      $('#telefone').classList.add('error');
      erro = 'Informe um telefone válido com DDD.';
    } else if (mensagem.length < 5) {
      $('#mensagem').classList.add('error');
      erro = 'Escreva uma mensagem com pelo menos 5 caracteres.';
    }

    if (erro) {
      feedback.textContent = erro;
      feedback.className = 'form-feedback error';
      return;
    }

    // Simula envio + redireciona para WhatsApp
    feedback.textContent = 'Mensagem enviada! Redirecionando para o WhatsApp...';
    feedback.className = 'form-feedback success';

    const texto = `*Contato via site - Lojas Eletrolar*%0A%0A*Nome:* ${nome}%0A*E-mail:* ${email}%0A*Telefone:* ${telefone}%0A*Mensagem:* ${mensagem}`;
    setTimeout(() => {
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${texto}`, '_blank');
      form.reset();
      feedback.textContent = '';
      feedback.className = 'form-feedback';
    }, 900);
  });
};

/* ================= MODAL POLÍTICA ================= */
const initPolitica = () => {
  const abrir = $('#linkPrivacidade');
  const modal = $('#modalPolitica');
  const fechar = $('#politicaClose');

  abrir?.addEventListener('click', (e) => {
    e.preventDefault();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  fechar?.addEventListener('click', fecharModais);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) fecharModais();
  });

  // Data dinâmica
  const dataEl = $('#politicaData');
  if (dataEl) {
    dataEl.textContent = new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }
};

/* ================= DELEGAÇÃO DE EVENTOS ================= */
const initDelegacao = () => {
  const grid = $('#produtosGrid');
  if (!grid) return;

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;

    if (action === 'info') {
      abrirModalProduto(id);
    } else if (action === 'comprar') {
      const p = PRODUTOS.find((x) => x.id === Number(id));
      if (!p) return;
      const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(
        `Olá! Quero comprar: ${p.nome} (${formatBRL(p.preco)}).`
      )}`;
      window.open(url, '_blank');
      adicionarAoCarrinho();
    }
  });

  // Modal produto: fechar
  $('#modalClose')?.addEventListener('click', fecharModais);
  $('#modalProduto')?.addEventListener('click', (e) => {
    if (e.target.id === 'modalProduto') fecharModais();
  });

  // ESC fecha qualquer modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fecharModais();
  });
};

/* ================= ANO NO FOOTER ================= */
const initAno = () => {
  const el = $('#ano');
  if (el) el.textContent = new Date().getFullYear();
};

/* ================= SCROLL SPY (menu ativo) ================= */
const initScrollSpy = () => {
  const sections = $$('section[id]');
  const links = $$('.nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.remove('active'));
          const link = links.find((l) => l.getAttribute('href') === `#${entry.target.id}`);
          if (link) link.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((s) => observer.observe(s));
};

/* ================= CARRINHO BTN ================= */
const initCarrinhoBtn = () => {
  $('#cartBtn')?.addEventListener('click', () => {
    if (state.carrinho === 0) {
      showToast('Seu carrinho está vazio. Adicione produtos!');
    } else {
      showToast(`Você tem ${state.carrinho} item(ns) no carrinho.`);
    }
  });
};

/* ================= INIT ================= */
document.addEventListener('DOMContentLoaded', () => {
  renderProdutos();
  initFiltros();
  initBusca();
  initMenu();
  initBackTop();
  initHeaderScroll();
  initFormulario();
  initPolitica();
  initDelegacao();
  initAno();
  initScrollSpy();
  initCarrinhoBtn();

  console.log(
    '%c🛋️ Lojas Eletrolar',
    'font-size:16px;font-weight:bold;color:#e63946;'
  );
  console.log(
    '%cSite carregado com sucesso. Bons negócios!',
    'color:#1d3557;font-size:12px;'
  );
});
