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

const state = {
  faction: 'all',
  clase: 'all',
  search: '',
  activeTab: 'resumen'
};

const el = {
  catalogView: document.getElementById('catalogView'),
  calcView: document.getElementById('calcView'),
  detailView: document.getElementById('detailView'),
  featuredSection: document.getElementById('featuredSection'),
  videoGrid: document.getElementById('videoGrid'),
  archiveList: document.getElementById('archiveList'),
  classFilters: document.getElementById('classFilters'),
  factionFilters: document.getElementById('factionFilters'),
  searchInput: document.getElementById('searchInput'),
  openAoeBtn: document.getElementById('openAoeBtn'),
  openCalcBtn: document.getElementById('openCalcBtn'),
  closeCalcBtn: document.getElementById('closeCalcBtn'),
  calcClassSwitch: document.getElementById('calcClassSwitch'),
  standaloneCalcBody: document.getElementById('standaloneCalcBody'),
  backBtn: document.getElementById('backBtn'),
  detailHeader: document.getElementById('detailHeader'),
  detailVideoWrap: document.getElementById('detailVideoWrap'),
  detailIframe: document.getElementById('detailIframe'),
  detailTabs: document.getElementById('detailTabs'),
  detailBody: document.getElementById('detailBody'),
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
    openStandaloneCalc();
  } else if (location.hash.startsWith('#guia=')) {
    const found = GUIDES.find(g => g.id === location.hash.replace('#guia=', ''));
    if (found) openGuide(found);
  }
}

function renderClassFilters() {
  const classes = ['all', ...Object.keys(CLASS_COLORS)];
  el.classFilters.innerHTML = classes.map(c => {
    const label = c === 'all' ? 'Todas las clases' : c;
    return `<button class="chip ${state.clase === c ? 'active' : ''}" data-class="${c}">${label}</button>`;
  }).join('');
}

function bindEvents() {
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

  el.openAoeBtn.addEventListener('click', () => {
    const aoe = GUIDES.find(g => g.id === 'trol-mago-aoe');
    if (aoe) openGuide(aoe);
  });

  el.brandBtn.addEventListener('click', closeToHome);
  el.openCalcBtn.addEventListener('click', () => openStandaloneCalc('Mago'));
  el.closeCalcBtn.addEventListener('click', closeToHome);

  const openSupport = () => el.supportModal.classList.remove('hidden');
  el.openSupportBtn.addEventListener('click', openSupport);
  el.bannerSupportBtn.addEventListener('click', openSupport);
  el.footerSupportBtn.addEventListener('click', openSupport);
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
    const activeTitle = el.detailHeader.querySelector('h2')?.textContent || '';
    if (!el.detailView.classList.contains('hidden') && activeTitle) {
      el.reportGuideInput.value = activeTitle;
    }
    el.reportModal.classList.remove('hidden');
  };
  el.openReportBtn.addEventListener('click', openReport);
  el.footerReportBtn.addEventListener('click', openReport);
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
      if (!res.ok) throw new Error('Error de envío');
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
  location.hash = 'calculadora';
  el.catalogView.classList.add('hidden');
  el.detailView.classList.add('hidden');
  el.calcView.classList.remove('hidden');

  const classes = Object.keys(TREE_REGISTRY);
  el.calcClassSwitch.innerHTML = classes.map(c =>
    `<button class="chip ${c === selectedClass ? 'active' : ''}" data-calc-cls="${c}" type="button">${c}</button>`
  ).join('');
  el.calcClassSwitch.querySelectorAll('[data-calc-cls]').forEach(btn => {
    btn.addEventListener('click', () => openStandaloneCalc(btn.dataset.calcCls));
  });

  const entry = TREE_REGISTRY[selectedClass] || TREE_REGISTRY.Mago;
  renderTalentCalculator(el.standaloneCalcBody, entry.tree, entry.presets[entry.defaultPreset]);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeToHome() {
  delete document.body.dataset.themeClass;
  el.detailIframe.src = '';
  history.replaceState(null, '', location.pathname);
  el.detailView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.catalogView.classList.remove('hidden');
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

  el.videoGrid.innerHTML = videos.map(g => {
    const color = CLASS_COLORS[g.clase] || '#e2b24a';
    const thumb = `https://i.ytimg.com/vi/${g.youtubeId}/hqdefault.jpg`;
    return `
      <article class="work">
        <div class="frame" data-yt="${g.youtubeId}">
          <img src="${thumb}" alt="${g.title}" loading="lazy" />
          <button class="play" type="button" aria-label="Reproducir ${g.title}"><span>▶</span></button>
        </div>
        <div class="meta">
          <div class="kind" style="color:${color}">${g.faction} · ${g.raza} ${g.clase}</div>
          <h3>${g.title}</h3>
          <p>${g.summary}</p>
          <div class="work-links">
            <button class="link-btn" data-open="${g.id}" type="button">Leer guía completa →</button>
          </div>
        </div>
      </article>
    `;
  }).join('') || `<p class="sub">No hay videos que coincidan con el filtro.</p>`;

  el.videoGrid.querySelectorAll('.play').forEach(btn => {
    btn.addEventListener('click', () => {
      const frame = btn.closest('.frame');
      const yt = frame.dataset.yt;
      frame.innerHTML = `<iframe src="https://www.youtube.com/embed/${yt}?autoplay=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    });
  });

  el.videoGrid.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = GUIDES.find(x => x.id === btn.dataset.open);
      if (g) openGuide(g);
    });
  });

  el.archiveList.innerHTML = filtered.map(g => {
    const color = CLASS_COLORS[g.clase] || '#e2b24a';
    return `
      <li class="archive-item">
        <div>
          <b style="color:${color}">${g.title}</b>
          <span>${g.faction} · Rev. ${g.updated}${g.youtubeId ? ' · Incluye video' : ''}${g.talentPreset ? ' · Calculadora' : ''}</span>
        </div>
        <div class="archive-actions">
          <button class="link-btn" data-open="${g.id}" type="button">Abrir guía</button>
        </div>
      </li>
    `;
  }).join('');

  el.archiveList.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = GUIDES.find(x => x.id === btn.dataset.open);
      if (g) openGuide(g);
    });
  });
}

function openGuide(guide) {
  document.body.dataset.themeClass = guide.clase;
  state.activeTab = 'completa';
  location.hash = `guia=${guide.id}`;
  el.catalogView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.detailView.classList.remove('hidden');

  const color = CLASS_COLORS[guide.clase] || '#e2b24a';
  el.detailHeader.innerHTML = `
    <div class="kind" style="color:${color}">${guide.faction} · ${guide.raza} ${guide.clase} · Rev. ${guide.updated}</div>
    <h2 style="color:${color}">${guide.title}</h2>
    <p>${guide.summary}</p>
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
  const tabs = [{ id: 'completa', label: 'Guía Completa' }];
  if (guide.talentClass || guide.talents?.length) tabs.push({ id: 'talentos', label: 'Talentos (Ventana N)' });
  if (guide.rotation?.length || guide.spots?.length || guide.maps?.length) tabs.push({ id: 'rotacion', label: 'Rotación, Spots y Mapas' });
  if (guide.gear?.length || guide.gold?.length || guide.professions?.length) tabs.push({ id: 'equipo', label: 'Equipo, Oro y Profesiones' });
  if (guide.macros?.length) tabs.push({ id: 'macros', label: 'Macros' });

  el.detailTabs.innerHTML = tabs.map(t =>
    `<button class="tab-btn ${state.activeTab === t.id ? 'active' : ''}" data-tab="${t.id}">${t.label}</button>`
  ).join('');

  el.detailTabs.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      renderTabs(guide);
      renderTabBody(guide);
    });
  });
}

function decorateText(str) {
  const withBadges = str
    .replace(/\bBlizzard\b/g, '<span class="badge-src b">Blizzard</span>')
    .replace(/\bComunidad\b/g, '<span class="badge-src c">Comunidad</span>')
    .replace(/\bPropuesta\b/g, '<span class="badge-src n">Propuesta</span>');
  return enrichSpells(withBadges);
}

function renderSectionBlocks(blocks) {
  const out = [];
  let lineBuf = [];
  const flushLines = () => {
    if (!lineBuf.length) return;
    let cur = [];
    for (const raw of lineBuf) {
      const t = raw.trim();
      if (!t || t === 'Icono') continue;
      if (/^(#showtooltip|\/cast|\/pet|\/startattack|\/stop|\/cancelaura)/.test(t)) {
        if (cur.length) { out.push(`<p>${decorateText(cur.join(' '))}</p>`); cur = []; }
        out.push(`<pre class="macro-box" style="margin:6px 0;font-family:'JetBrains Mono',monospace;font-size:13px">${t}</pre>`);
      } else if (/^(\d+[\.–-]\d+|\d+\.|Macro\s+\d+|Nivel\s+\d+|Desde el\s+\d+)/.test(t)) {
        if (cur.length) { out.push(`<p>${decorateText(cur.join(' '))}</p>`); cur = []; }
        cur.push(t);
      } else {
        cur.push(t);
        if (/[.:!?]$/.test(t) && cur.join(' ').length > 130) {
          out.push(`<p>${decorateText(cur.join(' '))}</p>`);
          cur = [];
        }
      }
    }
    if (cur.length) out.push(`<p>${decorateText(cur.join(' '))}</p>`);
    lineBuf = [];
  };

  for (const blk of blocks) {
    if (blk.type === 'table') {
      flushLines();
      const ths = blk.headers.map(h => `<th>${h}</th>`).join('');
      const trs = blk.rows.map(r => `<tr>${r.map(c => `<td>${decorateText(c)}</td>`).join('')}</tr>`).join('');
      out.push(`<div style="overflow-x:auto"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`);
    } else {
      lineBuf.push(blk.text);
    }
  }
  flushLines();
  return out.join('');
}

async function renderTabBody(guide) {
  const tab = state.activeTab;
  if (tab === 'completa') {
    el.detailBody.innerHTML = `<p style="color:var(--muted)">Cargando guía completa...</p>`;
    try {
      const res = await fetch(`data/guides-full/${guide.id}.json`);
      if (!res.ok) throw new Error('No full JSON');
      const sections = await res.json();
      const toc = `
        <div class="toc-bar">
          ${sections.map((s, i) => `<button class="toc-pill" data-jump="sec-${i}" type="button">${s.title}</button>`).join('')}
        </div>
      `;
      const body = sections.map((s, i) => `
        <section class="full-section" id="sec-${i}">
          <h3>${s.title}</h3>
          ${renderSectionBlocks(s.blocks || [])}
        </section>
      `).join('');
      const mapsExtra = guide.maps?.length
        ? `<section class="full-section" id="sec-maps"><h3>Mapas marcados (toca para ampliar)</h3><div class="maps-grid">${guide.maps.map(m => `<div class="map-card" data-src="${m.src}"><img src="${m.src}" alt="${m.title}" loading="lazy" /><span>${m.title}</span></div>`).join('')}</div></section>`
        : '';
      el.detailBody.innerHTML = toc + body + mapsExtra;
      el.detailBody.querySelectorAll('[data-jump]').forEach(b => {
        b.addEventListener('click', () => {
          document.getElementById(b.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
      el.detailBody.querySelectorAll('.map-card').forEach(c => c.addEventListener('click', () => openLightbox(c.dataset.src)));
    } catch {
      const hf = guide.hotfixes?.length ? `<h3>Ajustes recientes</h3><ul>${guide.hotfixes.map(x => `<li>${enrichSpells(x)}</li>`).join('')}</ul>` : '';
      const rm = guide.roadmap?.length ? `<h3>Hoja de ruta 1–60</h3><ul>${guide.roadmap.map(x => `<li>${enrichSpells(x)}</li>`).join('')}</ul>` : '';
      const rot = guide.rotation?.length ? `<h3>Rotación</h3><ul>${guide.rotation.map(x => `<li>${enrichSpells(x)}</li>`).join('')}</ul>` : '';
      const maps = guide.maps?.length ? `<h3>Mapas marcados</h3><div class="maps-grid">${guide.maps.map(m => `<div class="map-card" data-src="${m.src}"><img src="${m.src}" alt="${m.title}" loading="lazy" /><span>${m.title}</span></div>`).join('')}</div>` : '';
      el.detailBody.innerHTML = hf + rm + rot + maps || `<p>${enrichSpells(guide.summary)}</p>`;
      el.detailBody.querySelectorAll('.map-card').forEach(c => c.addEventListener('click', () => openLightbox(c.dataset.src)));
    }
  } else if (tab === 'talentos') {
    el.detailBody.innerHTML = `<div id="guideCalcSlot"></div><div id="guideTalTable"></div>`;
    const entry = guide.talentClass ? TREE_REGISTRY[guide.talentClass] : null;
    if (entry) {
      const order = entry.presets[guide.talentPreset] || entry.presets[entry.defaultPreset];
      renderTalentCalculator(document.getElementById('guideCalcSlot'), entry.tree, order);
    }
    if (guide.talents?.length) {
      document.getElementById('guideTalTable').innerHTML = `
        <h3 style="margin-top:26px">Orden recomendado nivel por nivel</h3>
        <table>
          <thead><tr><th style="width:14%">Niveles</th><th style="width:34%">Talento</th><th>Por qué se elige</th></tr></thead>
          <tbody>${guide.talents.map(r => `<tr><td><strong>${r[0]}</strong></td><td>${enrichSpells(r[1])}</td><td>${enrichSpells(r[2])}</td></tr>`).join('')}</tbody>
        </table>
      `;
    }
  } else if (tab === 'rotacion') {
    const rot = guide.rotation?.length ? `<h3>Rotación paso a paso</h3><ul>${guide.rotation.map(x => `<li>${enrichSpells(x)}</li>`).join('')}</ul>` : '';
    const spots = guide.spots?.length
      ? `<h3>Spots de farmeo (XP/hora)</h3><table><thead><tr><th>Nivel</th><th>Zona</th><th>Spot exacto</th></tr></thead><tbody>${guide.spots.map(s => `<tr><td><strong>${s[0]}</strong></td><td>${s[1]}</td><td>${enrichSpells(s[2])}</td></tr>`).join('')}</tbody></table>` : '';
    const maps = guide.maps?.length
      ? `<h3>Mapas marcados (toca para ampliar)</h3><div class="maps-grid">${guide.maps.map(m => `<div class="map-card" data-src="${m.src}"><img src="${m.src}" alt="${m.title}" loading="lazy" /><span>${m.title}</span></div>`).join('')}</div>` : '';
    el.detailBody.innerHTML = rot + spots + maps;
    el.detailBody.querySelectorAll('.map-card').forEach(c => c.addEventListener('click', () => openLightbox(c.dataset.src)));
  } else if (tab === 'equipo') {
    const g = guide.gear?.length ? `<h3>Equipo y estadísticas</h3><ul>${guide.gear.map(x => `<li>${enrichSpells(x)}</li>`).join('')}</ul>` : '';
    const o = guide.gold?.length ? `<h3>Ahorro de oro en el instructor</h3><ul>${guide.gold.map(x => `<li>${enrichSpells(x)}</li>`).join('')}</ul>` : '';
    const p = guide.professions?.length ? `<h3>Profesiones recomendadas</h3><ul>${guide.professions.map(x => `<li>${enrichSpells(x)}</li>`).join('')}</ul>` : '';
    el.detailBody.innerHTML = g + o + p;
  } else if (tab === 'macros') {
    el.detailBody.innerHTML = `
      <h3>Macros recomendadas</h3>
      ${guide.macros.map((m, idx) => `
        <div class="macro-box">
          <div class="macro-head"><strong>${m.name}</strong><button class="cta ghost" style="padding:5px 12px;font-size:12px" data-idx="${idx}" type="button">Copiar</button></div>
          <pre>${m.code}</pre>
        </div>
      `).join('')}
    `;
    el.detailBody.querySelectorAll('[data-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        navigator.clipboard.writeText(guide.macros[btn.dataset.idx].code);
        btn.textContent = '¡Copiado!';
        setTimeout(() => (btn.textContent = 'Copiar'), 1500);
      });
    });
  }
}

init();
