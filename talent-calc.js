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
  let state = trees.map(() => ({}));
  let targetLevel = 60;
  let tapMode = 1; // 1 = sumar, -1 = quitar (ideal en teléfono)
  let lastInfo = 'Pasa el ratón o toca un talento para ver su descripción de WoW Forever.';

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
    if (totalPoints() >= MAX_POINTS) return false;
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
        <span class="badge-skyborne">✦ Cielonato ${skyborneFaction === 'Alianza' ? 'Orden Eminente (Alianza)' : 'Formavientos (Horda)'}</span>
        <span>Estos 4 bonos raciales se suman gratis encima de tus 51 puntos de ${escAttr(className)}.</span>
      </div>
      <div class="calc-skyborne-racials">
        <span><img src="assets/talentos/spell_frost_windwalkon.png" alt="" /><strong>Caminar en el aire</strong> · planeo 10 s</span>
        <span><img src="assets/talentos/ability_mage_netherwindpresence.png" alt="" /><strong>Bendición del viento</strong> · +2 % celeridad</span>
        <span><img src="assets/talentos/spell_fire_windsofwoe.jpg" alt="" /><strong>Intuición elemental</strong> · +5 % vs Elementales</span>
        ${skyborneFaction === 'Alianza'
          ? '<span><img src="assets/talentos/spell_nature_astralrecalgroup.png" alt="" /><strong>Leer línea Ley</strong> · +100 % regen vida/maná</span>'
          : '<span><img src="assets/talentos/ability_eyeoftheowl.png" alt="" /><strong>Visión Cielonata</strong> · +30 % velocidad</span>'}
      </div>
    </div>
  ` : '';

  function draw() {
    const pts = totalPoints();
    const counts = trees.map((_, i) => totalInTree(i));

    container.innerHTML = `
      <div class="calc-wrap">
        ${skyborneStripHtml}
        <div class="calc-toolbar">
          <div class="calc-summary">
            <span class="calc-pts">Puntos: <strong>${pts}</strong> / ${MAX_POINTS}</span>
            <span class="calc-split">(${counts.join(' / ')})</span>
            <span class="calc-hint">PC: izq +1 / der −1 · Móvil: usa el modo</span>
          </div>
          <div class="calc-actions">
            <button class="cta ${tapMode === -1 ? '' : 'ghost'} calc-btn" id="calcModeBtn" type="button">
              ${tapMode === 1 ? 'Toque: +1 Sumar' : 'Toque: −1 Quitar'}
            </button>
            ${presetOrder ? `
              <label class="calc-level">
                Nivel: <strong id="calcLvlVal">${targetLevel}</strong>
                <input id="calcLvlSlider" type="range" min="10" max="60" value="${targetLevel}" />
              </label>
              <button class="cta ghost calc-btn" id="calcPresetBtn" type="button">Cargar build de la guía</button>
            ` : ''}
            <button class="cta ghost calc-btn" id="calcShareBtn" type="button">Copiar link de mi build</button>
            <button class="cta ghost calc-btn" id="calcResetBtn" type="button">Reiniciar</button>
          </div>
        </div>

        <div class="calc-trees">
          ${trees.map((tree, tIdx) => {
            const cells = [];
            for (let r = 0; r < 7; r++) {
              for (let c = 0; c < 4; c++) {
                const posStyle = `grid-row:${r + 1};grid-column:${c + 1}`;
                const tal = tree.tal.find(t => t[0] === r && t[1] === c);
                if (!tal) {
                  cells.push(`<div class="tal-empty" style="${posStyle}"></div>`);
                  continue;
                }
                const [, , max, name, icon] = tal;
                const desc = tal[5] || `Rango máximo: ${max} puntos`;
                const iconSrc = resolveAssetPath(icon);
                const cur = state[tIdx][`${r}-${c}`] || 0;
                const avail = canAdd(tIdx, tal);
                const maxed = cur >= max;
                const cls = maxed ? 'maxed' : cur > 0 ? 'active' : avail ? 'avail' : 'locked';
                cells.push(`
                  <button class="tal-node ${cls}" type="button" style="${posStyle}"
                    data-t="${tIdx}" data-r="${r}" data-c="${c}"
                    data-tt-name="${escAttr(name)}"
                    data-tt-meta="${escAttr(`${tree.nombre} · Rango ${cur}/${max}`)}"
                    data-tt-icon="${escAttr(iconSrc)}"
                    data-tt-desc="${escAttr(desc)}">
                    <img src="${iconSrc}" alt="${escAttr(name)}" loading="lazy" />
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
                  <img src="${resolveAssetPath(tree.icono)}" alt="${escAttr(tree.nombre)}" />
                  <span>${tree.nombre}</span>
                  <strong>${counts[tIdx]}</strong>
                </div>
                <div class="tal-grid" style="background-image: linear-gradient(rgba(11,11,14,0.72), rgba(11,11,14,0.82)), url('${resolveAssetPath(tree.fondo)}')">
                  ${arrows.join('')}
                  ${cells.join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div id="calcTooltip" class="calc-info">${lastInfo}</div>
      </div>
    `;

    container.querySelectorAll('.tal-node').forEach(btn => {
      const tIdx = Number(btn.dataset.t);
      const r = Number(btn.dataset.r);
      const c = Number(btn.dataset.c);
      const tal = trees[tIdx].tal.find(t => t[0] === r && t[1] === c);
      const formatInfo = (curPts) => {
        const desc = tal[5] || `Talento de ${trees[tIdx].nombre} (rango ${curPts}/${tal[2]}).`;
        return `<strong>${tal[3]}</strong> (${curPts}/${tal[2]}): ${desc}`;
      };

      btn.addEventListener('mouseenter', () => {
        const cur = state[tIdx][`${r}-${c}`] || 0;
        lastInfo = formatInfo(cur);
        container.querySelector('#calcTooltip').innerHTML = lastInfo;
      });

      btn.addEventListener('click', () => {
        if (tapMode === 1 && canAdd(tIdx, tal)) {
          const next = (state[tIdx][`${r}-${c}`] || 0) + 1;
          state[tIdx][`${r}-${c}`] = next;
          lastInfo = formatInfo(next);
          notifyChange();
          draw();
        } else if (tapMode === -1 && canRemove(tIdx, tal)) {
          const next = (state[tIdx][`${r}-${c}`] || 0) - 1;
          state[tIdx][`${r}-${c}`] = next;
          lastInfo = formatInfo(next);
          notifyChange();
          draw();
        } else {
          lastInfo = formatInfo(state[tIdx][`${r}-${c}`] || 0);
          container.querySelector('#calcTooltip').innerHTML = lastInfo;
        }
      });

      btn.addEventListener('contextmenu', e => {
        e.preventDefault();
        if (canRemove(tIdx, tal)) {
          const next = (state[tIdx][`${r}-${c}`] || 0) - 1;
          state[tIdx][`${r}-${c}`] = next;
          lastInfo = formatInfo(next);
          notifyChange();
          draw();
        }
      });
    });

    container.querySelector('#calcModeBtn').addEventListener('click', () => {
      tapMode = tapMode === 1 ? -1 : 1;
      draw();
    });

    container.querySelector('#calcResetBtn').addEventListener('click', () => {
      state = trees.map(() => ({}));
      lastInfo = 'Pasa el ratón o toca un talento para ver su descripción de WoW Forever.';
      notifyChange();
      draw();
    });

    const shareBtn = container.querySelector('#calcShareBtn');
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
        shareBtn.textContent = '¡Link copiado!';
        setTimeout(() => (shareBtn.textContent = 'Copiar link de mi build'), 1800);
      });
    }

    const presetBtn = container.querySelector('#calcPresetBtn');
    if (presetBtn) {
      presetBtn.addEventListener('click', () => {
        targetLevel = 60;
        applyOrderUpTo(presetOrder, 60);
        notifyChange();
        draw();
      });
    }

    const slider = container.querySelector('#calcLvlSlider');
    if (slider) {
      slider.addEventListener('input', e => {
        targetLevel = Number(e.target.value);
        applyOrderUpTo(presetOrder, targetLevel);
        notifyChange();
        draw();
      });
    }
  }

  draw();
}
