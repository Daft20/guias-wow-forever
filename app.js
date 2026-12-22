import { GUIDES, CLASS_COLORS } from './data/guides.js?v=20261222a';
import { DUNGEONS, DUNGEON_KEYS } from './data/dungeons.js';
import { FOREVER_HOTFIXES } from './data/hotfixes.js?v=20261222a';
import { MAGE_TREES, ORDER_MAGO_AOE, ORDER_MAGO_ARCANO_EARLY, ORDER_MAGO_MISIONES } from './data/talents-mago.js';
import { GUERRERO, ORDEN_GUERRERO_PROT, ORDEN_GUERRERO_ARMAS_2H, ORDEN_GUERRERO_FURIA_DW } from './data/talents-guerrero.js?v=20261214e';
import { SACERDOTE, ORDEN_PRINCIPAL as ORDEN_SACERDOTE, ORDEN_SACERDOTE_DISC_SUBIDA, ORDEN_SACERDOTE_DISC_BANDAS } from './data/talents-sacerdote.js?v=20261214e';
import { DRUIDA, ORDEN_PRINCIPAL as ORDEN_DRUIDA } from './data/talents-druida.js';
import { EXTRA_PRESETS } from './data/talents-presets.js?v=20261214e';
import { renderTalentCalculator } from './talent-calc.js?v=20261130d';
import { enrichSpells } from './data/spell-icons.js';
import { UNIVERSAL_MACROS, translateMacroToEnglish } from './data/macros-bilingual.js?v=20261215a';

const PRESETS_BY_CLASS = {
  Mago: {
    presets: { 'mago-aoe': ORDER_MAGO_AOE, 'mago-arcano-early': ORDER_MAGO_ARCANO_EARLY, 'mago-misiones': ORDER_MAGO_MISIONES },
    labels: { 'mago-aoe': 'Escarcha AoE Sin Ventisca (19/0/32)', 'mago-arcano-early': 'Arcano Temprano AoE (Nv. 10–25)', 'mago-misiones': 'Escarcha Misiones (3/0/48)' },
    defaultPreset: 'mago-aoe'
  },
  Guerrero: {
    presets: {
      'guerrero-armas-2h': ORDEN_GUERRERO_ARMAS_2H,
      'guerrero-furia-dw': ORDEN_GUERRERO_FURIA_DW,
      'guerrero-prot': ORDEN_GUERRERO_PROT
    },
    labels: {
      'guerrero-armas-2h': 'Armas 2 Manos 1–60 (31/20/0)',
      'guerrero-furia-dw': 'Furia Doble Arma Nv. 60 (17/34/0)',
      'guerrero-prot': 'Protección Tanque (0/5/46)'
    },
    defaultPreset: 'guerrero-armas-2h'
  },
  Sacerdote: {
    presets: {
      'sacerdote-disc-subida': ORDEN_SACERDOTE_DISC_SUBIDA,
      'sacerdote-disc-bandas': ORDEN_SACERDOTE_DISC_BANDAS,
      'sacerdote-sombras': ORDEN_SACERDOTE
    },
    labels: {
      'sacerdote-disc-subida': 'Disciplina Subida 1–60 (32/14/5)',
      'sacerdote-disc-bandas': 'Disciplina Bandas Nv. 60 (32/19/0)',
      'sacerdote-sombras': 'Sombras (13/0/38)'
    },
    defaultPreset: 'sacerdote-disc-subida'
  },
  Druida: {
    presets: { 'druida-feral': ORDEN_DRUIDA },
    labels: { 'druida-feral': 'Feral (0/38/13)' },
    defaultPreset: 'druida-feral'
  }
};

for (const [cls, builds] of Object.entries(EXTRA_PRESETS)) {
  const keys = Object.keys(builds);
  PRESETS_BY_CLASS[cls] = {
    presets: Object.fromEntries(keys.map(k => [k, builds[k].order])),
    labels: Object.fromEntries(keys.map(k => [k, builds[k].label])),
    defaultPreset: keys[0]
  };
}

let TREE_REGISTRY = {
  Mago: { tree: MAGE_TREES, ...PRESETS_BY_CLASS.Mago },
  Guerrero: { tree: GUERRERO, ...PRESETS_BY_CLASS.Guerrero },
  Sacerdote: { tree: SACERDOTE, ...PRESETS_BY_CLASS.Sacerdote },
  Druida: { tree: DRUIDA, ...PRESETS_BY_CLASS.Druida }
};

const TALENT_TOOLTIPS_BY_CLASS = new Map();
const TALENT_TOOLTIPS_ANY = new Map();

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
  spec: 'all',
  hotfixTab: '0',
  search: '',
  dungeonFilter: 'all',
  activeTab: 'completa',
  activeGuide: null,
  calcClass: 'Mago',
  archiveExpanded: false,
  tocObserver: null,
  macroLang: 'es'
};

const MACROS_VIDEO_ID = 'Eo1AR3ixMyc';
const VIDEO_ORDER_PRIORITY = ['blrOiJqU1uo', 'Kn6Q2Wl9XEA', 'Eo1AR3ixMyc', 'izIBlEAZbn4', 'To8wDXnnwDs'];

const el = {
  readProgress: document.getElementById('readProgress'),
  catalogView: document.getElementById('catalogView'),
  calcView: document.getElementById('calcView'),
  dungeonsView: document.getElementById('dungeonsView'),
  detailView: document.getElementById('detailView'),
  featuredSection: document.getElementById('featuredSection'),
  newVideoPromo: document.getElementById('newVideoPromo'),
  videoGrid: document.getElementById('videoGrid'),
  archiveGrid: document.getElementById('archiveGrid'),
  archiveToggleWrap: document.getElementById('archiveToggleWrap'),
  archiveToggleBtn: document.getElementById('archiveToggleBtn'),
  classFilters: document.getElementById('classFilters'),
  specFilters: document.getElementById('specFilters'),
  factionFilters: document.getElementById('factionFilters'),
  searchInput: document.getElementById('searchInput'),
  openAoeBtn: document.getElementById('openAoeBtn'),
  openDungeonsBtn: document.getElementById('openDungeonsBtn'),
  teaserDungeonsBtn: document.getElementById('teaserDungeonsBtn'),
  closeDungeonsBtn: document.getElementById('closeDungeonsBtn'),
  dungeonFilters: document.getElementById('dungeonFilters'),
  dungeonsGrid: document.getElementById('dungeonsGrid'),
  upcomingDungeonsTable: document.getElementById('upcomingDungeonsTable'),
  dungeonModal: document.getElementById('dungeonModal'),
  dungeonModalCard: document.getElementById('dungeonModalCard'),
  openHotfixBtn: document.getElementById('openHotfixBtn'),
  navHotfixBtn: document.getElementById('navHotfixBtn'),
  changelogModal: document.getElementById('changelogModal'),
  closeChangelogBtn: document.getElementById('closeChangelogBtn'),
  changelogTabs: document.getElementById('changelogTabs'),
  changelogVideo: document.getElementById('changelogVideo'),
  changelogBody: document.getElementById('changelogBody'),
  openMacrosBtn: document.getElementById('openMacrosBtn'),
  heroMacrosBtn: document.getElementById('heroMacrosBtn'),
  macrosModal: document.getElementById('macrosModal'),
  macrosModalVideoFrame: document.getElementById('macrosModalVideoFrame'),
  closeMacrosBtn: document.getElementById('closeMacrosBtn'),
  macroLangTabs: document.getElementById('macroLangTabs'),
  macrosModalBody: document.getElementById('macrosModalBody'),
  openCalcBtn: document.getElementById('openCalcBtn'),
  closeCalcBtn: document.getElementById('closeCalcBtn'),
  calcClassSwitch: document.getElementById('calcClassSwitch'),
  calcPresetSwitch: document.getElementById('calcPresetSwitch'),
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
  copyBinanceBtn: document.getElementById('copyBinanceBtn'),
  wowTooltip: document.getElementById('wowTooltip'),
  scrollTopBtn: document.getElementById('scrollTopBtn')
};

function syncNavActive(mode) {
  el.openDungeonsBtn?.classList.toggle('active', mode === 'dungeons');
  el.openCalcBtn?.classList.toggle('active', mode === 'calc');
  document.querySelectorAll('.mobile-nav [data-mnav]').forEach(b => {
    const key = b.dataset.mnav;
    const on = (key === 'home' && (mode === 'home' || mode === 'guide'))
      || (key === 'dungeons' && mode === 'dungeons')
      || (key === 'calc' && mode === 'calc');
    b.classList.toggle('active', on);
  });
}

const mobileMQ = window.matchMedia('(max-width: 720px)');
mobileMQ.addEventListener?.('change', () => renderCatalog());

function openMacrosModalView() {
  renderUniversalMacrosModal();
  if (el.macrosModalVideoFrame) {
    el.macrosModalVideoFrame.src = `https://www.youtube.com/embed/${MACROS_VIDEO_ID}`;
  }
  el.macrosModal?.classList.remove('hidden');
}

function closeMacrosModalView() {
  if (el.macrosModalVideoFrame) {
    el.macrosModalVideoFrame.src = '';
  }
  el.macrosModal?.classList.add('hidden');
}

function closeDungeonModal() {
  el.dungeonModalCard?.querySelectorAll('iframe').forEach(f => { f.src = ''; });
  el.dungeonModal.classList.add('hidden');
}

async function loadForeverData() {
  try {
    const [talRes, ttRes] = await Promise.all([
      fetch('data/all-talents.json'),
      fetch('data/spell-tooltips.json')
    ]);
    if (talRes.ok) {
      const allTrees = await talRes.json();
      const nextRegistry = {};
      for (const [cls, treeObj] of Object.entries(allTrees)) {
        const presetInfo = PRESETS_BY_CLASS[cls] || { presets: {}, defaultPreset: null };
        nextRegistry[cls] = { tree: treeObj, ...presetInfo };
        for (const arb of treeObj.arboles || []) {
          for (const t of arb.tal || []) {
            const [, , max, name, icon, desc] = t;
            const rec = {
              name,
              meta: `${cls} · ${arb.nombre} (máx. ${max} pts)`,
              icon: `assets/talentos/${icon.includes('.') ? icon : `${icon}.png`}`,
              desc
            };
            TALENT_TOOLTIPS_BY_CLASS.set(`${cls}::${name.toLowerCase()}`, rec);
            if (!TALENT_TOOLTIPS_ANY.has(name.toLowerCase())) {
              TALENT_TOOLTIPS_ANY.set(name.toLowerCase(), rec);
            }
          }
        }
      }
      TREE_REGISTRY = nextRegistry;
    }
    if (ttRes.ok) {
      const rawTt = await ttRes.json();
      for (const item of Object.values(rawTt)) {
        const key = (item.name || '').toLowerCase();
        if (!key || TALENT_TOOLTIPS_ANY.has(key)) continue;
        TALENT_TOOLTIPS_ANY.set(key, {
          name: item.name,
          meta: `${item.cls} · ${item.tree} (máx. ${item.ranks} pts)`,
          icon: item.icon,
          desc: item.desc
        });
      }
    }
  } catch {
    // Mantiene fallback de los 4 árboles locales si se abre sin servidor
  }
}

function parseCalcHash(hashStr) {
  const clean = hashStr.replace(/^#/, '');
  if (!clean.startsWith('calculadora')) return null;
  const qIdx = clean.indexOf('?');
  if (qIdx === -1) return { cls: 'Mago', build: null };
  const params = new URLSearchParams(clean.slice(qIdx + 1));
  return { cls: params.get('c') || 'Mago', build: params.get('b') || null };
}

function applyRouteFromLocation() {
  const h = location.hash || '';
  if (h.startsWith('#calculadora')) {
    const { cls, build } = parseCalcHash(h);
    openStandaloneCalc(TREE_REGISTRY[cls] ? cls : 'Mago', build, null, true);
  } else if (h === '#mazmorras') {
    openDungeonsView(true);
  } else if (h === '#macros') {
    openMacrosModalView();
  } else if (h.startsWith('#guia=')) {
    const found = GUIDES.find(g => g.id === h.replace('#guia=', ''));
    if (found) openGuide(found, true);
    else closeToHome(true);
  } else {
    closeToHome(true);
  }
}

async function init() {
  await loadForeverData();
  renderClassFilters();
  renderChangelog();
  bindEvents();
  bindGlobalTooltips();
  renderCatalog();
  renderDungeons();
  if (location.hash) applyRouteFromLocation();
  window.addEventListener('popstate', applyRouteFromLocation);
}

function renderSpecFilters() {
  if (!el.specFilters) return;
  if (state.clase === 'all') {
    el.specFilters.classList.add('hidden');
    el.specFilters.innerHTML = '';
    return;
  }
  const classGuides = GUIDES.filter(g => g.clase === state.clase && (state.faction === 'all' || g.faction === state.faction));
  const specs = [...new Set(classGuides.map(g => g.spec).filter(Boolean))];
  const races = [...new Set(classGuides.map(g => g.raza).filter(Boolean))];
  const mode = specs.length > 1 ? 'spec' : (races.length > 1 ? 'raza' : null);
  if (!mode) {
    el.specFilters.classList.add('hidden');
    el.specFilters.innerHTML = '';
    return;
  }
  const items = mode === 'spec' ? specs : races;
  el.specFilters.classList.remove('hidden');
  el.specFilters.innerHTML = `<span class="sub-chips-label">${mode === 'spec' ? 'Subsección / Rama:' : 'Raza:'}</span>`
    + `<button class="chip ${state.spec === 'all' ? 'active' : ''}" data-subval="all" type="button">Todas (${classGuides.length})</button>`
    + items.map(val => {
      const cnt = classGuides.filter(g => g[mode] === val).length;
      return `<button class="chip ${state.spec === `${mode}:${val}` ? 'active' : ''}" data-subval="${mode}:${val}" type="button">${val} (${cnt})</button>`;
    }).join('');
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
  renderSpecFilters();
}

function renderChangelog() {
  if (el.changelogTabs) {
    const tabsHtml = FOREVER_HOTFIXES.map((g, i) => `
      <button class="chip ${state.hotfixTab === String(i) ? 'active' : ''}" data-hftab="${i}" type="button">${g.shortLabel || g.date}</button>
    `).join('') + `<button class="chip ${state.hotfixTab === 'all' ? 'active' : ''}" data-hftab="all" type="button">Todos (${FOREVER_HOTFIXES.length})</button>`;
    el.changelogTabs.innerHTML = tabsHtml;
    el.changelogTabs.querySelectorAll('[data-hftab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.hotfixTab = btn.dataset.hftab;
        renderChangelog();
      });
    });
  }

  const groupsToShow = state.hotfixTab === 'all'
    ? FOREVER_HOTFIXES
    : [FOREVER_HOTFIXES[Number(state.hotfixTab)] || FOREVER_HOTFIXES[0]];

  const renderVideoBar = (group) => {
    if (!group?.youtubeUrl && !group?.tiktokUrl) return '';
    const ytThumb = group.thumbYoutube
      ? `<img class="chg-thumb-yt" src="${group.thumbYoutube}" alt="Miniatura YouTube ${group.date}" loading="lazy" />`
      : (group.videoYoutubeId ? `<img class="chg-thumb-yt" src="https://i.ytimg.com/vi/${group.videoYoutubeId}/maxresdefault.jpg" data-yt-id="${group.videoYoutubeId}" alt="Miniatura YouTube ${group.date}" loading="lazy" />` : '');
    return `
      <div class="chg-media-strip">
        ${group.youtubeUrl ? `
          <a class="chg-media-card chg-media-yt" href="${group.youtubeUrl}" target="_blank" rel="noopener">
            ${ytThumb}
            <div class="chg-media-info">
              <span class="chg-media-kicker">YouTube · 16:9</span>
              <span class="chg-media-cta">▶ Ver video en YouTube</span>
            </div>
          </a>
        ` : ''}
        ${group.tiktokUrl ? `
          <a class="chg-media-card chg-media-tt" href="${group.tiktokUrl}" target="_blank" rel="noopener">
            ${group.thumbTiktok ? `<img class="chg-thumb-tt" src="${group.thumbTiktok}" alt="Miniatura TikTok ${group.date}" loading="lazy" />` : ''}
            <div class="chg-media-info">
              <span class="chg-media-kicker">TikTok · 9:16</span>
              <span class="chg-media-cta">♪ Ver video en TikTok</span>
            </div>
          </a>
        ` : ''}
      </div>
    `;
  };

  if (el.changelogVideo) {
    el.changelogVideo.innerHTML = '';
  }

  el.changelogBody.innerHTML = groupsToShow.map(group => `
    <div class="chg-group">
      <div class="chg-head">
        <span class="chg-date">${group.date}</span>
        <span class="chg-tag">${group.tag}</span>
      </div>
      <h4>${group.title}</h4>
      ${renderVideoBar(group)}
      <ul class="chg-items">
        ${group.items.map(it => `
          <li>
            <div class="chg-item-main">
              ${it.icon ? `<img class="chg-icon" src="${it.icon}" alt="" loading="lazy" />` : ''}
              <div>
                ${it.badge ? `<span class="chg-badge ${it.tone || 'gold'}">${it.badge}</span>` : ''}
                <span class="chg-item-text">${it.text}</span>
              </div>
            </div>
            ${it.guideId ? `<button class="btn-glass chg-jump" data-jump-guide="${it.guideId}" type="button">${it.guideLabel} →</button>` : ''}
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');

  bindYtThumbFallbacks(el.changelogBody);

  el.changelogBody.querySelectorAll('[data-jump-guide]').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = GUIDES.find(x => x.id === btn.dataset.jumpGuide);
      el.changelogModal.classList.add('hidden');
      if (g) openGuide(g);
    });
  });
}

function bindEvents() {
  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    el.readProgress.style.width = `${pct}%`;
    el.scrollTopBtn?.classList.toggle('hidden', window.scrollY < 500);
    hideWowTooltip();
  }, { passive: true });

  el.scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    hideWowTooltip();
    if (!el.lightbox.classList.contains('hidden')) {
      el.lightbox.classList.add('hidden');
      return;
    }
    if (!el.dungeonModal.classList.contains('hidden')) closeDungeonModal();
    el.changelogModal.classList.add('hidden');
    closeMacrosModalView();
    el.supportModal.classList.add('hidden');
    el.reportModal.classList.add('hidden');
  });

  el.factionFilters.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.faction = btn.dataset.faction;
    state.spec = 'all';
    el.factionFilters.querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
    renderSpecFilters();
    renderCatalog();
  });

  el.classFilters.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.clase = btn.dataset.class;
    state.spec = 'all';
    renderClassFilters();
    renderCatalog();
  });

  el.specFilters?.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.spec = btn.dataset.subval || 'all';
    renderSpecFilters();
    renderCatalog();
  });

  el.searchInput.addEventListener('input', e => {
    state.search = e.target.value.trim().toLowerCase();
    renderCatalog();
  });

  el.archiveToggleBtn?.addEventListener('click', () => {
    state.archiveExpanded = !state.archiveExpanded;
    renderCatalog();
    if (!state.archiveExpanded) {
      document.getElementById('archiveSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  el.brandBtn.addEventListener('click', () => closeToHome());
  el.openAoeBtn.addEventListener('click', () => {
    const aoe = GUIDES.find(g => g.id === 'trol-mago-aoe');
    if (aoe) openGuide(aoe);
  });

  el.openDungeonsBtn.addEventListener('click', () => openDungeonsView());

  document.querySelectorAll('.mobile-nav [data-mnav]').forEach(b => {
    b.addEventListener('click', () => {
      const k = b.dataset.mnav;
      if (k === 'home') closeToHome();
      else if (k === 'dungeons') openDungeonsView();
      else if (k === 'calc') openStandaloneCalc(state.activeGuide?.clase || 'Mago');
      else if (k === 'report') el.openReportBtn.click();
      else if (k === 'support') el.openSupportBtn.click();
    });
  });
  el.teaserDungeonsBtn.addEventListener('click', () => openDungeonsView());
  el.closeDungeonsBtn.addEventListener('click', () => closeToHome());
  el.dungeonFilters.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.dungeonFilter = btn.dataset.df;
    el.dungeonFilters.querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
    renderDungeons();
  });
  el.dungeonModal.addEventListener('click', e => {
    if (e.target === el.dungeonModal) closeDungeonModal();
  });

  const openHotfixes = () => {
    state.hotfixTab = '0';
    renderChangelog();
    el.changelogModal.classList.remove('hidden');
  };
  el.openHotfixBtn.addEventListener('click', openHotfixes);
  el.navHotfixBtn?.addEventListener('click', openHotfixes);
  el.closeChangelogBtn.addEventListener('click', () => el.changelogModal.classList.add('hidden'));
  el.changelogModal.addEventListener('click', e => {
    if (e.target === el.changelogModal) el.changelogModal.classList.add('hidden');
  });

  el.openMacrosBtn?.addEventListener('click', openMacrosModalView);
  el.heroMacrosBtn?.addEventListener('click', openMacrosModalView);
  el.closeMacrosBtn?.addEventListener('click', closeMacrosModalView);
  el.macrosModal?.addEventListener('click', e => {
    if (e.target === el.macrosModal) closeMacrosModalView();
  });
  el.macroLangTabs?.addEventListener('click', e => {
    const btn = e.target.closest('[data-mlang]');
    if (!btn) return;
    state.macroLang = btn.dataset.mlang;
    el.macroLangTabs.querySelectorAll('[data-mlang]').forEach(b => b.classList.toggle('active', b === btn));
    renderUniversalMacrosModal();
  });

  el.openCalcBtn.addEventListener('click', () => openStandaloneCalc(state.activeGuide?.clase || 'Mago'));
  el.closeCalcBtn.addEventListener('click', () => closeToHome());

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

  el.backBtn.addEventListener('click', () => closeToHome());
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

function hideWowTooltip() {
  if (el.wowTooltip) el.wowTooltip.classList.add('hidden');
}

function positionWowTooltip(clientX, clientY) {
  const tt = el.wowTooltip;
  if (!tt || tt.classList.contains('hidden')) return;
  const pad = 14;
  const w = tt.offsetWidth || 320;
  const h = tt.offsetHeight || 120;
  let x = clientX + pad;
  let y = clientY + pad;
  if (x + w > window.innerWidth - 10) x = Math.max(10, clientX - w - pad);
  if (y + h > window.innerHeight - 10) y = Math.max(10, clientY - h - pad);
  tt.style.left = `${x}px`;
  tt.style.top = `${y}px`;
}

function resolveTooltipData(target) {
  const explicit = target.closest('[data-tt-name]');
  if (explicit) {
    return {
      name: explicit.dataset.ttName,
      meta: explicit.dataset.ttMeta || '',
      icon: explicit.dataset.ttIcon || '',
      desc: explicit.dataset.ttDesc || ''
    };
  }
  const chip = target.closest('.spell-chip, .inline-ic');
  if (!chip) return null;
  const rawName = chip.textContent.trim().toLowerCase();
  if (!rawName) return null;
  const activeCls = state.activeGuide?.clase;
  if (activeCls && TALENT_TOOLTIPS_BY_CLASS.has(`${activeCls}::${rawName}`)) {
    return TALENT_TOOLTIPS_BY_CLASS.get(`${activeCls}::${rawName}`);
  }
  return TALENT_TOOLTIPS_ANY.get(rawName) || null;
}

function bindGlobalTooltips() {
  const showTip = (info, clientX, clientY) => {
    el.wowTooltip.innerHTML = `
      <div class="wow-tt-head">
        ${info.icon ? `<img class="wow-tt-icon" src="${info.icon}" alt="" />` : ''}
        <div>
          <div class="wow-tt-name">${info.name}</div>
          ${info.meta ? `<div class="wow-tt-meta">${info.meta}</div>` : ''}
        </div>
      </div>
      <div class="wow-tt-desc">${info.desc}</div>
    `;
    el.wowTooltip.classList.remove('hidden');
    positionWowTooltip(clientX, clientY);
  };

  document.addEventListener('mouseover', e => {
    const info = resolveTooltipData(e.target);
    if (info) showTip(info, e.clientX, e.clientY);
  });

  document.addEventListener('mousemove', e => {
    if (!el.wowTooltip.classList.contains('hidden')) {
      positionWowTooltip(e.clientX, e.clientY);
    }
  });

  document.addEventListener('click', e => {
    const chip = e.target.closest('.spell-chip.has-tt, .inline-ic.has-tt');
    if (chip) {
      const info = resolveTooltipData(chip);
      if (info) {
        const rect = chip.getBoundingClientRect();
        showTip(info, rect.left + rect.width / 2, rect.bottom + 8);
        return;
      }
    }
    if (!e.target.closest('.tal-node')) hideWowTooltip();
  });

  document.addEventListener('mouseout', e => {
    const trigger = e.target.closest('[data-tt-name], .spell-chip, .inline-ic');
    if (trigger && (!e.relatedTarget || !trigger.contains(e.relatedTarget))) {
      hideWowTooltip();
    }
  });
}

function openLightbox(src) {
  el.modalImg.src = src;
  el.lightbox.classList.remove('hidden');
}

function openDungeonsView(fromPop = false) {
  if (state.tocObserver) { state.tocObserver.disconnect(); state.tocObserver = null; }
  delete document.body.dataset.themeClass;
  syncNavActive('dungeons');
  el.detailIframe.src = '';
  if (!fromPop && location.hash !== '#mazmorras') {
    history.pushState(null, '', '#mazmorras');
  }
  el.catalogView.classList.add('hidden');
  el.detailView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.dungeonsView.classList.remove('hidden');
  renderDungeons();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderDungeons() {
  const list = DUNGEONS.filter(d => {
    if (state.dungeonFilter === 'new') return d.isNew;
    if (state.dungeonFilter !== 'all') return d.faction === state.dungeonFilter;
    return true;
  });

  el.dungeonsGrid.innerHTML = list.map(d => `
    <button class="lib-card" style="--cls-color:${d.faction === 'Horda' ? '#ff6b6b' : '#4dabf7'}" data-dungeon="${d.id}" type="button">
      <div>
        <div class="lib-top">
          <span class="fac-pill ${d.faction}">#${d.num} · ${d.faction}</span>
          <div class="lib-badges">
            <span>Nv. ${d.level}</span>
            ${d.isNew ? '<span class="badge-new">Nueva Forever</span>' : ''}
            ${d.maps?.length ? `<span>Mapas (${d.maps.length})</span>` : ''}
            ${d.youtubeId ? `<span>▶ ${d.isShort ? 'Short' : 'Video'}</span>` : ''}
          </div>
        </div>
        <h3 class="lib-title">${d.title}</h3>
        <p class="lib-sub">${d.summary}</p>
      </div>
      <div class="lib-foot">
        <span style="color:var(--muted)">${d.steps.length} pasos · ${d.english}</span>
        <span>Ver prequests →</span>
      </div>
    </button>
  `).join('');

  el.dungeonsGrid.querySelectorAll('[data-dungeon]').forEach(btn => {
    btn.addEventListener('click', () => {
      const d = DUNGEONS.find(x => x.id === btn.dataset.dungeon);
      if (d) openDungeonModal(d);
    });
  });

  el.upcomingDungeonsTable.innerHTML = `
    <table>
      <thead>
        <tr><th>Mazmorra</th><th>Llave / Requisito</th><th>Dónde se consigue</th><th>Nivel mín.</th></tr>
      </thead>
      <tbody>
        ${DUNGEON_KEYS.map(u => `
          <tr>
            <td><strong>${u.dungeon}</strong></td>
            <td>${u.key}</td>
            <td>${u.how}</td>
            <td>${u.min}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function openDungeonModal(d) {
  const ytHref = d.youtubeId
    ? (d.isShort ? `https://www.youtube.com/shorts/${d.youtubeId}` : `https://www.youtube.com/watch?v=${d.youtubeId}`)
    : null;
  el.dungeonModalCard.innerHTML = `
    <div class="report-head">
      <div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px">
          <span class="fac-pill ${d.faction}">Guía ${d.num} · ${d.faction}</span>
          <span class="pill-subtle">Nivel ${d.level}${d.minLevel ? ` (mín. ${d.minLevel})` : ''}</span>
          ${d.isNew ? '<span class="badge-new">Exclusiva de WoW Forever</span>' : ''}
        </div>
        <h3>${d.title} <span style="font-weight:500;color:var(--muted);font-size:15px">(${d.english})</span></h3>
      </div>
      <button id="closeDungeonModalBtn" class="link-btn" type="button">Cerrar ✕</button>
    </div>
    <p class="report-sub">${d.summary}</p>
    ${d.youtubeId ? `
      <div class="dungeon-video-wrap">
        <div class="video-frame ${d.isShort ? 'short' : ''}">
          <iframe src="https://www.youtube.com/embed/${d.youtubeId}" title="${d.title}" frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
        <a class="link-btn" href="${ytHref}" target="_blank" rel="noopener">Abrir ${d.isShort ? 'YouTube Short' : 'video'} en YouTube ↗</a>
      </div>
    ` : ''}
    <div class="dungeon-meta-box">
      <div><strong>Zona y entrada:</strong> ${d.zone}</div>
      <div><strong>Llave / Prerrequisito:</strong> ${d.prereq}</div>
    </div>
    ${d.maps?.length ? `
      <div class="dungeon-maps-head">Mapas y ubicaciones de referencia (toca para ampliar)</div>
      <div class="dungeon-maps-grid">
        ${d.maps.map(m => `<div class="map-card" data-src="${m.src}"><img src="${m.src}" alt="${m.title}" loading="lazy" /><span>${m.title}</span></div>`).join('')}
      </div>
    ` : ''}
    <div class="dungeon-steps">
      ${d.steps.map((s, idx) => `
        <div class="d-step">
          <span class="d-step-num">${idx + 1}</span>
          <div class="d-step-body">
            <strong>${s.where} · ${s.npc}</strong>
            <p>${s.text}</p>
          </div>
        </div>
      `).join('')}
    </div>
    <div class="dungeon-meta-box">
      <div><strong>Premios destacados:</strong> ${d.rewards}</div>
      <div><strong>Consejo rápido:</strong> ${d.tip}</div>
    </div>
  `;
  el.dungeonModalCard.querySelector('#closeDungeonModalBtn').addEventListener('click', closeDungeonModal);
  el.dungeonModalCard.querySelectorAll('.map-card').forEach(c => {
    c.addEventListener('click', () => openLightbox(c.dataset.src));
  });
  el.dungeonModal.classList.remove('hidden');
}

function openStandaloneCalc(selectedClass = 'Mago', initialCode = null, selectedPreset = null, fromPop = false) {
  state.calcClass = selectedClass;
  delete document.body.dataset.themeClass;
  document.body.dataset.themeClass = selectedClass;
  syncNavActive('calc');
  const hashBase = initialCode
    ? `#calculadora?c=${encodeURIComponent(selectedClass)}&b=${initialCode}`
    : `#calculadora?c=${encodeURIComponent(selectedClass)}`;
  if (!fromPop && location.hash !== hashBase) {
    history.pushState(null, '', hashBase);
  }
  el.catalogView.classList.add('hidden');
  el.detailView.classList.add('hidden');
  el.dungeonsView.classList.add('hidden');
  el.calcView.classList.remove('hidden');

  const classes = Object.keys(TREE_REGISTRY);
  el.calcClassSwitch.innerHTML = classes.map(c => {
    const dot = `<span class="cls-dot" style="background:${CLASS_COLORS[c]}"></span>`;
    return `<button class="chip ${c === selectedClass ? 'active' : ''}" data-calc-cls="${c}" type="button">${dot}${c}</button>`;
  }).join('');
  el.calcClassSwitch.querySelectorAll('[data-calc-cls]').forEach(btn => {
    btn.addEventListener('click', () => openStandaloneCalc(btn.dataset.calcCls, null, null));
  });

  const entry = TREE_REGISTRY[selectedClass] || TREE_REGISTRY.Mago;
  const presetKeys = Object.keys(entry.presets || {});
  const activePresetKey = (selectedPreset && entry.presets[selectedPreset]) ? selectedPreset : entry.defaultPreset;

  if (presetKeys.length > 1) {
    el.calcPresetSwitch.classList.remove('hidden');
    el.calcPresetSwitch.innerHTML = presetKeys.map(pk => {
      const lbl = (entry.labels && entry.labels[pk]) || pk;
      return `<button class="chip ${pk === activePresetKey ? 'active' : ''}" data-calc-preset="${pk}" type="button">Build: ${lbl}</button>`;
    }).join('');
    el.calcPresetSwitch.querySelectorAll('[data-calc-preset]').forEach(btn => {
      btn.addEventListener('click', () => openStandaloneCalc(selectedClass, null, btn.dataset.calcPreset));
    });
  } else {
    el.calcPresetSwitch.classList.add('hidden');
    el.calcPresetSwitch.innerHTML = '';
  }

  const preset = activePresetKey ? entry.presets[activePresetKey] : null;
  renderTalentCalculator(el.standaloneCalcBody, entry.tree, preset, {
    className: selectedClass,
    initialCode,
    onChange: code => {
      history.replaceState(null, '', `#calculadora?c=${encodeURIComponent(selectedClass)}&b=${code}`);
    },
    onShare: (url, hash) => {
      history.replaceState(null, '', `#${hash}`);
      navigator.clipboard.writeText(url);
    }
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeToHome(fromPop = false) {
  state.activeGuide = null;
  if (state.tocObserver) { state.tocObserver.disconnect(); state.tocObserver = null; }
  delete document.body.dataset.themeClass;
  syncNavActive('home');
  hideWowTooltip();
  el.detailIframe.src = '';
  if (!fromPop && location.hash) {
    history.pushState(null, '', location.pathname);
  }
  el.detailView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.dungeonsView.classList.add('hidden');
  el.catalogView.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function matches(g) {
  if (state.faction !== 'all' && g.faction !== state.faction) return false;
  if (state.clase !== 'all' && g.clase !== state.clase) return false;
  if (state.spec !== 'all') {
    const [mode, val] = state.spec.split(':');
    if (mode && val && g[mode] !== val) return false;
  }
  if (state.search) {
    const hay = `${g.title} ${g.clase} ${g.raza} ${g.spec || ''} ${g.faction} ${g.summary}`.toLowerCase();
    if (!hay.includes(state.search)) return false;
  }
  return true;
}

function bindYtThumbFallbacks(root) {
  if (!root) return;
  const tiers = ['maxresdefault', 'sddefault', 'hqdefault'];
  root.querySelectorAll('img[data-yt-id]').forEach(img => {
    const id = img.dataset.ytId;
    let idx = 0;
    const tryNext = () => {
      idx += 1;
      if (idx < tiers.length) {
        img.src = `https://i.ytimg.com/vi/${id}/${tiers[idx]}.jpg`;
      }
    };
    img.addEventListener('error', tryNext);
    img.addEventListener('load', () => {
      if (img.naturalWidth > 0 && img.naturalWidth <= 120 && idx < tiers.length - 1) {
        tryNext();
      }
    });
    if (img.complete && img.naturalWidth <= 120) {
      tryNext();
    }
  });
}

function trackEvent(path, title) {
  if (window.goatcounter && typeof window.goatcounter.count === 'function') {
    window.goatcounter.count({ path, title: title || path, event: true });
  }
}

function bindVideoPlayButtons(root) {
  if (!root) return;
  root.querySelectorAll('.play').forEach(btn => {
    btn.addEventListener('click', () => {
      const frame = btn.closest('.frame');
      const yt = frame.dataset.yt;
      trackEvent(`video/${yt}`, btn.getAttribute('aria-label') || `Video ${yt}`);
      frame.innerHTML = `<iframe src="https://www.youtube.com/embed/${yt}?autoplay=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    });
  });
}

function renderCatalog() {
  const showFeatured = state.faction !== 'Alianza' && (state.clase === 'all' || state.clase === 'Mago') && !state.search;
  el.featuredSection.classList.toggle('hidden', !showFeatured);

  const filtered = GUIDES.filter(matches);
  const rawVideos = filtered.filter(g => g.youtubeId);

  // Agrupar videos únicos por youtubeId para no repetir tarjetas cuando un video cubre varias razas
  const videoMap = new Map();
  for (const g of rawVideos) {
    if (!videoMap.has(g.youtubeId)) videoMap.set(g.youtubeId, { youtubeId: g.youtubeId, lead: g, guides: [] });
    videoMap.get(g.youtubeId).guides.push(g);
  }
  const macroMatch = state.clase === 'all' && state.faction === 'all' && (!state.search || 'macros obligatorias es en copiar'.includes(state.search));
  if (macroMatch) {
    videoMap.set(MACROS_VIDEO_ID, {
      youtubeId: MACROS_VIDEO_ID,
      isMacros: true,
      lead: {
        id: 'macros-modal',
        title: 'Las 5 Macros Obligatorias de WoW Forever (ES / EN)',
        clase: 'Macros',
        raza: 'Todas las clases',
        spec: 'Copiar 1-clic ES/EN',
        faction: 'Universal',
        updated: '20 dic 2026',
        youtubeId: MACROS_VIDEO_ID,
        summary: 'Por qué fallan tus macros al copiarlas en inglés o español: mira el video completo y abre el panel interactivo para copiar las 5 macros listas para tu cliente.'
      },
      guides: []
    });
  }
  const videoGroups = [...videoMap.values()].sort((a, b) => {
    const ia = VIDEO_ORDER_PRIORITY.indexOf(a.youtubeId);
    const ib = VIDEO_ORDER_PRIORITY.indexOf(b.youtubeId);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    return 0;
  });

  const latestGroup = videoGroups.find(v => !v.isMacros && v.lead.isNewVideo) || videoGroups.find(v => !v.isMacros);
  const latestVideo = latestGroup ? latestGroup.lead : null;
  const showPromo = Boolean(latestGroup && videoGroups.length > 0 && !state.search);

  document.getElementById('videoSection').classList.toggle('hidden', videoGroups.length === 0);

  if (el.newVideoPromo) {
    if (showPromo) {
      const color = CLASS_COLORS[latestVideo.clase] || '#e6b84c';
      const promoButtons = latestGroup.guides.length > 1
        ? latestGroup.guides.map(gg => `<button class="cta" data-open="${gg.id}" type="button">${gg.raza} (${gg.faction}) →</button>`).join('')
        : `<button class="cta" data-open="${latestVideo.id}" type="button">Abrir guía maestra →</button>`;
      el.newVideoPromo.classList.remove('hidden');
      el.newVideoPromo.innerHTML = `
        <article class="new-video-promo">
          <div class="frame" data-yt="${latestVideo.youtubeId}">
            <span class="video-new-pill">🔥 Nuevo video</span>
            <img src="https://i.ytimg.com/vi/${latestVideo.youtubeId}/maxresdefault.jpg" data-yt-id="${latestVideo.youtubeId}" alt="${latestVideo.title}" />
            <button class="play" type="button" aria-label="Reproducir ${latestVideo.title}"><span>▶</span></button>
          </div>
          <div class="new-video-copy">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="eyebrow" style="color:var(--gold-bright)">★ Recién subido · ${latestVideo.updated}</span>
              <span class="eyebrow" style="color:${color}">${latestVideo.clase} · ${latestVideo.spec || ''}</span>
            </div>
            <h3>${latestVideo.title}</h3>
            <p>${latestVideo.summary}</p>
            <div class="new-video-actions">
              ${promoButtons}
              <a class="link-btn" href="https://www.youtube.com/watch?v=${latestVideo.youtubeId}" target="_blank" rel="noopener">▶ Ver en YouTube</a>
              ${latestVideo.tiktokUrl ? `<a class="link-btn" href="${latestVideo.tiktokUrl}" target="_blank" rel="noopener">♪ TikTok</a>` : ''}
            </div>
          </div>
        </article>
      `;
      bindYtThumbFallbacks(el.newVideoPromo);
      bindVideoPlayButtons(el.newVideoPromo);
    } else {
      el.newVideoPromo.classList.add('hidden');
      el.newVideoPromo.innerHTML = '';
    }
  }

  el.videoGrid.innerHTML = videoGroups.map(vg => {
    const g = vg.lead;
    const color = vg.isMacros ? '#f5b942' : (CLASS_COLORS[g.clase] || '#e6b84c');
    const isNew = latestVideo && vg.youtubeId === latestVideo.youtubeId;
    const thumb = `https://i.ytimg.com/vi/${vg.youtubeId}/maxresdefault.jpg`;
    const badgesHtml = vg.isMacros
      ? `<span class="fac-pill" style="background:rgba(245,185,66,0.18);color:#ffd97d;border:1px solid rgba(245,185,66,0.4)">Universal</span><span class="eyebrow" style="color:${color}">ES / EN · 1-Clic</span>`
      : vg.guides.length > 1
        ? `<span class="fac-pill" style="background:rgba(255,255,255,0.08);color:#fff;border:1px solid rgba(255,255,255,0.2)">${vg.guides.length} guías</span><span class="eyebrow" style="color:${color}">${g.clase} · ${g.spec || ''}</span>`
        : `<span class="fac-pill ${g.faction}">${g.faction}</span><span class="eyebrow" style="color:${color}">${g.raza} · ${g.clase}</span>`;
    const actionHtml = vg.isMacros
      ? `<button class="btn-glass" data-open-macros="1" type="button">Abrir panel Macros ES/EN →</button>`
      : vg.guides.length > 1
        ? `<div class="work-multi-links">${vg.guides.map(gg => `<button class="btn-glass" data-open="${gg.id}" type="button">${gg.raza} →</button>`).join('')}</div>`
        : `<button class="btn-glass" data-open="${g.id}" type="button">Abrir guía maestra →</button>`;
    return `
      <article class="work-card">
        <div class="frame" data-yt="${vg.youtubeId}">
          ${isNew ? '<span class="video-new-pill">★ Nuevo</span>' : (vg.isMacros ? '<span class="video-new-pill">⌨ Macros</span>' : '')}
          <img src="${thumb}" data-yt-id="${vg.youtubeId}" alt="${g.title}" loading="lazy" />
          <button class="play" type="button" aria-label="Reproducir ${g.title}"><span>▶</span></button>
        </div>
        <div class="work-body">
          <div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap">
              ${badgesHtml}
            </div>
            <h3>${g.title}</h3>
            <p>${g.summary}</p>
          </div>
          <div class="work-foot">
            <span style="font-size:12px;color:var(--muted)">Rev. ${g.updated}</span>
            ${actionHtml}
          </div>
        </div>
      </article>
    `;
  }).join('');

  bindYtThumbFallbacks(el.videoGrid);
  bindVideoPlayButtons(el.videoGrid);
  el.videoGrid.querySelectorAll('[data-open-macros]').forEach(btn => {
    btn.addEventListener('click', openMacrosModalView);
  });

  const renderLibCard = g => {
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
          <div>
            <span class="spec-pill" style="--cls-color:${color}">${g.raza}</span>
            ${g.spec ? `<span class="spec-pill" style="--cls-color:${color}">${g.spec}</span>` : ''}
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
  };

  const isFiltered = state.faction !== 'all' || state.clase !== 'all' || state.spec !== 'all' || Boolean(state.search);
  const PREVIEW_LIMIT = mobileMQ.matches ? 4 : 6;
  const canCollapse = !isFiltered && filtered.length > PREVIEW_LIMIT;
  const visibleArchive = (canCollapse && !state.archiveExpanded) ? filtered.slice(0, PREVIEW_LIMIT) : filtered;

  if (el.archiveToggleWrap && el.archiveToggleBtn) {
    el.archiveToggleWrap.classList.toggle('hidden', !canCollapse);
    if (canCollapse) {
      el.archiveToggleBtn.textContent = state.archiveExpanded
        ? 'Mostrar menos guías ↑'
        : `Ver todas las ${filtered.length} guías (${filtered.length - PREVIEW_LIMIT} más) ↓`;
    }
  }

  if (state.clase !== 'all' && filtered.length > 0) {
    const bySpec = new Map();
    for (const g of filtered) {
      const key = g.spec || 'General (1–60)';
      if (!bySpec.has(key)) bySpec.set(key, []);
      bySpec.get(key).push(g);
    }
    const color = CLASS_COLORS[state.clase] || '#e6b84c';
    el.archiveGrid.className = 'library-grouped';
    el.archiveGrid.innerHTML = [...bySpec.entries()].map(([specName, list]) => `
      <div class="class-subsec-group" style="--cls-color:${color}">
        <div class="class-subsec-head">
          <h3>${state.clase} · ${specName}</h3>
          <span>${list.length} ${list.length === 1 ? 'guía' : 'guías separadas'}</span>
        </div>
        <div class="library-grid">${list.map(renderLibCard).join('')}</div>
      </div>
    `).join('');
  } else {
    el.archiveGrid.className = 'library-grid';
    el.archiveGrid.innerHTML = visibleArchive.map(renderLibCard).join('') || `<p class="sub">No hay guías que coincidan con tu búsqueda.</p>`;
  }

  document.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = GUIDES.find(x => x.id === btn.dataset.open);
      if (g) openGuide(g);
    });
  });
}

function openGuide(guide, fromPop = false) {
  state.activeGuide = guide;
  state.activeTab = 'completa';
  document.body.dataset.themeClass = guide.clase;
  syncNavActive('guide');
  const nextHash = `#guia=${guide.id}`;
  if (!fromPop && location.hash !== nextHash) {
    history.pushState(null, '', nextHash);
  }

  el.catalogView.classList.add('hidden');
  el.calcView.classList.add('hidden');
  el.dungeonsView.classList.add('hidden');
  el.detailView.classList.remove('hidden');

  const bg = CLASS_BG[guide.clase] || 'assets/arte/masthead.jpg';
  const siblings = GUIDES.filter(x => x.clase === guide.clase);
  const siblingBar = siblings.length > 1
    ? `<div class="hero-sibling-bar">
        <span class="hero-sibling-label">Ramas y razas de ${guide.clase}:</span>
        ${siblings.map(s => `<button class="sib-pill ${s.id === guide.id ? 'active' : ''}" data-sib-open="${s.id}" type="button">${s.raza} · ${s.spec || ''}</button>`).join('')}
      </div>`
    : '';
  el.detailHero.innerHTML = `
    <div class="guide-hero-bg" style="background-image:url('${bg}')"></div>
    <div class="guide-hero-inner">
      <div class="guide-meta-pills">
        <span class="fac-pill ${guide.faction}">${guide.faction}</span>
        <span class="cls-badge"><span class="cls-dot" style="background:var(--theme-accent)"></span>${guide.raza} · ${guide.clase}</span>
        ${guide.spec ? `<span class="pill-subtle">${guide.spec}</span>` : ''}
        <span class="pill-subtle">Actualizada: ${guide.updated}</span>
      </div>
      <h2>${guide.title}</h2>
      <p>${guide.summary}</p>
      ${siblingBar}
    </div>
  `;
  el.detailHero.querySelectorAll('[data-sib-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = GUIDES.find(x => x.id === btn.dataset.sibOpen);
      if (target && target.id !== guide.id) openGuide(target);
    });
  });

  if (guide.youtubeId) {
    el.detailVideoWrap.classList.remove('hidden');
    el.detailIframe.src = `https://www.youtube.com/embed/${guide.youtubeId}`;
    let extraBar = document.getElementById('detailVideoLinks');
    if (!extraBar) {
      extraBar = document.createElement('div');
      extraBar.id = 'detailVideoLinks';
      extraBar.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;align-items:center;';
      el.detailVideoWrap.appendChild(extraBar);
    }
    extraBar.innerHTML = [
      `<a class="link-btn" href="https://www.youtube.com/watch?v=${guide.youtubeId}" target="_blank" rel="noopener">▶ Abrir en YouTube</a>`,
      guide.tiktokUrl ? `<a class="link-btn" href="${guide.tiktokUrl}" target="_blank" rel="noopener">♪ Ver en TikTok</a>` : ''
    ].filter(Boolean).join('');
  } else {
    el.detailVideoWrap.classList.add('hidden');
    el.detailIframe.src = '';
    const extraBar = document.getElementById('detailVideoLinks');
    if (extraBar) extraBar.innerHTML = '';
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
  if (richHtml.includes('inline-ic') || richHtml.includes('cell-ic')) return richHtml;
  return enrichSpells(richHtml);
}

function copyMacroText(text, btn, lang = 'es') {
  const done = () => {
    btn.classList.add('copied');
    btn.textContent = lang === 'en' ? '✓ Copied!' : '✓ ¡Copiada!';
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.textContent = lang === 'en' ? '📋 Copy macro' : '📋 Copiar macro';
    }, 1500);
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      done();
    });
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    done();
  }
}

function renderMacroBoxHtml(title, codeEs, codeEnOpt = null, activeLang = 'es') {
  const codeEn = codeEnOpt || translateMacroToEnglish(codeEs);
  const encEs = encodeURIComponent(codeEs);
  const encEn = encodeURIComponent(codeEn);
  const shown = activeLang === 'en' ? codeEn : codeEs;
  const copyLabel = activeLang === 'en' ? '📋 Copy macro' : '📋 Copiar macro';
  return `
    <div class="macro-box" data-es="${encEs}" data-en="${encEn}" data-lang="${activeLang}">
      <div class="macro-head">
        <strong>${title}</strong>
        <div class="macro-actions">
          <div class="macro-lang-switch" role="group" aria-label="Idioma del cliente">
            <button class="macro-lang-btn ${activeLang === 'es' ? 'active' : ''}" data-set-lang="es" type="button">ES</button>
            <button class="macro-lang-btn ${activeLang === 'en' ? 'active' : ''}" data-set-lang="en" type="button">EN</button>
          </div>
          <button class="btn-glass macro-copy-btn" type="button">${copyLabel}</button>
        </div>
      </div>
      <pre>${shown}</pre>
    </div>
  `;
}

function bindMacroBoxes(rootEl) {
  if (!rootEl) return;
  rootEl.querySelectorAll('.macro-box').forEach(box => {
    const pre = box.querySelector('pre');
    const copyBtn = box.querySelector('.macro-copy-btn');
    box.querySelectorAll('[data-set-lang]').forEach(langBtn => {
      langBtn.addEventListener('click', () => {
        const lang = langBtn.dataset.setLang;
        box.dataset.lang = lang;
        box.querySelectorAll('[data-set-lang]').forEach(b => b.classList.toggle('active', b === langBtn));
        pre.textContent = decodeURIComponent(lang === 'en' ? box.dataset.en : box.dataset.es);
        if (!copyBtn.classList.contains('copied')) {
          copyBtn.textContent = lang === 'en' ? '📋 Copy macro' : '📋 Copiar macro';
        }
      });
    });
    copyBtn?.addEventListener('click', () => {
      const lang = box.dataset.lang || 'es';
      const code = decodeURIComponent(lang === 'en' ? box.dataset.en : box.dataset.es);
      copyMacroText(code, copyBtn, lang);
    });
  });
}

function renderUniversalMacrosModal() {
  if (!el.macrosModalBody) return;
  const lang = state.macroLang || 'es';
  el.macrosModalBody.innerHTML = UNIVERSAL_MACROS.map(m => `
    <div class="macro-univ-card">
      <span class="macro-univ-badge">${m.badge}</span>
      <h4>${m.title}</h4>
      <p class="macro-univ-why">${m.why}</p>
      ${m.variants.map(v => renderMacroBoxHtml(v.label, v.es, v.en, lang)).join('')}
    </div>
  `).join('');
  bindMacroBoxes(el.macrosModalBody);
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

      if (/^(#showtooltip|\/cast|\/pet|\/startattack|\/stop|\/cancelaura|\/use|\/target)/.test(p)) {
        const codeLines = [];
        while (i < lineBuf.length && /^(#showtooltip|\/cast|\/pet|\/startattack|\/stop|\/cancelaura|\/use|\/target)/.test(lineBuf[i].plain.trim())) {
          codeLines.push(lineBuf[i].plain.trim());
          i++;
        }
        const code = codeLines.join('\n');
        out.push(renderMacroBoxHtml('Macro lista para copiar', code));
        continue;
      }

      if ((item.bold && item.sz >= 9.5 && p.length < 75 && !/[.:]$/.test(p)) || /^Macro\s+\d+\s+[—-]/.test(p)) {
        out.push(`<h4>${maybeEnrich(item.rich)}</h4>`);
        i++;
        continue;
      }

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

function markInteractiveChips() {
  el.detailBody.querySelectorAll('.spell-chip, .inline-ic').forEach(chip => {
    if (resolveTooltipData(chip)) chip.classList.add('has-tt');
  });
}

async function renderTabBody(guide) {
  const tab = state.activeTab;
  const sidebarEl = document.querySelector('.guide-sidebar');

  if (tab === 'completa') {
    sidebarEl.classList.remove('hidden');
    el.detailBody.innerHTML = `<p style="color:var(--muted)">Cargando guía maestra completa...</p>`;
    try {
      const res = await fetch(`data/guides-full/${guide.id}.json?v=20261222a`);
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
      markInteractiveChips();
      bindMacroBoxes(el.detailBody);
      el.detailBody.querySelectorAll('.map-card').forEach(c => c.addEventListener('click', () => openLightbox(c.dataset.src)));
      setupTocSpy();
    } catch {
      el.detailBody.innerHTML = `<p>${enrichSpells(guide.summary)}</p>`;
      markInteractiveChips();
    }
  } else {
    sidebarEl.classList.add('hidden');
    if (tab === 'talentos') {
      el.detailBody.innerHTML = `<div id="guideCalcSlot"></div>`;
      const entry = TREE_REGISTRY[guide.clase];
      if (entry) {
        const order = entry.presets[guide.talentPreset] || (entry.defaultPreset ? entry.presets[entry.defaultPreset] : null);
        renderTalentCalculator(document.getElementById('guideCalcSlot'), entry.tree, order, {
          className: guide.clase,
          onShare: url => navigator.clipboard.writeText(url)
        });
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
          <h3>Macros listas para copiar (Español / English)</h3>
          ${guide.macros.map(m => renderMacroBoxHtml(m.name, m.code)).join('')}
        </section>
      `;
      bindMacroBoxes(el.detailBody);
    }
  }
}

init();
