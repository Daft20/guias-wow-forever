import { GUIDES, CLASS_COLORS } from './data/guides.js';
import { MAGE_TREES, ORDER_MAGO_AOE, ORDER_MAGO_MISIONES } from './data/talents-mago.js';
import { GUERRERO, ORDEN_GUERRERO_PROT } from './data/talents-guerrero.js';
import { SACERDOTE, ORDEN_PRINCIPAL as ORDEN_SACERDOTE } from './data/talents-sacerdote.js';
import { DRUIDA, ORDEN_PRINCIPAL as ORDEN_DRUIDA } from './data/talents-druida.js';
import { renderTalentCalculator } from './talent-calc.js';
import { enrichSpells } from './data/spell-icons.js';

const TREE_REGISTRY = {
  Mago: { tree: MAGE_TREES, presets: { 'mago-aoe': ORDER_MAGO_AOE, 'mago-misiones': ORDER_MAGO_MISIONES }, defaultPreset: 'mago-aoe' },
  Guerrero: { tree: GUERRERO, presets: { 'guerrero-prot': ORDEN_GUERRERO_PROT }, defaultPreset: 'guerrero-prot' },
  Sacerdote: { tree: SACERDOTE, presets: { 'sacerdote-sombras': ORDEN_SACERDOTE }, defaultPreset: 'sacerdote-sombras' },
  Druida: { tree: DRUIDA, presets: { 'druida-feral': ORDEN_DRUIDA }, defaultPreset: 'druida-feral' }
};

const CLASS_BG = {
  Mago: 'assets/arte/bg-mago.jpg',
  Guerrero: 'assets/arte/bg-guerrero.jpg',
  Cazador: 'assets/arte/bg-cazador.jpg',
  Paladín: 'assets/arte/bg-paladin.jpg',
  Brujo: 'assets/arte/bg-brujo.jpg',
  Chamán: 'assets/arte/bg-chaman.jpg',
  Druida: 'assets/arte/bg-druida.jpg',
  Sacerdote: 'assets/arte/bg-sacerdote.jpg',
  Pícaro: 'assets/arte/bg-picaro.jpg'
};

const state = {
  faction: 'all',
  clase: 'all',
  search: '',
  activeTab: 'completa',
  activeGuide: null,
  tocObserver: null
};

const el = {
  readProgress: document.getElementById('readProgress'),
  catalogView: document.getElementById('catalogView'),
  calcView: document.getElementById('calcView'),
  detailView: document.getElementById('detailView'),
  featuredSection: document.getElementById('featuredSection'),
  videoGrid: document.getElementById('videoGrid'),
  archiveGrid: document.getElementById('archiveGrid'),
  classFilters: document.getElementById('classFilters'),
  factionFilters: document.getElementById('factionFilters'),
  searchInput: document.getElementById('searchInput'),
  openAoeBtn: document.getElementById('openAoeBtn'),
  openCalcBtn: document.getElementById('openCalcBtn'),
  closeCalcBtn: document.getElementById('closeCalcBtn'),
  calcClassSwitch: document.getElementById('calcClassSwitch'),
  standaloneCalcBody: document.getElementById('standaloneCalcBody'),
  backBtn: document.getElementById('backBtn'),
  detailHero: document.getElementById('detailHero'),
  sidebarToc: document.getElementById('sidebarToc'),
  detailVideoWrap: document.getElementById('detailVideoWrap'),
  detailIframe: document.getElementById('detailIframe'),
  detailTabs: document.getElementById('detailTabs'),
  detailBody: document.getElementById('detailBody'),
  detailReportBtn: document.getElementById('detailReportBtn'),
  detailSupportBtn: document.getElementById('detailSupportBtn'),
  lightbox: document.getElementById('lightbox'),
  modalImg: document.getElementById('modalImg'),
  closeModal: document.getElementById('closeModal'),
  openReportBtn: document.getElementById('openReportBtn'),
  footerReportBtn: document.getElementById('footerReportBtn'),
  reportModal: document.getElementById('reportModal'),
  closeReportBtn: document.getElementById('closeReportBtn'),
  reportForm: document.getElementById('reportForm'),
  reportGuideInput: document.getElementById('reportGuideInput'),
  reportSubmitBtn: document.getElementById('reportSubmitBtn'),
  reportStatus: document.getElementById('reportStatus'),
  brandBtn: document.getElementById('brandBtn'),
  openSupportBtn: document.getElementById('openSupportBtn'),
  bannerSupportBtn: document.getElementById('bannerSupportBtn'),
  footerSupportBtn: document.getElementById('footerSupportBtn'),
  supportModal: document.getElementById('supportModal'),
  closeSupportBtn: document.getElementById('closeSupportBtn'),
  copyBinanceBtn: document.getElementById('copyBinanceBtn')
};

function init() {
  renderClassFilters();
  bindEvents();
  renderCatalog();

  if (location.hash === '#calculadora') {
    openStandaloneCalc('Mago');
  } else if (location.hash.startsWith('#guia=')) {
    const found = GUIDES.find(g => g.id === location.hash.replace('#guia=', ''));
    if (found) openGuide(found);
  }
}

function renderClassFilters() {
  const classes = ['all', ...Object.keys(CLASS_COLORS)];
  el.classFilters.innerHTML = classes.map(c => {
    if (c === 'all') {
      return `<button class="chip ${state.clase === 'all' ? 'active' : ''}" data-class="all" type="button">Todas las clases</button>`;
    }
    const dot = `<span class="cls-dot" style="background:${CLASS_COLORS[c]}"></span>`;
    return `<button class="chip ${state.clase === c ? 'active' : ''}" data-class="${c}" type="button">${dot}${c}</button>`;
  }).join('');
}

function bindEvents() {
  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    el.readProgress.style.width = `${pct}%`;
  }, { passive: true });

  el.factionFilters.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.faction = btn.dataset.faction;
    el.factionFilters.querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
    renderCatalog();
  });

  el.classFilters.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.clase = btn.dataset.class;
    renderClassFilters();
    renderCatalog();
  });

  el.searchInput.addEventListener('input', e => {
    state.search = e.target.value.trim().toLowerCase();
    renderCatalog();
  });

  el.brandBtn.addEventListener('click', closeToHome);
  el.openAoeBtn.addEventListener('click', () => {
    const aoe = GUIDES.find(g => g.id === 'trol-mago-aoe');
    if (aoe) openGuide(aoe);
  });

  el.openCalcBtn.addEventListener('click', () => openStandaloneCalc('Mago'));
  el.closeCalcBtn.addEventListener('click', closeToHome);

  const openSupport = () => el.supportModal.classList.remove('hidden');
  el.openSupportBtn.addEventListener('click', openSupport);
  el.bannerSupportBtn.addEventListener('click', openSupport);
  el.footerSupportBtn.addEventListener('click', openSupport);
  el.detailSupportBtn.addEventListener('click', openSupport);
  el.closeSupportBtn.addEventListener('click', () => el.supportModal.classList.add('hidden'));
  el.supportModal.addEventListener('click', e => {
    if (e.target === el.supportModal) el.supportModal.classList.add('hidden');
  });
  el.copyBinanceBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('25299180');
    el.copyBinanceBtn.textContent = '¡ID copiado!';
    setTimeout(() => (el.copyBinanceBtn.textContent = 'Copiar ID'), 1600);
  });

  document.querySelectorAll('.mini-map').forEach(btn => {
    btn.addEventListener('click', () => openLightbox(btn.dataset.src));
  });

  el.backBtn.addEventListener('click', closeToHome);
  el.closeModal.addEventListener('click', () => el.lightbox.classList.add('hidden'));
  el.lightbox.addEventListener('click', e => {
    if (e.target === el.lightbox) el.lightbox.classList.add('hidden');
  });

  const openReport = () => {
    el.reportStatus.textContent = '';
    el.reportGuideInput.value = state.activeGuide ? state.activeGuide.title : '';
    el.reportModal.classList.remove('hidden');
  };
  el.openReportBtn.addEventListener('click', openReport);
  el.footerReportBtn.addEventListener('click', openReport);
  el.detailReportBtn.addEventListener('click', openReport);
  el.closeReportBtn.addEventListener('click', () => el.reportModal.classList.add('hidden'));
  el.reportModal.addEventListener('click', e => {
    if (e.target === el.reportModal) el.reportModal.classList.add('hidden');
  });

  el.reportForm.addEventListener('submit', async e => {
    e.preventDefault();
    el.reportSubmitBtn.disabled = true;
    el.reportStatus.textContent = 'Enviando...';
    const data = Object.fromEntries(new FormData(el.reportForm));
    try {
      const res = await fetch('https://formsubmit.co/ajax/fabianenriqueflores20@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `[WoW Forever Guías] ${data.tipo}`,
          Tipo: data.tipo,
          Guia: data.guia || 'General',
          Mensaje: data.mensaje,
          Contacto: data.contacto || 'No indicado'
        })
      });
      if (!res.ok) throw new Error('Error');
      el.reportStatus.textContent = '¡Enviado! Gracias por ayudar a mejorar las guías.';
      el.reportForm.reset();
    } catch {
      el.reportStatus.textContent = 'No se pudo enviar directo. Escríbeme a fabianenriqueflores20@gmail.com';
    } finally {
      el.reportSubmitBtn.disabled = false;
    }
  });
}

function openLightbox(src) {
  el.modalImg.src = src;
  el.lightbox.classList.remove('hidden');
}

function openStandaloneCalc(selectedClass = 'Mago') {
  delete document.body.dataset.themeClass;
  document.body.dataset.themeClass = selectedClass;
  location.hash = 'calculadora';
  el.catalogView.classList.add('hidden');
  el.detailView.classList.add('hidden');
  el.calcView.classList.remove('hidden');

  const classes = Object.keys(TREE_REGISTRY);
  el.calcClassSwitch.innerHTML = classes.map(c => {
    const dot = `<span class="cls-dot" style="background:${CLASS_COLORS[c]}"></span>`;
    return `<button class="chip ${c === selectedClass ? 'active' : ''}" data-calc-cls="${c}" type="button">${dot}${c}</button>`;
  }).join('');
  el.calcClassSwitch.querySelectorAll('[data-calc-cls]').forEach(btn => {
    btn.addEventListener('click', () => openStandaloneCalc(btn.dataset.calcCls));
  });

  const entry = TREE_REGISTRY[selectedClass] || TREE_REGISTRY.Mago;
  renderTalentCalculator(el.standaloneCalcBody, entry.tree, entry.presets[entry.defaultPreset]);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeToHome() {
  state.activeGuide = null;
  if (state.tocObserver) { state.tocObserver.disconnect(); state.tocObserver = null; }
  delete document.body.dataset.themeClass;
  el.detailIframe.src = '';
  history.replaceState(null, '', location.pathname);
  el.detailView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.catalogView.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function matches(g) {
  if (state.faction !== 'all' && g.faction !== state.faction) return false;
  if (state.clase !== 'all' && g.clase !== state.clase) return false;
  if (state.search) {
    const hay = `${g.title} ${g.clase} ${g.raza} ${g.faction} ${g.summary}`.toLowerCase();
    if (!hay.includes(state.search)) return false;
  }
  return true;
}

function renderCatalog() {
  const showFeatured = state.faction !== 'Alianza' && (state.clase === 'all' || state.clase === 'Mago') && !state.search;
  el.featuredSection.classList.toggle('hidden', !showFeatured);

  const filtered = GUIDES.filter(matches);
  const videos = filtered.filter(g => g.youtubeId);

  document.getElementById('videoSection').classList.toggle('hidden', videos.length === 0);

  el.videoGrid.innerHTML = videos.map(g => {
    const color = CLASS_COLORS[g.clase] || '#e6b84c';
    const thumb = `https://i.ytimg.com/vi/${g.youtubeId}/hqdefault.jpg`;
    return `
      <article class="work-card">
        <div class="frame" data-yt="${g.youtubeId}">
          <img src="${thumb}" alt="${g.title}" loading="lazy" />
          <button class="play" type="button" aria-label="Reproducir ${g.title}"><span>▶</span></button>
        </div>
        <div class="work-body">
          <div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
              <span class="fac-pill ${g.faction}">${g.faction}</span>
              <span class="eyebrow" style="color:${color}">${g.raza} · ${g.clase}</span>
            </div>
            <h3>${g.title}</h3>
            <p>${g.summary}</p>
          </div>
          <div class="work-foot">
            <span style="font-size:12px;color:var(--muted)">Rev. ${g.updated}</span>
            <button class="btn-glass" data-open="${g.id}" type="button">Abrir guía maestra →</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  el.videoGrid.querySelectorAll('.play').forEach(btn => {
    btn.addEventListener('click', () => {
      const frame = btn.closest('.frame');
      const yt = frame.dataset.yt;
      frame.innerHTML = `<iframe src="https://www.youtube.com/embed/${yt}?autoplay=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    });
  });

  el.archiveGrid.innerHTML = filtered.map(g => {
    const color = CLASS_COLORS[g.clase] || '#e6b84c';
    const hasCalc = Boolean(TREE_REGISTRY[g.clase]);
    return `
      <button class="lib-card" style="--cls-color:${color}" data-open="${g.id}" type="button">
        <div>
          <div class="lib-top">
            <span class="fac-pill ${g.faction}">${g.faction}</span>
            <div class="lib-badges">
              ${g.youtubeId ? '<span>▶ Video</span>' : ''}
              ${hasCalc ? '<span>⊞ Ventana N</span>' : ''}
            </div>
          </div>
          <h3 class="lib-title">${g.title}</h3>
          <p class="lib-sub">${g.summary}</p>
        </div>
        <div class="lib-foot">
          <span style="color:var(--muted)">Rev. ${g.updated}</span>
          <span>Leer guía completa →</span>
        </div>
      </button>
    `;
  }).join('') || `<p class="sub">No hay guías que coincidan con tu búsqueda.</p>`;

  document.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = GUIDES.find(x => x.id === btn.dataset.open);
      if (g) openGuide(g);
    });
  });
}

function openGuide(guide) {
  state.activeGuide = guide;
  state.activeTab = 'completa';
  document.body.dataset.themeClass = guide.clase;
  location.hash = `guia=${guide.id}`;

  el.catalogView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.detailView.classList.remove('hidden');

  const bg = CLASS_BG[guide.clase] || 'assets/arte/masthead.jpg';
  el.detailHero.innerHTML = `
    <div class="guide-hero-bg" style="background-image:url('${bg}')"></div>
    <div class="guide-hero-inner">
      <div class="guide-meta-pills">
        <span class="fac-pill ${guide.faction}">${guide.faction}</span>
        <span class="cls-badge"><span class="cls-dot" style="background:var(--theme-accent)"></span>${guide.raza} · ${guide.clase}</span>
        <span class="pill-subtle">Actualizada: ${guide.updated}</span>
      </div>
      <h2>${guide.title}</h2>
      <p>${guide.summary}</p>
    </div>
  `;

  if (guide.youtubeId) {
    el.detailVideoWrap.classList.remove('hidden');
    el.detailIframe.src = `https://www.youtube.com/embed/${guide.youtubeId}`;
  } else {
    el.detailVideoWrap.classList.add('hidden');
    el.detailIframe.src = '';
  }

  renderTabs(guide);
  renderTabBody(guide);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderTabs(guide) {
  const hasCalc = Boolean(TREE_REGISTRY[guide.clase]);
  const tabs = [{ id: 'completa', label: 'Guía Maestra Completa' }];
  if (hasCalc) tabs.push({ id: 'talentos', label: `Calculadora Ventana N (${guide.clase})` });
  if (guide.maps?.length) tabs.push({ id: 'mapas', label: `Mapas Marcados (${guide.maps.length})` });
  if (guide.macros?.length) tabs.push({ id: 'macros', label: 'Macros Rápidas' });

  el.detailTabs.innerHTML = tabs.map(t =>
    `<button class="tab-btn ${state.activeTab === t.id ? 'active' : ''}" data-tab="${t.id}" type="button">${t.label}</button>`
  ).join('');

  el.detailTabs.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      renderTabs(guide);
      renderTabBody(guide);
    });
  });
}

function maybeEnrich(richHtml) {
  // Only run enrichSpells if the HTML doesn't already have embedded PDF icons
  if (richHtml.includes('inline-ic') || richHtml.includes('cell-ic')) return richHtml;
  return enrichSpells(richHtml);
}

function renderSectionBlocks(blocks) {
  const out = [];
  let lineBuf = [];

  const flushLines = () => {
    if (!lineBuf.length) return;
    let i = 0;
    while (i < lineBuf.length) {
      const item = lineBuf[i];
      const p = item.plain.trim();
      if (!p || p === 'Icono') { i++; continue; }

      // Macro code block grouping
      if (/^(#showtooltip|\/cast|\/pet|\/startattack|\/stop|\/cancelaura|\/use|\/target)/.test(p)) {
        const codeLines = [];
        while (i < lineBuf.length && /^(#showtooltip|\/cast|\/pet|\/startattack|\/stop|\/cancelaura|\/use|\/target)/.test(lineBuf[i].plain.trim())) {
          codeLines.push(lineBuf[i].plain.trim());
          i++;
        }
        const code = codeLines.join('\n');
        const encoded = encodeURIComponent(code);
        out.push(`
          <div class="macro-box">
            <div class="macro-head">
              <strong>Macro lista para copiar</strong>
              <button class="btn-glass copy-inline" data-code="${encoded}" style="padding:5px 12px;font-size:12px" type="button">Copiar macro</button>
            </div>
            <pre>${code}</pre>
          </div>
        `);
        continue;
      }

      // Subheading inside section (bold short line or Macro title)
      if ((item.bold && item.sz >= 9.5 && p.length < 75 && !/[.:]$/.test(p)) || /^Macro\s+\d+\s+[—-]/.test(p)) {
        out.push(`<h4>${maybeEnrich(item.rich)}</h4>`);
        i++;
        continue;
      }

      // Group normal lines into concise readable paragraphs / bullet items
      const para = [maybeEnrich(item.rich)];
      i++;
      while (i < lineBuf.length) {
        const np = lineBuf[i].plain.trim();
        if (!np || /^(#showtooltip|\/cast|\/pet|\/startattack|\/stop|\/cancelaura|Macro\s+\d+|\d+\.\s+|Nivel\s+\d+|Desde el\s+\d+)/.test(np)) break;
        if (lineBuf[i].bold && lineBuf[i].sz >= 9.5 && np.length < 75 && !/[.:]$/.test(np)) break;
        para.push(maybeEnrich(lineBuf[i].rich));
        i++;
        if (/[.:!?]$/.test(np) && para.join(' ').length > 160) break;
      }
      out.push(`<p>${para.join(' ')}</p>`);
    }
    lineBuf = [];
  };

  for (const blk of blocks) {
    if (blk.type === 'table') {
      flushLines();
      const hasIc = blk.hasIconCol;
      // If table has Icono header but ZERO rows actually contain an icon image, hide the empty Icono column
      const anyIconImg = hasIc && blk.rows.some(r => r[0] && r[0].includes('<img'));
      const headers = (hasIc && !anyIconImg) ? blk.headers.slice(1) : blk.headers;
      const ths = headers.map((h, idx) => `<th class="${hasIc && anyIconImg && idx === 0 ? 'td-ic' : ''}">${h}</th>`).join('');
      const trs = blk.rows.map(r => {
        const cells = (hasIc && !anyIconImg) ? r.slice(1) : r;
        return `<tr>${cells.map((c, idx) => `<td class="${hasIc && anyIconImg && idx === 0 ? 'td-ic' : ''}">${maybeEnrich(c)}</td>`).join('')}</tr>`;
      }).join('');
      out.push(`<div class="table-scroll"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`);
    } else {
      lineBuf.push(blk);
    }
  }
  flushLines();
  return out.join('');
}

function setupTocSpy() {
  if (state.tocObserver) state.tocObserver.disconnect();
  const links = Array.from(el.sidebarToc.querySelectorAll('.toc-link'));
  if (!links.length) return;
  state.tocObserver = new IntersectionObserver(entries => {
    for (const ent of entries) {
      if (ent.isIntersecting) {
        links.forEach(l => l.classList.toggle('active', l.dataset.jump === ent.target.id));
        break;
      }
    }
  }, { rootMargin: '-95px 0px -68% 0px', threshold: 0 });

  el.detailBody.querySelectorAll('.full-section').forEach(sec => state.tocObserver.observe(sec));
}

async function renderTabBody(guide) {
  const tab = state.activeTab;
  const sidebarEl = document.querySelector('.guide-sidebar');

  if (tab === 'completa') {
    sidebarEl.classList.remove('hidden');
    el.detailBody.innerHTML = `<p style="color:var(--muted)">Cargando guía maestra completa...</p>`;
    try {
      const res = await fetch(`data/guides-full/${guide.id}.json`);
      if (!res.ok) throw new Error('No JSON');
      const sections = await res.json();

      el.sidebarToc.innerHTML = sections.map((s, i) =>
        `<button class="toc-link ${i === 0 ? 'active' : ''}" data-jump="sec-${i}" type="button">${s.title}</button>`
      ).join('') + (guide.maps?.length ? `<button class="toc-link" data-jump="sec-maps" type="button">Mapas marcados (${guide.maps.length})</button>` : '');

      el.sidebarToc.querySelectorAll('.toc-link').forEach(btn => {
        btn.addEventListener('click', () => {
          document.getElementById(btn.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      const body = sections.map((s, i) => `
        <section class="full-section" id="sec-${i}">
          <h3>${s.title}</h3>
          ${renderSectionBlocks(s.blocks || [])}
        </section>
      `).join('');

      const mapsExtra = guide.maps?.length
        ? `<section class="full-section" id="sec-maps"><h3>Mapas de Zonas con Spots Marcados (toca para ampliar)</h3><div class="maps-grid">${guide.maps.map(m => `<div class="map-card" data-src="${m.src}"><img src="${m.src}" alt="${m.title}" loading="lazy" /><span>${m.title}</span></div>`).join('')}</div></section>`
        : '';

      el.detailBody.innerHTML = body + mapsExtra;

      el.detailBody.querySelectorAll('.copy-inline').forEach(btn => {
        btn.addEventListener('click', () => {
          navigator.clipboard.writeText(decodeURIComponent(btn.dataset.code));
          btn.textContent = '¡Copiado!';
          setTimeout(() => (btn.textContent = 'Copiar macro'), 1500);
        });
      });
      el.detailBody.querySelectorAll('.map-card').forEach(c => c.addEventListener('click', () => openLightbox(c.dataset.src)));
      setupTocSpy();
    } catch {
      el.detailBody.innerHTML = `<p>${enrichSpells(guide.summary)}</p>`;
    }
  } else {
    sidebarEl.classList.add('hidden');
    if (tab === 'talentos') {
      el.detailBody.innerHTML = `<div id="guideCalcSlot"></div>`;
      const entry = TREE_REGISTRY[guide.clase];
      if (entry) {
        const order = entry.presets[guide.talentPreset] || entry.presets[entry.defaultPreset];
        renderTalentCalculator(document.getElementById('guideCalcSlot'), entry.tree, order);
      }
    } else if (tab === 'mapas') {
      el.detailBody.innerHTML = `
        <section class="full-section" style="padding-top:0">
          <h3>Mapas de Zonas con Spots Marcados</h3>
          <div class="maps-grid">
            ${guide.maps.map(m => `<div class="map-card" data-src="${m.src}"><img src="${m.src}" alt="${m.title}" loading="lazy" /><span>${m.title}</span></div>`).join('')}
          </div>
        </section>
      `;
      el.detailBody.querySelectorAll('.map-card').forEach(c => c.addEventListener('click', () => openLightbox(c.dataset.src)));
    } else if (tab === 'macros') {
      el.detailBody.innerHTML = `
        <section class="full-section" style="padding-top:0">
          <h3>Macros listas para copiar</h3>
          ${guide.macros.map((m, idx) => `
            <div class="macro-box">
              <div class="macro-head"><strong>${m.name}</strong><button class="btn-glass" style="padding:5px 12px;font-size:12px" data-idx="${idx}" type="button">Copiar macro</button></div>
              <pre>${m.code}</pre>
            </div>
          `).join('')}
        </section>
      `;
      el.detailBody.querySelectorAll('[data-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          navigator.clipboard.writeText(guide.macros[btn.dataset.idx].code);
          btn.textContent = '¡Copiado!';
          setTimeout(() => (btn.textContent = 'Copiar macro'), 1500);
        });
      });
    }
  }
}

init();
