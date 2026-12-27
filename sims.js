/* =========================================================
   ASP Study Hub — FOUR focused calculators only (by design).
   Explanation + derivations carry the site; sims verify numbers.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Sims = {};
  const cleanups = [];
  S.cleanupAll = function () { while (cleanups.length) { try { cleanups.pop()(); } catch (e) { /* ignore */ } } };

  const fmt = (n, d = 3) => (Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d }) : '\u2014');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, Number.isFinite(v) ? v : a));

  function define(id, meta, mountFn) { S[id] = Object.assign({}, meta, { mount: mountFn }); }
  function shell(id, body) {
    const m = S[id];
    return `<section class="sim-card" aria-label="${m.title}">
      <div class="sim-head">
        <span class="sim-ico" aria-hidden="true">${m.icon}</span>
        <div class="sim-titles"><span class="sim-kicker">Focused calculator</span><h3>${m.title}</h3></div>
        <span class="pill teal">Live</span>
      </div>
      <div class="sim-body">${body}</div>
    </section>`;
  }
  const field = (label, control, forId, out) => `<div class="sim-field"><label for="${forId}"><span class="sf-label">${label}</span>${out != null ? `<output id="${forId}Out">${out}</output>` : ''}</label>${control}</div>`;
  const stat = (label, value, sub = '', cls = '', span = false) => `<div class="stat-box ${cls} ${span ? 'span-2' : ''}"><span class="sb-label">${label}</span><span class="sb-value">${value}</span>${sub ? `<span class="sb-sub">${sub}</span>` : ''}</div>`;
  const numVal = (el, dflt) => { const v = Number(el.value); return Number.isFinite(v) ? v : dflt; };

  /* 1. Two-tap Wiener solver (m2-3) */
  define('sim-wiener', {
    title: 'Two-Tap Wiener Solver: R w = p \u2192 w_opt, J_min',
    icon: '\u03a9',
    blurb: 'Solve the 2\u00d72 Wiener-Hopf system exactly and compute minimum MSE. Preset reproduces the question-bank R=[[1,.5],[.5,1]] example.'
  }, function (host) {
    host.innerHTML = shell('sim-wiener', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>Correlation matrix R (2\u00d72) and vector p</h4>
          <div class="sim-row">
            ${field('R<sub>11</sub>', '<input id="wnR11" type="number" step="0.1" value="1">', 'wnR11')}
            ${field('R<sub>12</sub> = R<sub>21</sub>', '<input id="wnR12" type="number" step="0.1" value="0.5">', 'wnR12')}
          </div>
          <div class="sim-row">
            ${field('R<sub>22</sub>', '<input id="wnR22" type="number" step="0.1" value="1">', 'wnR22')}
            ${field('&sigma;<sub>d</sub>\u00b2 = E[d\u00b2] (desired power)', '<input id="wnSd" type="number" min="0" step="0.1" value="1">', 'wnSd')}
          </div>
          <div class="sim-row">
            ${field('p<sub>1</sub> = E[d x[n]]', '<input id="wnP1" type="number" step="0.1" value="0.5">', 'wnP1')}
            ${field('p<sub>2</sub> = E[d x[n-1]]', '<input id="wnP2" type="number" step="0.1" value="0.25">', 'wnP2')}
          </div>
          <div class="sim-btns">
            <button type="button" class="sim-btn on" data-wn="1,0.5,1,1,0.5,0.25">QB Example (R=[[1,.5],[.5,1]], p=[.5,.25])</button>
            <button type="button" class="sim-btn" data-wn="2,0.4,1.5,3,1.2,0.6">Practice (custom)</button>
          </div>
          <div id="wnMsg"></div>
        </div>
        <div class="sim-panel">
          <h4>Optimum taps and minimum MSE</h4>
          <div class="sim-out" id="wnOut"></div>
          <div class="sim-kv" id="wnKv"></div>
        </div>
      </div>
    `);
    const ids = ['wnR11', 'wnR12', 'wnR22', 'wnSd', 'wnP1', 'wnP2'];
    const els = Object.fromEntries(ids.map((id) => [id, host.querySelector('#' + id)]));
    const out = host.querySelector('#wnOut'), kv = host.querySelector('#wnKv'), msg = host.querySelector('#wnMsg');
    function update() {
      const a = numVal(els.wnR11, 1), b = numVal(els.wnR12, 0), c = numVal(els.wnR22, 1);
      const sd = Math.max(0, numVal(els.wnSd, 1)), p1 = numVal(els.wnP1, 0), p2 = numVal(els.wnP2, 0);
      const det = a * c - b * b;
      if (Math.abs(det) < 1e-12) {
        out.innerHTML = stat('System', 'Singular R', 'det(R) = 0 \u2192 w_opt not unique', 'warn', true);
        kv.innerHTML = ''; msg.innerHTML = '<p class="sim-error">R is singular (det = 0): perfect correlation between taps. Adjust R12.</p>';
        return;
      }
      msg.innerHTML = '';
      const w1 = (c * p1 - b * p2) / det;
      const w2 = (-b * p1 + a * p2) / det;
      const jmin = sd - (p1 * w1 + p2 * w2);
      const disc = Math.sqrt(Math.max(0, ((a - c) / 2) ** 2 + b * b));
      const mid = (a + c) / 2;
      const lmax = mid + disc, lmin = mid - disc;
      out.innerHTML = [
        stat('w_opt = [w0, w1]', `[${fmt(w1)}, ${fmt(w2)}]`, 'w_opt = R\u207b\u00b9 p (Cramer\u2019s rule)', 'accent'),
        stat('J_min = \u03c3_d\u00b2 \u2212 p\u1d40 w_opt', fmt(jmin, 4), 'MSE floor (Wiener optimum)', 'good'),
        stat('Eigenvalues \u03bb_max, \u03bb_min', `${fmt(lmax, 3)}, ${fmt(lmin, 3)}`, `Spread \u03c7 = ${lmin > 1e-9 ? fmt(lmax / lmin, 2) : '\u221e'}`),
        stat('det(R)', fmt(det, 4), 'Must be > 0 for valid R')
      ].join('');
      kv.innerHTML = `
        <div class="kv-row"><span>Check row 1: R11 w0 + R12 w1</span><span>${fmt(a * w1 + b * w2)} (= p1)</span></div>
        <div class="kv-row"><span>Check row 2: R12 w0 + R22 w1</span><span>${fmt(b * w1 + c * w2)} (= p2)</span></div>
        <div class="kv-row"><span>Error reduction p\u1d40 w_opt</span><span>${fmt(p1 * w1 + p2 * w2)}</span></div>
      `;
    }
    host.querySelectorAll('[data-wn]').forEach((btn) => btn.addEventListener('click', () => {
      const v = btn.dataset.wn.split(',');
      ids.forEach((id, i) => { els[id].value = v[i]; });
      host.querySelectorAll('[data-wn]').forEach((x) => x.classList.toggle('on', x === btn));
      update();
    }));
    ids.forEach((id) => els[id].addEventListener('input', update));
    update();
  });

  /* 2. LMS step-size bounds + EMSE (m3-1/m3-2) */
  define('sim-lms', {
    title: 'LMS Step-Size Bounds, Modal Decay & Misadjustment',
    icon: '\u03bc',
    blurb: 'Given eigenvalues / trace of R, test \u03bc against mean bound 2/\u03bb_max and mean-square bound 2/Tr(R); compute EMSE & misadjustment.'
  }, function (host) {
    host.innerHTML = shell('sim-lms', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>Input correlation R and step-size</h4>
          <div class="sim-row">
            ${field('\u03bb<sub>max</sub> (largest eigenvalue)', '<input id="lmLmax" type="number" min="0.01" step="0.1" value="1.8">', 'lmLmax')}
            ${field('\u03bb<sub>min</sub> (smallest eigenvalue)', '<input id="lmLmin" type="number" min="0.01" step="0.05" value="0.2">', 'lmLmin')}
          </div>
          ${field('Step-size \u03bc (try 0.1 / 0.5 / 1.2)', '<input id="lmMu" type="range" min="0.01" max="2" step="0.01" value="0.2">', 'lmMu', '0.20')}
          <div class="sim-row">
            ${field('Filter length M (taps)', '<input id="lmM" type="number" min="1" max="256" step="1" value="8">', 'lmM')}
            ${field('J<sub>min</sub> (noise floor \u03c3\u03b7\u00b2)', '<input id="lmJmin" type="number" min="0" step="0.1" value="0.1">', 'lmJmin')}
          </div>
          <div class="sim-btns">
            <button type="button" class="sim-btn on" data-lm="1.8,0.2,0.2,8,0.1">Safe \u03bc = 0.2</button>
            <button type="button" class="sim-btn" data-lm="1.8,0.2,1.0,8,0.1">Risky \u03bc = 1.0 (mean-ok, ms-fail)</button>
          </div>
          <svg id="lmSvg" class="sim-svg" viewBox="0 0 360 110" aria-label="Modal decay curves"></svg>
        </div>
        <div class="sim-panel">
          <h4>Bounds checked (Tr(R) \u2248 (\u03bb_max+\u03bb_min) model)</h4>
          <div class="sim-out" id="lmOut"></div>
          <div id="lmMsg"></div>
        </div>
      </div>
    `);
    const lmaxEl = host.querySelector('#lmLmax'), lminEl = host.querySelector('#lmLmin'), muEl = host.querySelector('#lmMu'), mEl = host.querySelector('#lmM'), jEl = host.querySelector('#lmJmin');
    const muOut = host.querySelector('#lmMuOut'), out = host.querySelector('#lmOut'), msg = host.querySelector('#lmMsg'), svgEl = host.querySelector('#lmSvg');
    function update() {
      const lmax = Math.max(0.01, numVal(lmaxEl, 1.8));
      const lmin = Math.max(0.001, Math.min(numVal(lminEl, 0.2), lmax));
      const mu = clamp(numVal(muEl, 0.2), 0.001, 5);
      const M = Math.max(1, Math.round(numVal(mEl, 8)));
      const jmin = Math.max(0, numVal(jEl, 0.1));
      muOut.textContent = fmt(mu, 2);

      const trApprox = lmax + lmin + Math.max(0, M - 2) * ((lmax + lmin) / 2);
      const meanBound = 2 / lmax;
      const msBound = 2 / trApprox;
      const meanOk = mu < meanBound;
      const msOk = mu < msBound;
      const fMax = 1 - mu * lmax;
      const fMin = 1 - mu * lmin;
      const misadj = (mu / 2) * trApprox;
      const emse = misadj * jmin;

      out.innerHTML = [
        stat('Mean bound 2/\u03bb_max', fmt(meanBound, 4), meanOk ? 'PASS: \u03bc inside mean bound' : 'FAIL: mean diverges', meanOk ? 'good' : 'warn'),
        stat('Mean-sq bound 2/Tr(R)', fmt(msBound, 4), msOk ? 'PASS: \u03bc inside ms bound' : 'FAIL: variance diverges', msOk ? 'good' : 'warn'),
        stat('Slow-mode factor 1\u2212\u03bc\u03bb_min', fmt(fMin, 4), `\u03c4 \u2248 ${Math.abs(1 - fMin) > 1e-9 ? fmt(1 / Math.abs(mu * lmin), 1) : '\u221e'} samples`),
        stat('Fast-mode factor 1\u2212\u03bc\u03bb_max', fmt(fMax, 4), 'Must satisfy |factor| < 1', Math.abs(fMax) < 1 ? 'accent' : 'warn'),
        stat('Misadjustment M \u2248 \u03bcTr(R)/2', fmt(misadj, 4), `EMSE \u2248 ${fmt(emse, 4)} (J\u221e \u2248 ${fmt(jmin + emse, 4)})`, 'info', true)
      ].join('');

      msg.innerHTML = !meanOk
        ? '<p class="sim-error">Mean divergence: a mode has |1-\u03bc\u03bb| \u2265 1. Reduce \u03bc below 2/\u03bb_max.</p>'
        : !msOk
          ? '<p class="sim-error">Mean converges but mean-square diverges (\u03bc \u2265 2/Tr(R)): coefficients dance with growing variance. Reduce \u03bc.</p>'
          : `<p class="sim-ok">Stable in mean and mean-square. Spread \u03c7 = \u03bb_max/\u03bb_min = ${fmt(lmax / lmin, 1)} \u2014 slow mode needs ~${fmt(1/Math.max(mu*lmin,1e-9),0)} samples.</p>`;

      const curve = (lam) => {
        let pts = '';
        for (let i = 0; i <= 60; i++) {
          const n = i * 8;
          const val = Math.pow(Math.abs(1 - mu * lam), n);
          const y = val >= 1 ? 14 : 14 + (1 - val) * 72;
          pts += (i === 0 ? 'M' : 'L') + (16 + i * 5.4).toFixed(1) + ',' + y.toFixed(1) + ' ';
        }
        return pts;
      };
      svgEl.innerHTML = `<line x1="16" y1="86" x2="344" y2="86" stroke="#94a3b8"/><path d="${curve(lmin)}" fill="none" stroke="#d97706" stroke-width="2.2"/><path d="${curve(lmax)}" fill="none" stroke="#0284c7" stroke-width="2.2"/><text x="340" y="104" text-anchor="end" class="dg-mono" style="font-size:9.5px">samples n (decay of |v_i[n]|)</text>`;
    }
    host.querySelectorAll('[data-lm]').forEach((b) => b.addEventListener('click', () => {
      const [a, b2, mu, m, j] = b.dataset.lm.split(',');
      lmaxEl.value = a; lminEl.value = b2; muEl.value = mu; mEl.value = m; jEl.value = j;
      host.querySelectorAll('[data-lm]').forEach((x) => x.classList.toggle('on', x === b));
      update();
    }));
    [lmaxEl, lminEl, muEl, mEl, jEl].forEach((el) => el.addEventListener('input', update));
    update();
  });

  /* 3. 2x2 symmetric eigen-structure (m1-4 / m4) */
  define('sim-eigen', {
    title: '2\u00d72 Symmetric Eigen-Structure: \u03bb\u00b9, \u03bb\u2082, Eigenvectors & Spread',
    icon: '\u03bb',
    blurb: 'Closed-form eigenvalues for [[a,b],[b,c]], orthonormal eigenvectors, trace/determinant checks, and condition spread \u03c7.'
  }, function (host) {
    host.innerHTML = shell('sim-eigen', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>Symmetric matrix A = [[a, b], [b, c]]</h4>
          <div class="sim-row">
            ${field('a = A<sub>11</sub>', '<input id="egA" type="number" step="0.25" value="4">', 'egA')}
            ${field('b = A<sub>12</sub> = A<sub>21</sub>', '<input id="egB" type="number" step="0.25" value="1">', 'egB')}
          </div>
          ${field('c = A<sub>22</sub>', '<input id="egC" type="number" step="0.25" value="3">', 'egC')}
          <div class="sim-btns">
            <button type="button" class="sim-btn on" data-eg="4,1,3">A=[[4,1],[1,3]]</button>
            <button type="button" class="sim-btn" data-eg="1,0.5,1">Correlation-like [[1,.5],[.5,1]]</button>
            <button type="button" class="sim-btn" data-eg="2,2,2">Singular [[2,2],[2,2]] (\u03bb\u2082=0)</button>
          </div>
          <div id="egMsg"></div>
        </div>
        <div class="sim-panel">
          <h4>Eigendecomposition A = Q \u039b Q\u1d40</h4>
          <div class="sim-out" id="egOut"></div>
          <div class="sim-kv" id="egKv"></div>
        </div>
      </div>
    `);
    const aEl = host.querySelector('#egA'), bEl = host.querySelector('#egB'), cEl = host.querySelector('#egC');
    const out = host.querySelector('#egOut'), kv = host.querySelector('#egKv'), msg = host.querySelector('#egMsg');
    function update() {
      const a = numVal(aEl, 4), b = numVal(bEl, 1), c = numVal(cEl, 3);
      const mid = (a + c) / 2;
      const disc = Math.sqrt(Math.max(0, ((a - c) / 2) ** 2 + b * b));
      const l1 = mid + disc, l2 = mid - disc;
      const det = a * c - b * b;
      let v1, v2;
      if (Math.abs(b) < 1e-12) { v1 = [1, 0]; v2 = [0, 1]; }
      else {
        v1 = [b, l1 - a]; v2 = [b, l2 - a];
        const n1 = Math.hypot(v1[0], v1[1]) || 1; v1 = [v1[0] / n1, v1[1] / n1];
        const n2 = Math.hypot(v2[0], v2[1]) || 1; v2 = [v2[0] / n2, v2[1] / n2];
      }
      const lmax = Math.max(l1, l2), lmin = Math.min(l1, l2);
      const spread = lmin > 1e-9 ? lmax / lmin : Infinity;
      out.innerHTML = [
        stat('\u03bb\u2081, \u03bb\u2082', `${fmt(l1, 4)}, ${fmt(l2, 4)}`, 'Roots of \u03bb\u00b2 \u2212 Tr(A)\u03bb + det(A) = 0', 'accent'),
        stat('Spread \u03c7 = \u03bb_max/\u03bb_min', Number.isFinite(spread) ? fmt(spread, 2) : '\u221e (singular)', lmin <= 1e-9 ? 'Rank deficient' : '1 = white / spherical MSE', lmin > 1e-9 && lmax > 0 ? '' : 'warn'),
        stat('q\u2081 (for \u03bb\u2081)', `[${fmt(v1[0])}, ${fmt(v1[1])}]`, 'Unit-norm eigenvector'),
        stat('q\u2082 (for \u03bb\u2082)', `[${fmt(v2[0])}, ${fmt(v2[1])}]`, 'Orthogonal: q\u2081\u00b7q\u2082 = 0')
      ].join('');
      kv.innerHTML = `
        <div class="kv-row"><span>Trace check: \u03bb\u2081+\u03bb\u2082 vs a+c</span><span>${fmt(l1 + l2)} = ${fmt(a + c)}</span></div>
        <div class="kv-row"><span>Det check: \u03bb\u2081\u03bb\u2082 vs ac\u2212b\u00b2</span><span>${fmt(l1 * l2)} = ${fmt(det)}</span></div>
        <div class="kv-row"><span>Orthogonality q\u2081\u00b7q\u2082</span><span>${fmt(v1[0] * v2[0] + v1[1] * v2[1], 6)}</span></div>
      `;
      msg.innerHTML = lmin <= 1e-9
        ? '<p class="sim-error">Singular / PSD-boundary matrix: one eigenvalue is zero \u2014 R is not invertible, Wiener solution not unique.</p>'
        : (lmax > 0 && lmin > 0 ? '<p class="sim-ok">Positive-definite: both eigenvalues &gt; 0, A invertible, MSE bowl has unique minimum.</p>' : '<p class="sim-error">Indefinite matrix (eigenvalues of opposite sign): cannot be a valid correlation matrix R.</p>');
    }
    host.querySelectorAll('[data-eg]').forEach((btn) => btn.addEventListener('click', () => {
      const [a, b, c] = btn.dataset.eg.split(',');
      aEl.value = a; bEl.value = b; cEl.value = c;
      host.querySelectorAll('[data-eg]').forEach((x) => x.classList.toggle('on', x === btn));
      update();
    }));
    [aEl, bEl, cEl].forEach((el) => el.addEventListener('input', update));
    update();
  });

  /* 4. RLS forgetting factor memory (m6) */
  define('sim-rls', {
    title: 'RLS Forgetting Factor: Effective Memory & Sample Weights',
    icon: '\u03bb',
    blurb: 'Exponential weights \u03bb^(n\u2212i): effective memory N_eff \u2248 1/(1\u2212\u03bb), half-life, and weight of a sample k steps old.'
  }, function (host) {
    host.innerHTML = shell('sim-rls', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>Forgetting factor \u03bb \u2208 (0, 1]</h4>
          ${field('Forgetting factor \u03bb', '<input id="rlLam" type="range" min="0.80" max="0.999" step="0.001" value="0.98">', 'rlLam', '0.980')}
          ${field('Sample age k (steps ago)', '<input id="rlK" type="number" min="0" max="500" step="1" value="25">', 'rlK')}
          <div class="sim-btns">
            <button type="button" class="sim-btn" data-rl="0.90">\u03bb=0.90 (fast track)</button>
            <button type="button" class="sim-btn on" data-rl="0.98">\u03bb=0.98</button>
            <button type="button" class="sim-btn" data-rl="0.995">\u03bb=0.995 (long memory)</button>
            <button type="button" class="sim-btn" data-rl="1">\u03bb=1 (infinite memory)</button>
          </div>
          <svg id="rlSvg" class="sim-svg" viewBox="0 0 360 100" aria-label="Exponential weighting curve"></svg>
        </div>
        <div class="sim-panel">
          <h4>Memory statistics</h4>
          <div class="sim-out" id="rlOut"></div>
          <div id="rlMsg"></div>
        </div>
      </div>
    `);
    const lamEl = host.querySelector('#rlLam'), kEl = host.querySelector('#rlK');
    const lamOut = host.querySelector('#rlLamOut'), out = host.querySelector('#rlOut'), msg = host.querySelector('#rlMsg'), svgEl = host.querySelector('#rlSvg');
    function update() {
      const lam = clamp(numVal(lamEl, 0.98), 0.5, 1);
      const k = Math.max(0, Math.round(numVal(kEl, 25)));
      lamOut.textContent = lam >= 1 ? '1.000' : fmt(lam, 3);
      const neff = lam >= 1 ? Infinity : 1 / (1 - lam);
      const half = lam >= 1 ? Infinity : Math.log(0.5) / Math.log(lam);
      const wk = Math.pow(lam, k);
      const cum = lam >= 1 ? 1 : 1 - Math.pow(lam, k + 1);

      out.innerHTML = [
        stat('Effective memory N_eff', Number.isFinite(neff) ? `${fmt(neff, 1)} samples` : 'Infinite', 'N_eff \u2248 1/(1\u2212\u03bb)'),
        stat('Half-life (weight = 0.5)', Number.isFinite(half) ? `${fmt(half, 1)} samples` : '\u221e', 'ln(0.5) / ln(\u03bb)'),
        stat(`Weight of sample ${k} steps ago`, fmt(wk, 5), `\u03bb^${k}`, 'accent'),
        stat('Cumulative weight (0..k)', `${fmt(cum * 100, 2)}%`, 'Share of window captured', 'good')
      ].join('');
      msg.innerHTML = lam >= 1
        ? '<p class="sim-ok">\u03bb = 1: stationary assumption. All past samples equal weight; lowest variance, slowest tracking.</p>'
        : neff < 30
          ? '<p class="sim-error">Very short memory: fast tracking but noisy estimates (high variance). Typical tracking uses 0.95\u20130.999.</p>'
          : '<p class="sim-ok">Practical tracking range. Larger \u03bb \u2192 smoother estimate, slower change response.</p>';

      let pts = '';
      const kmax = Math.min(200, Math.max(30, Math.round(neff * 1.5) || 60));
      for (let i = 0; i <= 60; i++) {
        const age = (i / 60) * kmax;
        const w = Math.pow(lam, age);
        pts += (i === 0 ? 'M' : 'L') + (16 + i * 5.5).toFixed(1) + ',' + (86 - w * 68).toFixed(1) + ' ';
      }
      svgEl.innerHTML = `<line x1="16" y1="86" x2="344" y2="86" stroke="#94a3b8"/><path d="${pts}" fill="none" stroke="#6d28d9" stroke-width="2.4"/><text x="340" y="98" text-anchor="end" class="dg-mono" style="font-size:9.5px">weight \u03bb^(age) vs age</text>`;
    }
    host.querySelectorAll('[data-rl]').forEach((b) => b.addEventListener('click', () => {
      lamEl.value = b.dataset.rl;
      host.querySelectorAll('[data-rl]').forEach((x) => x.classList.toggle('on', x === b));
      update();
    }));
    [lamEl, kEl].forEach((el) => el.addEventListener('input', update));
    update();
  });
})();
