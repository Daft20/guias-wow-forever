import { TREE_NAME_EN, TALENT_EN } from './data/talents-en.js?v=20261224b';

function escAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function resolveIconFile(icon) {
  if (!icon) return 'inv_misc_questionmark.jpg';
  return icon.includes('.') ? icon : `${icon}.png`;
}

function resolveAssetPath(val, fallback = 'inv_misc_questionmark.jpg') {
  if (!val) return `assets/talentos/${fallback}`;
  if (val.startsWith('assets/')) return val;
  return `assets/talentos/${resolveIconFile(val)}`;
}

function getClassLabel(className, isEn) {
  if (!isEn) return className;
  const map = {
    Mago: 'Mage', Guerrero: 'Warrior', Cazador: 'Hunter', Paladín: 'Paladin',
    Brujo: 'Warlock', Chamán: 'Shaman', Druida: 'Druid', Sacerdote: 'Priest', Pícaro: 'Rogue'
  };
  return map[className] || className;
}

function makeTalentHelpers(className, isEn) {
  const getTreeName = (n) => (isEn ? (TREE_NAME_EN[n] || n) : n);
  const getTalInfo = (tal, treeName) => {
    const [, , max, esName, , esDesc] = tal;
    if (!isEn) {
      return { name: esName, desc: esDesc || `Talento de ${treeName} (rango máx. ${max}).` };
    }
    const found = TALENT_EN[`${className}::${esName}`] || TALENT_EN[esName];
    return {
      name: found ? found.name : esName,
      desc: found ? found.desc : (esDesc || `${getTreeName(treeName)} talent (max rank ${max}).`)
    };
  };
  return { getTreeName, getTalInfo };
}

function formatLvlSpan(startLv, endLv, isEn, compact = false) {
  if (compact) {
    return startLv === endLv
      ? `${isEn ? 'L' : 'Nv.'}${startLv}`
      : `${isEn ? 'L' : 'Nv.'}${startLv}–${endLv}`;
  }
  return startLv === endLv
    ? `${isEn ? 'LVL' : 'NV.'} ${startLv}`
    : `${isEn ? 'LVL' : 'NV.'} ${startLv}–${endLv}`;
}

function buildPresetTimeline(trees, presetOrder, getTalInfo, getTreeName) {
  const byLevel = new Map();
  const milestones = [];
  const nodeRanges = new Map();
  if (!presetOrder || !presetOrder.length) {
    return { byLevel, milestones, nodeLevelLabels: new Map() };
  }

  const runningRanks = trees.map(() => ({}));
  let curLv = 10;

  for (const [tIdx, row, col, pts] of presetOrder) {
    const tree = trees[tIdx];
    if (!tree) continue;
    const tal = tree.tal.find(t => t[0] === row && t[1] === col);
    if (!tal) continue;
    const [, , maxRank, , icon] = tal;
    const { name, desc } = getTalInfo(tal, tree.nombre);
    const treeName = getTreeName(tree.nombre);
    const iconSrc = resolveAssetPath(icon);
    const key = `${tIdx}:${row}-${col}`;
    const startLv = curLv;
    const startRank = (runningRanks[tIdx][`${row}-${col}`] || 0) + 1;

    let added = 0;
    for (let p = 0; p < pts && curLv <= 60; p++) {
      const nextRank = Math.min(maxRank, (runningRanks[tIdx][`${row}-${col}`] || 0) + 1);
      runningRanks[tIdx][`${row}-${col}`] = nextRank;
      const isCapstone = (maxRank === 1) || (row >= 4 && nextRank === maxRank);
      byLevel.set(curLv, {
        level: curLv,
        pointIndex: curLv - 9,
        tIdx,
        treeName,
        row,
        col,
        rankAtLevel: nextRank,
        maxRank,
        name,
        desc,
        iconSrc,
        isCapstone
      });
      curLv++;
      added++;
    }
    if (added > 0) {
      const endLv = curLv - 1;
      const endRank = runningRanks[tIdx][`${row}-${col}`];
      const isCapstone = (maxRank === 1) || (row >= 4 && endRank === maxRank);
      milestones.push({
        idx: milestones.length,
        startLv,
        endLv,
        tIdx,
        treeName,
        row,
        col,
        startRank,
        endRank,
        maxRank,
        ptsAdded: added,
        name,
        desc,
        iconSrc,
        isCapstone
      });
      if (!nodeRanges.has(key)) nodeRanges.set(key, []);
      nodeRanges.get(key).push(startLv === endLv ? `${startLv}` : `${startLv}–${endLv}`);
    }
  }

  const nodeLevelLabels = new Map();
  for (const [k, spans] of nodeRanges.entries()) {
    nodeLevelLabels.set(k, spans.join(','));
  }
  return { byLevel, milestones, nodeLevelLabels };
}

function renderSpotlightHtml(timeline, targetLevel, isEn, { forceShowLevel = false, showStartBtn = true } = {}) {
  const cur = timeline.byLevel.get(targetLevel);
  if (!cur) return '';
  const showFullHint = targetLevel === 60 && !forceShowLevel;
  if (showFullHint) {
    return `
      <div class="calc-now-banner is-overview">
        <div class="cnb-left">
          <span class="cnb-lvl-pill">${isEn ? 'LVL 60 · 51/51' : 'NV. 60 · 51/51'}</span>
          <div class="cnb-copy">
            <strong>${isEn ? 'Full Level 60 Build Loaded' : 'Build completa de Nivel 60 cargada'}</strong>
            <p>${isEn
              ? 'Type your exact level above or tap any step card below to see where every single point goes from 10 to 60.'
              : 'Escribe tu nivel exacto arriba o toca cualquier tarjeta abajo para ver dónde va cada punto del nivel 10 al 60.'}</p>
          </div>
        </div>
        ${showStartBtn ? `<button class="btn-glass cnb-next-btn" data-jump-lv="10" type="button">${isEn ? 'Step from Lvl 10 →' : 'Ver paso a paso (Nv. 10) →'}</button>` : ''}
      </div>
    `;
  }
  const prev = targetLevel > 10 ? timeline.byLevel.get(targetLevel - 1) : null;
  const next = targetLevel < 60 ? timeline.byLevel.get(targetLevel + 1) : null;
  const shortDesc = String(cur.desc || '').replace(/\s+/g, ' ').trim();
  const trimDesc = shortDesc.length > 175 ? `${shortDesc.slice(0, 172)}...` : shortDesc;
  return `
    <div class="calc-now-banner" data-tree-idx="${cur.tIdx}">
      <div class="cnb-left">
        <img class="cnb-ic" src="${escAttr(cur.iconSrc)}" alt="${escAttr(cur.name)}" />
        <div class="cnb-copy">
          <div class="cnb-kicker">
            <span class="cnb-lvl-pill">${isEn ? `LEVEL ${cur.level} POINT` : `PUNTO DEL NIVEL ${cur.level}`}</span>
            <span class="cnb-tree-pill t${cur.tIdx}">${escAttr(cur.treeName)}</span>
            <span class="cnb-rank-pill">${isEn ? 'Rank' : 'Rango'} ${cur.rankAtLevel}/${cur.maxRank}</span>
            ${cur.isCapstone ? `<span class="cnb-key-pill">★ ${isEn ? 'Key Pick' : 'Talento clave'}</span>` : ''}
          </div>
          <strong>${escAttr(cur.name)}</strong>
          <p>${escAttr(trimDesc)}</p>
        </div>
      </div>
      <div class="cnb-nav">
        ${prev ? `<button class="btn-glass cnb-step-btn" data-jump-lv="${prev.level}" type="button" title="${escAttr(prev.name)}">← ${isEn ? `L${prev.level}` : `Nv.${prev.level}`}</button>` : ''}
        ${next ? `<button class="btn-glass cnb-next-btn" data-jump-lv="${next.level}" type="button"><img src="${escAttr(next.iconSrc)}" alt="" /><span>${isEn ? `Next (L${next.level}):` : `Sig. (Nv.${next.level}):`} ${escAttr(next.name)} →</span></button>` : ''}
      </div>
    </div>
  `;
}

function renderRoadmapCardsHtml(timeline, targetLevel, isEn) {
  return `
    <div class="tal-roadmap-grid">
      ${timeline.milestones.map(step => {
        const statusCls = step.endLv < targetLevel
          ? 'is-done'
          : (step.startLv <= targetLevel && targetLevel <= step.endLv)
            ? 'is-current'
            : 'is-future';
        const rankTxt = step.startRank === step.endRank
          ? `${step.endRank}/${step.maxRank}`
          : `+${step.ptsAdded} → ${step.endRank}/${step.maxRank}`;
        const shortDesc = String(step.desc || '').replace(/\s+/g, ' ').trim();
        const descCut = shortDesc.length > 120 ? `${shortDesc.slice(0, 117)}...` : shortDesc;
        return `
          <button class="tal-step-card ${statusCls} ${step.isCapstone ? 'is-capstone' : ''}" data-tree-idx="${step.tIdx}" data-step-lv="${step.endLv}" type="button">
            <div class="tsc-top">
              <span class="tsc-lvl">${step.isCapstone ? '★ ' : ''}${formatLvlSpan(step.startLv, step.endLv, isEn)}</span>
              <span class="tsc-tree t${step.tIdx}">${escAttr(step.treeName)}</span>
            </div>
            <div class="tsc-main">
              <img src="${escAttr(step.iconSrc)}" alt="" loading="lazy" />
              <div class="tsc-copy">
                <div class="tsc-name-line">
                  <strong>${escAttr(step.name)}</strong>
                  <span class="tsc-rank">${rankTxt}</span>
                </div>
                <p>${escAttr(descCut)}</p>
              </div>
            </div>
          </button>
        `;
      }).join('')}
    </div>
  `;
}

export function encodeBuild(trees, state) {
  return trees.map((tree, tIdx) => {
    const sorted = [...tree.tal].sort((a, b) => (a[0] - b[0]) || (a[1] - b[1]));
    const digits = sorted.map(([r, c]) => String(Math.min(9, state[tIdx][`${r}-${c}`] || 0))).join('');
    return digits.replace(/0+$/, '') || '0';
  }).join('-');
}

export function decodeBuild(code, trees) {
  const state = trees.map(() => ({}));
  if (!code || typeof code !== 'string') return state;
  const parts = code.split('-');
  trees.forEach((tree, tIdx) => {
    const str = parts[tIdx] || '';
    const sorted = [...tree.tal].sort((a, b) => (a[0] - b[0]) || (a[1] - b[1]));
    sorted.forEach(([r, c, max], i) => {
      const n = Number(str[i] || 0);
      if (n > 0) state[tIdx][`${r}-${c}`] = Math.min(max, n);
    });
  });
  return state;
}

export function renderGuideTalentRoadmapWidget(container, treeData, presetOrder, options = {}) {
  if (!container || !treeData || !presetOrder || !presetOrder.length) return;
  const trees = treeData.arboles;
  const className = options.className || treeData.clase || 'Mago';
  const isEn = options.lang === 'en';
  const { getTreeName, getTalInfo } = makeTalentHelpers(className, isEn);
  const timeline = buildPresetTimeline(trees, presetOrder, getTalInfo, getTreeName);
  let targetLevel = Math.max(10, Math.min(60, Number(options.initialLevel) || 20));

  container.innerHTML = `
    <div class="gtv-widget">
      <div class="gtv-bar">
        <div class="gtv-lvl-group">
          <span class="gtv-label">${isEn ? 'Your level:' : '¿Qué nivel eres?'}</span>
          <div class="calc-lvl-num-wrap">
            <button class="calc-lvl-step" id="gtvDec" type="button" aria-label="${isEn ? 'Decrease level' : 'Bajar nivel'}">−</button>
            <input id="gtvNum" class="calc-level-num" type="number" min="10" max="60" inputmode="numeric" value="${targetLevel}" aria-label="${isEn ? 'Level 10 to 60' : 'Nivel 10 a 60'}" />
            <button class="calc-lvl-step" id="gtvInc" type="button" aria-label="${isEn ? 'Increase level' : 'Subir nivel'}">+</button>
          </div>
          <div class="gtv-quick-chips">
            ${[10, 20, 30, 40, 50, 60].map(lv => `<button class="chip ${targetLevel === lv ? 'active' : ''}" data-gtv-lv="${lv}" type="button">${isEn ? `L${lv}` : `Nv.${lv}`}</button>`).join('')}
          </div>
        </div>
        <button class="cta gtv-open-btn" id="gtvOpenTree" type="button">⊞ ${isEn ? `Open Interactive Talent Tree (N)` : `Abrir Árbol Interactivo (Ventana N)`}</button>
      </div>
      <div id="gtvSpotlight"></div>
      <div class="tal-roadmap-head">
        <strong>🧭 ${isEn ? 'Visual Level-by-Level Talent Order (Lvl 10 → 60)' : 'Orden visual nivel por nivel (Nv. 10 → 60)'}</strong>
        <span>${isEn ? 'Tap any card to inspect that level · ★ marks key talents' : 'Toca cualquier tarjeta para ver ese nivel · ★ marca talentos clave'}</span>
      </div>
      <div id="gtvCards"></div>
    </div>
  `;

  const numEl = container.querySelector('#gtvNum');
  const decBtn = container.querySelector('#gtvDec');
  const incBtn = container.querySelector('#gtvInc');
  const openBtn = container.querySelector('#gtvOpenTree');
  const spotEl = container.querySelector('#gtvSpotlight');
  const cardsEl = container.querySelector('#gtvCards');

  function update(nextLv) {
    targetLevel = Math.max(10, Math.min(60, Math.round(Number(nextLv) || targetLevel)));
    if (numEl) numEl.value = String(targetLevel);
    container.querySelectorAll('[data-gtv-lv]').forEach(b => b.classList.toggle('active', Number(b.dataset.gtvLv) === targetLevel));
    spotEl.innerHTML = renderSpotlightHtml(timeline, targetLevel, isEn, { forceShowLevel: true, showStartBtn: false });
    cardsEl.innerHTML = renderRoadmapCardsHtml(timeline, targetLevel, isEn);

    spotEl.querySelectorAll('[data-jump-lv]').forEach(b => {
      b.addEventListener('click', () => update(b.dataset.jumpLv));
    });
    cardsEl.querySelectorAll('[data-step-lv]').forEach(b => {
      b.addEventListener('click', () => {
        update(b.dataset.stepLv);
        spotEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
    options.onLevelChange?.(targetLevel);
  }

  decBtn?.addEventListener('click', () => update(targetLevel - 1));
  incBtn?.addEventListener('click', () => update(targetLevel + 1));
  numEl?.addEventListener('focus', () => numEl.select());
  numEl?.addEventListener('input', () => {
    const raw = numEl.value.trim();
    if (/^\d+$/.test(raw)) {
      const n = Number(raw);
      if (n >= 10 && n <= 60) update(n);
    }
  });
  numEl?.addEventListener('change', () => update(numEl.value));
  container.querySelectorAll('[data-gtv-lv]').forEach(b => b.addEventListener('click', () => update(b.dataset.gtvLv)));
  openBtn?.addEventListener('click', () => options.onOpenTree?.(targetLevel));

  update(targetLevel);
}

export function renderTalentCalculator(container, treeData, presetOrder = null, options = {}) {
  const MAX_POINTS = 51;
  const trees = treeData.arboles;
  const className = options.className || treeData.clase || 'Mago';
  const lang = options.lang === 'en' ? 'en' : 'es';
  const isEn = lang === 'en';
  const classDisplay = getClassLabel(className, isEn);
  const { getTreeName, getTalInfo } = makeTalentHelpers(className, isEn);
  const timeline = buildPresetTimeline(trees, presetOrder, getTalInfo, getTreeName);

  const defaultHint = isEn
    ? 'Hover or tap any talent to read its WoW Forever description.'
    : 'Pasa el ratón o toca un talento para ver su descripción de WoW Forever.';

  let state = trees.map(() => ({}));
  let targetLevel = 60;
  let tapMode = 1; // 1 = sumar, -1 = quitar (ideal en teléfono)
  let lastInfo = defaultHint;
  let presetActive = Boolean(presetOrder && !options.initialCode);
  let focusFromRoadmap = false;

  function getReqs(tree) {
    if (tree.reqs) {
      return tree.reqs.map(q => ({
        ...q,
        dir: q.col > q.reqCol ? 'right' : 'down',
        len: q.col > q.reqCol ? (q.col - q.reqCol) : (q.row - q.reqRow)
      }));
    }
    if (!tree.ar) return [];
    return tree.ar.map(([r, c, len, dir]) => (
      dir === 'right'
        ? { row: r, col: c + len, reqRow: r, reqCol: c, len, dir: 'right' }
        : { row: r + len, col: c, reqRow: r, reqCol: c, len, dir: 'down' }
    ));
  }

  function totalInTree(tIdx) {
    return Object.values(state[tIdx]).reduce((a, b) => a + b, 0);
  }
  function totalPoints() {
    return state.reduce((acc, _, i) => acc + totalInTree(i), 0);
  }
  function currentMaxPoints() {
    return Math.max(0, Math.min(MAX_POINTS, targetLevel - 9));
  }

  function applyOrderUpTo(order, level) {
    state = trees.map(() => ({}));
    if (!order) return;
    let budget = Math.max(0, Math.min(MAX_POINTS, level - 9));
    for (const [tIdx, row, col, pts] of order) {
      if (budget <= 0) break;
      const take = Math.min(pts, budget);
      const key = `${row}-${col}`;
      state[tIdx][key] = (state[tIdx][key] || 0) + take;
      budget -= take;
    }
  }

  function canAdd(tIdx, talent) {
    if (totalPoints() >= currentMaxPoints()) return false;
    const [row, col, max] = talent;
    const cur = state[tIdx][`${row}-${col}`] || 0;
    if (cur >= max) return false;
    if (totalInTree(tIdx) < row * 5) return false;
    const req = getReqs(trees[tIdx]).find(r => r.row === row && r.col === col);
    if (req) {
      const reqTal = trees[tIdx].tal.find(t => t[0] === req.reqRow && t[1] === req.reqCol);
      const reqCur = state[tIdx][`${req.reqRow}-${req.reqCol}`] || 0;
      if (reqTal && reqCur < reqTal[2]) return false;
    }
    return true;
  }

  function canRemove(tIdx, talent) {
    const [row, col] = talent;
    const key = `${row}-${col}`;
    const cur = state[tIdx][key] || 0;
    if (cur <= 0) return false;

    state[tIdx][key] = cur - 1;
    let valid = true;

    const byRow = {};
    for (const [r, c] of trees[tIdx].tal) {
      const p = state[tIdx][`${r}-${c}`] || 0;
      if (p > 0) byRow[r] = (byRow[r] || 0) + p;
    }
    let running = 0;
    for (let r = 0; r <= 6; r++) {
      if ((byRow[r] || 0) > 0 && running < r * 5) {
        valid = false;
        break;
      }
      running += byRow[r] || 0;
    }

    if (valid) {
      for (const req of getReqs(trees[tIdx])) {
        if (req.reqRow === row && req.reqCol === col) {
          const depPts = state[tIdx][`${req.row}-${req.col}`] || 0;
          if (depPts > 0) valid = false;
        }
      }
    }

    state[tIdx][key] = cur;
    return valid;
  }

  if (options.initialCode) {
    state = decodeBuild(options.initialCode, trees);
    const initPts = totalPoints();
    targetLevel = Math.max(10, Math.min(60, initPts > 0 ? initPts + 9 : 60));
    presetActive = false;
  } else if (presetOrder) {
    targetLevel = options.initialLevel ? Math.max(10, Math.min(60, Math.round(Number(options.initialLevel)))) : 60;
    applyOrderUpTo(presetOrder, targetLevel);
    presetActive = true;
    focusFromRoadmap = Boolean(options.initialLevel && options.initialLevel < 60);
  }

  function notifyChange() {
    if (typeof options.onChange === 'function') {
      options.onChange(encodeBuild(trees, state));
    }
  }

  const skyborneFaction = options.skyborneFaction || null;
  const skyborneStripHtml = skyborneFaction ? `
    <div class="calc-skyborne-strip">
      <div class="calc-skyborne-head">
        <span class="badge-skyborne">✦ ${isEn
          ? `Skyborne ${skyborneFaction === 'Alianza' ? 'High Order (Alliance)' : 'Windshaper (Horde)'}`
          : `Cielonato ${skyborneFaction === 'Alianza' ? 'Orden Eminente (Alianza)' : 'Formavientos (Horda)'}`}</span>
        <span>${isEn
          ? `These 4 racial bonuses stack free on top of your 51 ${escAttr(classDisplay)} points.`
          : `Estos 4 bonos raciales se suman gratis encima de tus 51 puntos de ${escAttr(classDisplay)}.`}</span>
      </div>
      <div class="calc-skyborne-racials">
        <span><img src="assets/talentos/spell_frost_windwalkon.png" alt="" /><strong>${isEn ? 'Walk on Air' : 'Caminar en el aire'}</strong> · ${isEn ? '10s glide' : 'planeo 10 s'}</span>
        <span><img src="assets/talentos/ability_mage_netherwindpresence.png" alt="" /><strong>${isEn ? 'Wind Blessed' : 'Bendición del viento'}</strong> · ${isEn ? '+2% haste' : '+2 % celeridad'}</span>
        <span><img src="assets/talentos/spell_fire_windsofwoe.jpg" alt="" /><strong>${isEn ? 'Elemental Insight' : 'Intuición elemental'}</strong> · ${isEn ? '+5% vs Elementals' : '+5 % vs Elementales'}</span>
        ${skyborneFaction === 'Alianza'
          ? `<span><img src="assets/talentos/spell_nature_astralrecalgroup.png" alt="" /><strong>${isEn ? 'Read Ley Line' : 'Leer línea Ley'}</strong> · ${isEn ? '+100% HP/mana regen' : '+100 % regen vida/maná'}</span>`
          : `<span><img src="assets/talentos/ability_eyeoftheowl.png" alt="" /><strong>${isEn ? 'Skysight' : 'Visión Cielonata'}</strong> · ${isEn ? '+30% run speed' : '+30 % velocidad'}</span>`}
      </div>
    </div>
  ` : '';

  container.innerHTML = `
    <div class="calc-wrap">
      ${skyborneStripHtml}
      <div class="calc-toolbar">
        <div class="calc-summary">
          <span class="calc-pts">${isEn ? 'Points' : 'Puntos'}: <strong id="calcPtsVal">0</strong> / <span id="calcMaxPtsVal">${MAX_POINTS}</span></span>
          <span class="calc-split" id="calcSplitVal">(0 / 0 / 0)</span>
          <span class="calc-hint">${isEn ? 'PC: left +1 / right −1 · Mobile: toggle mode' : 'PC: izq +1 / der −1 · Móvil: usa el modo'}</span>
        </div>
        <div class="calc-actions">
          <button class="cta ghost calc-btn" id="calcModeBtn" type="button"></button>
          <div class="calc-level" role="group" aria-label="${isEn ? 'Character level' : 'Nivel del personaje'}">
            <span class="calc-lvl-label">${isEn ? 'Level' : 'Nivel'}</span>
            <div class="calc-lvl-num-wrap">
              <button class="calc-lvl-step" id="calcLvlDec" type="button" aria-label="${isEn ? 'Decrease level' : 'Bajar nivel'}">−</button>
              <input id="calcLvlNum" class="calc-level-num" type="number" min="10" max="60" inputmode="numeric" value="${targetLevel}" aria-label="${isEn ? 'Type level 10 to 60' : 'Escribe el nivel de 10 a 60'}" />
              <button class="calc-lvl-step" id="calcLvlInc" type="button" aria-label="${isEn ? 'Increase level' : 'Subir nivel'}">+</button>
            </div>
            <input id="calcLvlSlider" class="calc-level-slider" type="range" min="10" max="60" value="${targetLevel}" aria-label="${isEn ? 'Level slider' : 'Barra de nivel'}" />
          </div>
          ${presetOrder ? `<button class="cta ghost calc-btn" id="calcPresetBtn" type="button">${isEn ? 'Load guide build' : 'Cargar build de la guía'}</button>` : ''}
          <button class="cta ghost calc-btn" id="calcShareBtn" type="button">${isEn ? 'Copy build link' : 'Copiar link de mi build'}</button>
          <button class="cta ghost calc-btn" id="calcResetBtn" type="button">${isEn ? 'Reset' : 'Reiniciar'}</button>
        </div>
      </div>
      ${presetOrder ? `<div id="calcNowBannerSlot"></div>` : ''}
      <div class="calc-trees" id="calcTreesSlot"></div>
      <div id="calcTooltip" class="calc-info">${lastInfo}</div>
      ${presetOrder ? `
        <div class="tal-roadmap-wrap">
          <div class="tal-roadmap-head">
            <strong>🧭 ${isEn ? 'Exact Level-by-Level Order (Lvl 10 → 60)' : 'Orden exacto nivel por nivel (Nv. 10 → 60)'}</strong>
            <span>${isEn ? 'Tap any step card to highlight it directly on the tree above' : 'Toca cualquier tramo para resaltarlo directo en el árbol de arriba'}</span>
          </div>
          <div id="calcRoadmapSlot"></div>
        </div>
      ` : ''}
    </div>
  `;

  const ptsEl = container.querySelector('#calcPtsVal');
  const maxPtsEl = container.querySelector('#calcMaxPtsVal');
  const splitEl = container.querySelector('#calcSplitVal');
  const modeBtn = container.querySelector('#calcModeBtn');
  const lvlNum = container.querySelector('#calcLvlNum');
  const lvlSlider = container.querySelector('#calcLvlSlider');
  const lvlDec = container.querySelector('#calcLvlDec');
  const lvlInc = container.querySelector('#calcLvlInc');
  const presetBtn = container.querySelector('#calcPresetBtn');
  const shareBtn = container.querySelector('#calcShareBtn');
  const resetBtn = container.querySelector('#calcResetBtn');
  const bannerSlot = container.querySelector('#calcNowBannerSlot');
  const treesSlot = container.querySelector('#calcTreesSlot');
  const tooltipEl = container.querySelector('#calcTooltip');
  const roadmapSlot = container.querySelector('#calcRoadmapSlot');

  function syncModeBtn() {
    modeBtn.className = `cta ${tapMode === -1 ? '' : 'ghost'} calc-btn`;
    modeBtn.textContent = isEn
      ? (tapMode === 1 ? 'Tap: +1 Add' : 'Tap: −1 Remove')
      : (tapMode === 1 ? 'Toque: +1 Sumar' : 'Toque: −1 Quitar');
  }

  function renderTreesAndSummary() {
    const pts = totalPoints();
    const maxPts = currentMaxPoints();
    const counts = trees.map((_, i) => totalInTree(i));
    ptsEl.textContent = String(pts);
    maxPtsEl.textContent = String(maxPts);
    splitEl.textContent = `(${counts.join(' / ')})`;
    tooltipEl.innerHTML = lastInfo;

    const focusPick = (presetActive && (targetLevel < 60 || focusFromRoadmap)) ? timeline.byLevel.get(targetLevel) : null;

    if (bannerSlot) {
      bannerSlot.innerHTML = presetActive
        ? renderSpotlightHtml(timeline, targetLevel, isEn, { forceShowLevel: focusFromRoadmap || targetLevel < 60 })
        : '';
      bannerSlot.querySelectorAll('[data-jump-lv]').forEach(b => {
        b.addEventListener('click', () => {
          presetActive = true;
          focusFromRoadmap = true;
          applyLevel(b.dataset.jumpLv, { syncNum: true, syncSlider: true });
        });
      });
    }

    treesSlot.innerHTML = trees.map((tree, tIdx) => {
      const dispTree = getTreeName(tree.nombre);
      const cells = [];
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 4; c++) {
          const posStyle = `grid-row:${r + 1};grid-column:${c + 1}`;
          const tal = tree.tal.find(t => t[0] === r && t[1] === c);
          if (!tal) {
            cells.push(`<div class="tal-empty" style="${posStyle}"></div>`);
            continue;
          }
          const [, , max, , icon] = tal;
          const { name: tName, desc: tDesc } = getTalInfo(tal, tree.nombre);
          const iconSrc = resolveAssetPath(icon);
          const cur = state[tIdx][`${r}-${c}`] || 0;
          const avail = canAdd(tIdx, tal);
          const maxed = cur >= max;
          const isFocus = Boolean(focusPick && focusPick.tIdx === tIdx && focusPick.row === r && focusPick.col === c);
          const lvlLabel = timeline.nodeLevelLabels.get(`${tIdx}:${r}-${c}`) || '';
          const cls = maxed ? 'maxed' : cur > 0 ? 'active' : avail ? 'avail' : 'locked';
          cells.push(`
            <button class="tal-node ${cls} ${isFocus ? 'is-focus-lvl' : ''}" type="button" style="${posStyle}"
              data-t="${tIdx}" data-r="${r}" data-c="${c}"
              data-tt-name="${escAttr(tName)}"
              data-tt-meta="${escAttr(`${dispTree} · ${isEn ? 'Rank' : 'Rango'} ${cur}/${max}${lvlLabel ? ` · ${isEn ? 'Lvl' : 'Nv.'} ${lvlLabel}` : ''}`)}"
              data-tt-icon="${escAttr(iconSrc)}"
              data-tt-desc="${escAttr(tDesc)}">
              ${lvlLabel ? `<span class="tal-lvl-tag">${isEn ? 'L' : 'Nv.'}${lvlLabel}</span>` : ''}
              <img src="${iconSrc}" alt="${escAttr(tName)}" loading="lazy" />
              <span class="tal-rank">${cur}/${max}</span>
            </button>
          `);
        }
      }
      const arrows = getReqs(tree).map(req => {
        const reqTal = tree.tal.find(t => t[0] === req.reqRow && t[1] === req.reqCol);
        const reqCur = state[tIdx][`${req.reqRow}-${req.reqCol}`] || 0;
        const treeReady = totalInTree(tIdx) >= req.row * 5;
        const unlocked = Boolean(reqTal && reqCur >= reqTal[2] && treeReady);
        const gridPos = req.dir === 'right'
          ? `grid-row:${req.reqRow + 1};grid-column:${req.reqCol + 1}/${req.col + 2}`
          : `grid-row:${req.reqRow + 1}/${req.row + 2};grid-column:${req.reqCol + 1}`;
        return `<span class="tal-arrow ${req.dir} ${unlocked ? 'unlocked' : ''}" style="${gridPos}" aria-hidden="true"></span>`;
      });
      return `
        <div class="tal-tree">
          <div class="tal-tree-head">
            <img src="${resolveAssetPath(tree.icono)}" alt="${escAttr(dispTree)}" />
            <span>${dispTree}</span>
            <strong>${counts[tIdx]}</strong>
          </div>
          <div class="tal-grid" style="background-image: linear-gradient(rgba(11,11,14,0.72), rgba(11,11,14,0.82)), url('${resolveAssetPath(tree.fondo)}')">
            ${arrows.join('')}
            ${cells.join('')}
          </div>
        </div>
      `;
    }).join('');

    treesSlot.querySelectorAll('.tal-node').forEach(btn => {
      const tIdx = Number(btn.dataset.t);
      const r = Number(btn.dataset.r);
      const c = Number(btn.dataset.c);
      const tal = trees[tIdx].tal.find(t => t[0] === r && t[1] === c);
      const formatInfo = (curPts) => {
        const { name: tName, desc: tDesc } = getTalInfo(tal, trees[tIdx].nombre);
        return `<strong>${tName}</strong> (${curPts}/${tal[2]}): ${tDesc}`;
      };

      btn.addEventListener('mouseenter', () => {
        const cur = state[tIdx][`${r}-${c}`] || 0;
        lastInfo = formatInfo(cur);
        tooltipEl.innerHTML = lastInfo;
      });

      btn.addEventListener('click', () => {
        if (tapMode === 1 && canAdd(tIdx, tal)) {
          const next = (state[tIdx][`${r}-${c}`] || 0) + 1;
          state[tIdx][`${r}-${c}`] = next;
          presetActive = false;
          focusFromRoadmap = false;
          lastInfo = formatInfo(next);
          notifyChange();
          renderTreesAndSummary();
        } else if (tapMode === -1 && canRemove(tIdx, tal)) {
          const next = (state[tIdx][`${r}-${c}`] || 0) - 1;
          state[tIdx][`${r}-${c}`] = next;
          presetActive = false;
          focusFromRoadmap = false;
          lastInfo = formatInfo(next);
          notifyChange();
          renderTreesAndSummary();
        } else {
          lastInfo = formatInfo(state[tIdx][`${r}-${c}`] || 0);
          tooltipEl.innerHTML = lastInfo;
        }
      });

      btn.addEventListener('contextmenu', e => {
        e.preventDefault();
        if (canRemove(tIdx, tal)) {
          const next = (state[tIdx][`${r}-${c}`] || 0) - 1;
          state[tIdx][`${r}-${c}`] = next;
          presetActive = false;
          focusFromRoadmap = false;
          lastInfo = formatInfo(next);
          notifyChange();
          renderTreesAndSummary();
        }
      });
    });

    if (roadmapSlot) {
      roadmapSlot.innerHTML = renderRoadmapCardsHtml(timeline, targetLevel, isEn);
      roadmapSlot.querySelectorAll('[data-step-lv]').forEach(card => {
        card.addEventListener('click', () => {
          presetActive = true;
          focusFromRoadmap = true;
          applyLevel(card.dataset.stepLv, { syncNum: true, syncSlider: true });
          treesSlot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });
    }
  }

  function applyLevel(rawLv, { syncNum = true, syncSlider = true } = {}) {
    const lv = Math.max(10, Math.min(60, Math.round(Number(rawLv) || targetLevel)));
    targetLevel = lv;
    if (syncNum && lvlNum) lvlNum.value = String(lv);
    if (syncSlider && lvlSlider) lvlSlider.value = String(lv);
    if (presetOrder) {
      presetActive = true;
      if (lv < 60) focusFromRoadmap = true;
      applyOrderUpTo(presetOrder, lv);
      notifyChange();
    }
    renderTreesAndSummary();
  }

  modeBtn.addEventListener('click', () => {
    tapMode = tapMode === 1 ? -1 : 1;
    syncModeBtn();
  });

  resetBtn.addEventListener('click', () => {
    state = trees.map(() => ({}));
    presetActive = false;
    focusFromRoadmap = false;
    lastInfo = defaultHint;
    notifyChange();
    renderTreesAndSummary();
  });

  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      const code = encodeBuild(trees, state);
      const hash = `calculadora?c=${encodeURIComponent(className)}&b=${code}`;
      const url = `${location.origin}${location.pathname}#${hash}`;
      if (typeof options.onShare === 'function') {
        options.onShare(url, hash);
      } else {
        navigator.clipboard.writeText(url);
      }
      shareBtn.textContent = isEn ? 'Link copied!' : '¡Link copiado!';
      setTimeout(() => (shareBtn.textContent = isEn ? 'Copy build link' : 'Copiar link de mi build'), 1800);
    });
  }

  if (presetBtn) {
    presetBtn.addEventListener('click', () => {
      presetActive = true;
      focusFromRoadmap = false;
      applyLevel(60, { syncNum: true, syncSlider: true });
    });
  }

  if (lvlSlider) {
    lvlSlider.addEventListener('input', e => {
      applyLevel(e.target.value, { syncNum: true, syncSlider: false });
    });
  }

  if (lvlNum) {
    lvlNum.addEventListener('focus', () => lvlNum.select());
    lvlNum.addEventListener('input', () => {
      const raw = lvlNum.value.trim();
      if (!/^\d+$/.test(raw)) return;
      const n = Number(raw);
      if (n >= 10 && n <= 60) {
        applyLevel(n, { syncNum: false, syncSlider: true });
      }
    });
    lvlNum.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const raw = lvlNum.value.trim();
        applyLevel(/^\d+$/.test(raw) ? Number(raw) : targetLevel, { syncNum: true, syncSlider: true });
        lvlNum.blur();
      }
    });
    lvlNum.addEventListener('blur', () => {
      const raw = lvlNum.value.trim();
      applyLevel(/^\d+$/.test(raw) ? Number(raw) : targetLevel, { syncNum: true, syncSlider: true });
    });
    lvlNum.addEventListener('change', () => {
      const raw = lvlNum.value.trim();
      applyLevel(/^\d+$/.test(raw) ? Number(raw) : targetLevel, { syncNum: true, syncSlider: true });
    });
  }

  if (lvlDec) {
    lvlDec.addEventListener('click', () => applyLevel(targetLevel - 1, { syncNum: true, syncSlider: true }));
  }

  if (lvlInc) {
    lvlInc.addEventListener('click', () => applyLevel(targetLevel + 1, { syncNum: true, syncSlider: true }));
  }

  syncModeBtn();
  renderTreesAndSummary();
}
