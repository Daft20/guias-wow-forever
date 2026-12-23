import { TREE_NAME_EN, TALENT_EN } from './data/talents-en.js?v=20261223r';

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

export function renderTalentCalculator(container, treeData, presetOrder = null, options = {}) {
  const MAX_POINTS = 51;
  const trees = treeData.arboles;
  const className = options.className || treeData.clase || 'Mago';
  const lang = options.lang === 'en' ? 'en' : 'es';
  const isEn = lang === 'en';
  const classLabelMap = {
    Mago: 'Mage', Guerrero: 'Warrior', Cazador: 'Hunter', Paladín: 'Paladin',
    Brujo: 'Warlock', Chamán: 'Shaman', Druida: 'Druid', Sacerdote: 'Priest', Pícaro: 'Rogue'
  };
  const classDisplay = isEn ? (classLabelMap[className] || className) : className;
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
  const defaultHint = isEn
    ? 'Hover or tap any talent to read its WoW Forever description.'
    : 'Pasa el ratón o toca un talento para ver su descripción de WoW Forever.';

  let state = trees.map(() => ({}));
  let targetLevel = 60;
  let tapMode = 1; // 1 = sumar, -1 = quitar (ideal en teléfono)
  let lastInfo = defaultHint;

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
  } else if (presetOrder) {
    applyOrderUpTo(presetOrder, 60);
  }

  function notifyChange() {
    if (typeof options.onChange === 'function') {
      options.onChange(encodeBuild(trees, state));
    }
  }

  const skyborneFaction = options.skyborneFaction || null; // 'Alianza' | 'Horda' | null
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

  // Estructura persistente: la barra superior y sus controles de nivel JAMAS se destruyen al arrastrar o escribir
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
      <div class="calc-trees" id="calcTreesSlot"></div>
      <div id="calcTooltip" class="calc-info">${lastInfo}</div>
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
  const treesSlot = container.querySelector('#calcTreesSlot');
  const tooltipEl = container.querySelector('#calcTooltip');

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
          const cls = maxed ? 'maxed' : cur > 0 ? 'active' : avail ? 'avail' : 'locked';
          cells.push(`
            <button class="tal-node ${cls}" type="button" style="${posStyle}"
              data-t="${tIdx}" data-r="${r}" data-c="${c}"
              data-tt-name="${escAttr(tName)}"
              data-tt-meta="${escAttr(`${dispTree} · ${isEn ? 'Rank' : 'Rango'} ${cur}/${max}`)}"
              data-tt-icon="${escAttr(iconSrc)}"
              data-tt-desc="${escAttr(tDesc)}">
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
          lastInfo = formatInfo(next);
          notifyChange();
          renderTreesAndSummary();
        } else if (tapMode === -1 && canRemove(tIdx, tal)) {
          const next = (state[tIdx][`${r}-${c}`] || 0) - 1;
          state[tIdx][`${r}-${c}`] = next;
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
          lastInfo = formatInfo(next);
          notifyChange();
          renderTreesAndSummary();
        }
      });
    });
  }

  function applyLevel(rawLv, { syncNum = true, syncSlider = true } = {}) {
    const lv = Math.max(10, Math.min(60, Math.round(Number(rawLv) || targetLevel)));
    targetLevel = lv;
    if (syncNum && lvlNum) lvlNum.value = String(lv);
    if (syncSlider && lvlSlider) lvlSlider.value = String(lv);
    if (presetOrder) {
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
      applyLevel(60, { syncNum: true, syncSlider: true });
    });
  }

  if (lvlSlider) {
    lvlSlider.addEventListener('input', e => {
      applyLevel(e.target.value, { syncNum: true, syncSlider: false });
    });
  }

  if (lvlNum) {
    lvlNum.addEventListener('focus', () => {
      lvlNum.select();
    });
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
    lvlDec.addEventListener('click', () => {
      applyLevel(targetLevel - 1, { syncNum: true, syncSlider: true });
    });
  }

  if (lvlInc) {
    lvlInc.addEventListener('click', () => {
      applyLevel(targetLevel + 1, { syncNum: true, syncSlider: true });
    });
  }

  syncModeBtn();
  renderTreesAndSummary();
}
