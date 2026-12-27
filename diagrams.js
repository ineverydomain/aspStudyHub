/* =========================================================
   ASP Study Hub — original SVG diagrams
   Every function returns a complete inline <svg>.
   ========================================================= */
(function () {
  'use strict';
  const D = {};
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const svg = (w, h, inner, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label || 'Concept diagram')}" preserveAspectRatio="xMidYMid meet">${inner}</svg>`;
  const rect = (x, y, w, h, cls = 'dg-box', rx = 12, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cls}" ${extra}/>`;
  const txt = (x, y, str, cls = 'dg-text', anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}" ${extra}>${str}</text>`;
  const box = (x, y, w, h, l1, l2 = '', cls = 'dg-box', opts = {}) => {
    const { rx = 11, cls1 = 'dg-text', cls2 = 'dg-sub', fs1 = '' } = opts;
    const st1 = fs1 ? ` style="font-size:${fs1}px"` : '';
    if (!l2) return rect(x, y, w, h, cls, rx) + txt(x + w / 2, y + h / 2 + 4.5, l1, cls1, 'middle', st1);
    return rect(x, y, w, h, cls, rx) + txt(x + w / 2, y + h / 2 - 3, l1, cls1, 'middle', st1) + txt(x + w / 2, y + h / 2 + 13, l2, cls2);
  };
  const navyBox = (x, y, w, h, lines, cls = 'dg-box-navy') => {
    let out = rect(x, y, w, h, cls, 13);
    lines.forEach((l, i) => { out += txt(x + w / 2, y + 23 + i * 19, l, i === 0 ? 'dg-text-light' : 'dg-sub-light'); });
    return out;
  };
  const arr = (x1, y1, x2, y2, cls = 'dg-line dg-arrow') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
  const path = (d, cls = 'dg-line', extra = '') => `<path d="${d}" class="${cls}" ${extra}/>`;
  const line = (x1, y1, x2, y2, cls = 'dg-line', extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" ${extra}/>`;
  const circle = (cx, cy, r, cls = 'dg-box', extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" class="${cls}" ${extra}/>`;
  const sum = (cx, cy, r = 16) => `${circle(cx, cy, r, 'dg-box-accent')}${txt(cx, cy + 5, '\u03a3', 'dg-mono')}`;
  const mixerX = (cx, cy, r = 15) => `${circle(cx, cy, r, 'dg-box-teal')}${line(cx - 9, cy - 9, cx + 9, cy + 9, 'dg-line')}${line(cx - 9, cy + 9, cx + 9, cy - 9, 'dg-line')}`;

  /* 1 ─ m1-1 Adaptive filter closed loop */
  D['adaptive-loop'] = () => svg(820, 300, `
    ${txt(410, 24, 'Canonical Closed-Loop Adaptive Filter (FIR + Adaptation)', 'dg-text')}
    ${box(24, 66, 150, 54, 'Input x[n]', 'delay line -> x[n]', 'dg-box-teal')}
    ${box(214, 54, 190, 78, 'Adjustable FIR Filter', 'w[n] = [w0..wp]^T', 'dg-box-accent')}
    ${sum(462, 93, 17)}
    ${txt(462, 128, 'e[n] = d[n] - y[n]', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${box(520, 66, 140, 54, 'Output y[n]', 'estimate of d[n]', 'dg-box')}
    ${box(700, 66, 100, 54, 'Desired d[n]', 'training / decision', 'dg-box-gold')}
    ${arr(174, 93, 214, 93)}${arr(404, 93, 445, 93)}${arr(479, 93, 520, 93)}${arr(750, 120, 750, 190)}${arr(750, 190, 462, 190)}${arr(462, 190, 462, 110)}
    ${arr(700, 93, 690, 93)}
    ${path('M760 93 H462', 'dg-line-soft')}
    ${box(214, 200, 270, 60, 'Weight Adaptation Algorithm', 'LMS / NLMS / RLS  (uses x[n], e[n])', 'dg-box-blue')}
    ${path('M309 200 V132', 'dg-line-teal dg-arrow-teal')}
    ${path('M404 93 V230 H484', 'dg-line-accent dg-arrow-accent')}
    ${txt(500, 222, '+/- control', 'dg-sub')}
    ${txt(410, 282, 'Two processes run every sample: (1) FILTERING  y = w^T x    (2) ADAPTATION  w <- w + correction(x, e)', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
  `, 'Closed-loop adaptive filter structure');

  /* 2 ─ m1-1/m1-2 Applications modes */
  D['adapt-apps'] = () => svg(820, 290, `
    ${box(24, 36, 238, 58, '1. System Identification', 'unknown plant h  ||  w -> h', 'dg-box-teal')}
    ${box(24, 116, 238, 58, '2. Adaptive Noise Cancellation', 'primary = s+n  |  ref = n only', 'dg-box-accent')}
    ${box(24, 196, 238, 58, '3. Echo Cancellation', 'ref = far-end speech', 'dg-box-gold')}
    ${box(300, 36, 238, 58, '4. Channel Equalisation', 'training / decision-directed', 'dg-box-blue')}
    ${box(300, 116, 238, 58, '5. ALE (Line Enhancement)', 'd=x[n], taps from x[n-D]', 'dg-box')}
    ${box(300, 196, 238, 58, '6. Smart Antenna / Beamforming', 'spatial weights w^H x', 'dg-box-red')}
    ${navyBox(570, 36, 226, 218, ['TRAINING vs TRACKING', 'Training: known d[n]', '(pilot symbols)', 'Tracking: d[n] = decision', 'slicer output d-hat[n]', 'e = d-hat - y keeps adapting'])}
    ${txt(410, 282, 'Same FIR + error loop in every application \u2014 only the choice of x[n] and d[n] changes.', 'dg-sub')}
  `, 'Adaptive filter applications and training versus tracking modes');

  /* 3 ─ m1-3 Autocorrelation, PSD, Wiener-Khinchin */
  D['acf-psd'] = () => svg(820, 280, `
    ${txt(205, 24, 'Autocorrelation r_x[k] (even, max at k=0)', 'dg-text')}
    ${path('M 60 210 C 110 90, 150 60, 205 58 C 260 60, 300 90, 350 210', 'dg-line-accent')}
    ${line(40, 210, 375, 210, 'dg-line')}
    ${line(205, 40, 205, 214, 'dg-line-soft')}
    ${circle(205, 58, 5, 'dg-box-accent')}
    ${txt(205, 48, 'r_x[0] = E|x[n]|^2 (power)', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${txt(205, 234, '|r_x[k]| <= r_x[0]  |  r_x[-k] = r_x[k] (real)', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(205, 254, 'White noise: r = sigma^2 delta[k]', 'dg-sub')}

    ${line(420, 20, 420, 262, 'dg-line-soft')}
    ${txt(618, 24, 'PSD Phi_x(e^{jw}) >= 0  (Wiener-Khinchin)', 'dg-text')}
    ${path('M 470 210 L 540 90 L 580 130 L 640 70 L 700 120 L 770 210', 'dg-line-teal')}
    ${line(460, 210, 785, 210, 'dg-line')}
    ${line(460, 60, 460, 214, 'dg-line')}
    ${txt(470, 232, '-pi', 'dg-mono-muted')}${txt(620, 232, 'w', 'dg-mono')}${txt(775, 232, '+pi', 'dg-mono-muted')}
    ${txt(618, 254, 'r_x[0] = (1/2pi) int Phi dw', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
  `, 'Autocorrelation symmetry and nonnegative power spectrum');

  /* 4 ─ m1-4 Correlation matrix, eigenvalues, MSE bowl */
  D['corr-matrix'] = () => svg(820, 290, `
    <g font-family="JetBrains Mono, monospace" font-size="11px" fill="var(--ink)">
      <rect x="70" y="52" width="238" height="132" rx="10" fill="var(--surface-2)" stroke="var(--line-strong)"/>
      <text x="189" y="42" text-anchor="middle" class="dg-text">R = E[x[n] x^T[n]]  (Toeplitz, symmetric)</text>
      <text x="90" y="84">r0</text><text x="150" y="84">r1</text><text x="210" y="84">r2</text><text x="265" y="84">...</text>
      <text x="90" y="116">r1</text><text x="150" y="116">r0</text><text x="210" y="116">r1</text><text x="265" y="116">...</text>
      <text x="90" y="148">r2</text><text x="150" y="148">r1</text><text x="210" y="148">r0</text><text x="265" y="148">...</text>
      <text x="90" y="172">.</text><text x="150" y="172">.</text><text x="210" y="172">.</text><text x="265" y="172">.</text>
    </g>
    ${txt(189, 212, 'Hermitian/symmetric, PSD: u^T R u >= 0', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(189, 232, 'Tr(R) = (p+1) r_x[0] = sum lambda_i', 'dg-mono', 'middle', 'style="font-size:10.5px"')}

    ${line(400, 20, 400, 268, 'dg-line-soft')}
    ${txt(612, 24, 'MSE Bowl: J = Jmin + sum lambda_i v_i^2', 'dg-text')}
    ${ellipseBowl(612, 150)}
    ${txt(612, 232, 'chi(R) = lambda_max/lambda_min >> 1  => long canyon', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(612, 254, 'lambda_max = steep wall, lambda_min = slow floor', 'dg-sub')}
  `, 'Toeplitz correlation matrix and eigenvalue-governed MSE surface');
  function ellipseBowl(cx, cy) {
    let s = '';
    [26, 48, 70, 92].forEach((ry, i) => {
      const rx = ry * (2.4 - i * 0.28);
      s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(0)}" ry="${ry}" fill="none" stroke="${i === 3 ? 'var(--accent)' : 'var(--line-strong)'}" stroke-width="${i === 3 ? 2.2 : 1.3}"/>`;
    });
    s += `<circle cx="${cx}" cy="${cy}" r="5" fill="var(--accent)"/>${txt(cx, cy + 26, 'w_opt', 'dg-mono')}`;
    s += `<path d="M${cx - 150} ${cy - 80} Q ${cx - 40} ${cy - 30} ${cx} ${cy} Q ${cx + 90} ${cy + 35} ${cx + 160} ${cy + 85}" fill="none" stroke="var(--teal)" stroke-width="2" stroke-dasharray="5 3"/>`;
    return s;
  }

  /* 5 ─ m2-1/m2-2 Wiener FIR transversal */
  D['wiener-fir'] = () => svg(820, 280, `
    ${txt(410, 24, 'FIR Wiener Filter (Transversal Structure)', 'dg-text')}
    ${circle(70, 70, 6, 'dg-box-teal')}${txt(70, 92, 'x[n]', 'dg-mono')}
    ${path('M70 70 H700', 'dg-line')}
    ${''}
    ${circle(170, 70, 5, 'dg-box')}${circle(270, 70, 5, 'dg-box')}${circle(370, 70, 5, 'dg-box')}${circle(470, 70, 5, 'dg-box')}${circle(570, 70, 5, 'dg-box')}
    ${txt(170, 58, 'z^-1', 'dg-mono-muted')}${txt(270, 58, 'z^-1', 'dg-mono-muted')}${txt(370, 58, 'z^-1', 'dg-mono-muted')}${txt(470, 58, 'z^-1', 'dg-mono-muted')}
    ${mixerX(70, 130, 15)}${mixerX(170, 130, 15)}${mixerX(270, 130, 15)}${mixerX(370, 130, 15)}${mixerX(470, 130, 15)}
    ${txt(70, 162, 'w0', 'dg-mono')}${txt(170, 162, 'w1', 'dg-mono')}${txt(270, 162, 'w2', 'dg-mono')}${txt(370, 162, 'wk', 'dg-mono')}${txt(470, 162, 'wp', 'dg-mono')}
    ${''}
    ${arr(70, 76, 70, 115)}${arr(170, 75, 170, 115)}${arr(270, 75, 270, 115)}${arr(370, 75, 370, 115)}${arr(470, 75, 470, 115)}
    ${path('M70 145 H560 V130', 'dg-line')}
    ${path('M170 145 H560', 'dg-line-soft')}${path('M270 145 H560', 'dg-line-soft')}${path('M370 145 H560', 'dg-line-soft')}${path('M470 145 H560', 'dg-line-soft')}
    ${sum(600, 130, 22)}
    ${arr(622, 130, 700, 130)}
    ${box(700, 104, 100, 52, 'y[n]', 'w^T x[n]', 'dg-box-accent', { fs1: 12 })}
    ${box(700, 196, 100, 52, 'e[n]', 'd[n] - y[n]', 'dg-box-gold', { fs1: 12 })}
    ${arr(750, 156, 750, 196)}
    ${txt(410, 268, 'y[n] = w0 x[n] + w1 x[n-1] + ... + wp x[n-p]      e[n] = d[n] - y[n]      J(w) = E[e^2]', 'dg-mono', 'middle', 'style="font-size:11px"')}
  `, 'FIR transversal Wiener filter with delay line taps and summer');

  /* 6 ─ m2-5 LMS flow graph */
  D['lms-flow'] = () => svg(820, 300, `
    ${box(24, 60, 150, 52, 'x[n] vector', 'regressor taps', 'dg-box-teal')}
    ${box(220, 60, 170, 52, 'Inner Product', 'y[n] = w^T[n] x[n]', 'dg-box-accent')}
    ${box(436, 60, 150, 52, 'Output y[n]', '', 'dg-box')}
    ${mixerX(586, 86, 16)}
    ${box(640, 60, 156, 52, 'Error e[n]', 'd[n] - y[n]', 'dg-box-gold')}
    ${arr(174, 86, 220, 86)}${arr(390, 86, 436, 86)}${arr(512, 86, 586, 86)}
    ${arr(586, 86, 640, 86, 'dg-line dg-arrow')}
    ${box(220, 170, 220, 58, 'Instantaneous Gradient', '-2 e[n] x[n]  (no R, p needed)', 'dg-box-blue')}
    ${box(486, 170, 220, 58, 'Weight Update', 'w[n+1] = w[n] + mu e[n] x[n]', 'dg-box-accent')}
    ${navyBox(24, 170, 150, 58, ['mu Step-Size', 'small = smooth/slow', 'large = fast/noisy'])}
    ${arr(500, 112, 330, 170, 'dg-line-gold dg-arrow-gold')}
    ${arr(440, 199, 486, 199)}
    ${path('M596 170 V142 H305', 'dg-line-accent dg-arrow-accent')}
    ${txt(410, 282, 'LMS = steepest descent with expected gradient replaced by one-sample estimate.', 'dg-sub')}
  `, 'LMS algorithm signal-flow graph');

  /* 7 ─ m3-1/m3-2 Convergence modes + EMSE trade-off */
  D['lms-convergence'] = () => svg(820, 290, `
    ${txt(205, 24, 'Modal Decay: v_i[n] = (1 - mu lambda_i)^n v_i[0]', 'dg-text')}
    ${path('M 60 60 C 130 150, 170 200, 350 215', 'dg-line-accent')}
    ${path('M 60 60 C 170 170, 250 205, 350 215', 'dg-line-teal')}
    ${path('M 60 60 L 350 215', 'dg-line-gold')}
    ${line(50, 220, 370, 220, 'dg-line')}${line(50, 50, 50, 224, 'dg-line')}
    ${txt(205, 242, 'samples n  -->', 'dg-sub')}
    ${txt(160, 140, 'lambda_min: slow mode', 'dg-mono', 'start', 'style="font-size:10px"')}
    ${txt(160, 165, 'lambda_max: fast mode', 'dg-mono', 'start', 'style="font-size:10px"')}
    ${txt(110, 190, '|1-mu lambda| >= 1: diverge', 'dg-mono-muted', 'start', 'style="font-size:10px"')}

    ${line(420, 20, 420, 268, 'dg-line-soft')}
    ${txt(618, 24, 'Trade-off: Speed vs Steady-State Noise', 'dg-text')}
    ${arr(460, 220, 460, 56, 'dg-line dg-arrow')}
    ${arr(460, 220, 776, 220, 'dg-line dg-arrow')}
    ${txt(452, 66, 'J(n)', 'dg-mono', 'end')}
    ${txt(786, 236, 'mu -->', 'dg-mono', 'end')}
    ${path('M470 150 Q 600 120, 700 150 Q 750 170, 770 200', 'dg-line-accent')}
    ${circle(470, 150, 5, 'dg-box-accent')}${txt(478, 140, 'Jmin (Wiener floor)', 'dg-sub', 'start')}
    ${txt(620, 110, 'J(oo) = Jmin + Jex(mu)', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(618, 254, 'EMSE ~ (mu/2) Tr(R) sigma_eta^2 (small mu)', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
  `, 'LMS modal convergence rates and excess MSE trade-off');

  /* 8 ─ m3-4 NLMS / Sign variants */
  D['nlms-sign'] = () => svg(820, 280, `
    ${txt(410, 24, 'LMS Variants: Normalise, Sign, Block', 'dg-text')}
    ${box(24, 56, 238, 64, 'NLMS', 'mu~ / (eps + ||x||^2) * e x', 'dg-box-accent')}
    ${box(24, 144, 238, 64, 'Sign-Error LMS', 'mu x[n] sgn(e[n])', 'dg-box-teal')}
    ${box(24, 232, 238, 44, 'Sign-Sign LMS', 'mu sgn(x) sgn(e)', 'dg-box-gold')}
    ${box(300, 56, 238, 64, 'Leaky LMS', '(1-mu*leak) w + mu e x', 'dg-box-blue')}
    ${box(300, 144, 238, 64, 'Block LMS', 'update once per block L', 'dg-box')}
    ${box(300, 232, 238, 44, 'Complex LMS', 'w + mu e* x  (conj.)', 'dg-box-red')}
    ${navyBox(576, 56, 220, 220, ['WHEN TO USE WHAT', 'Signal power varies -> NLMS', 'Cheap hardware -> Sign LMS', 'Long filter / FFT -> Block/FDAF', 'Correlated input -> APA / lattice', 'Complex baseband -> conj. LMS'])}
  `, 'Adaptive LMS variants: NLMS, sign LMS, block LMS and complex LMS');

  /* 9 ─ m4-2/m4-3 Projection + Gram-Schmidt */
  D['projection'] = () => svg(820, 290, `
    ${txt(270, 24, 'Orthogonal Projection: d = d-hat + e,  e perp W', 'dg-text')}
    ${circle(120, 236, 28, 'dg-box-navy')}${txt(120, 240, 'd', 'dg-text-light')}
    ${path('M120 236 L380 90', 'dg-line-accent')}
    ${path('M120 236 L300 236', 'dg-line')}
    ${circle(300, 236, 7, 'dg-box-teal')}${txt(300, 256, 'd-hat = P_W(d)', 'dg-mono')}
    ${path('M300 236 L380 90', 'dg-line-gold')}
    ${line(36, 236, 470, 236, 'dg-line-soft')}
    ${txt(386, 128, 'e (perp, min norm)', 'dg-mono', 'start', 'style="font-size:10.5px"')}
    <path d="M 292 236 L 292 222 M 278 222 L 292 222" stroke="var(--ink)" stroke-width="1.6" fill="none"/>

    ${line(500, 20, 500, 268, 'dg-line-soft')}
    ${txt(660, 24, 'Gram-Schmidt: orthogonalise taps', 'dg-text')}
    ${box(540, 52, 240, 44, 'q1 = x1 / ||x1||', '', 'dg-box-teal', { fs1: 11 })}
    ${box(540, 108, 240, 44, 'q~2 = x2 - <x2,q1> q1', '', 'dg-box-accent', { fs1: 11 })}
    ${box(540, 164, 240, 44, 'qk = residual / ||residual||', '', 'dg-box-gold', { fs1: 11 })}
    ${txt(660, 236, 'Backward errors = automatic GS', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(660, 256, 'X = Q R  (QR decomposition)', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
  `, 'Orthogonal projection geometry and Gram-Schmidt orthogonalisation');

  /* 10 ─ m5-1 Forward/backward prediction + lattice stage */
  D['lattice-stage'] = () => svg(820, 300, `
    ${txt(410, 24, 'One Lattice Stage (Order p -> p+1)', 'dg-text')}
    ${box(24, 56, 170, 52, 'e_f^p[n]', 'forward error', 'dg-box-teal')}
    ${box(24, 160, 170, 52, 'e_b^p[n-1]', 'delayed backward err', 'dg-box')}
    ${mixerX(280, 82, 15)}${txt(280, 112, 'K_p+1', 'dg-mono-muted')}
    ${mixerX(280, 186, 15)}${txt(280, 216, 'K*_p+1', 'dg-mono-muted')}
    ${circle(390, 82, 16, 'dg-box-accent')}${txt(390, 86, '\u2212', 'dg-text')}
    ${circle(390, 186, 16, 'dg-box-accent')}${txt(390, 190, '\u2212', 'dg-text')}
    ${box(440, 56, 170, 52, 'e_f^{p+1}[n]', 'order p+1', 'dg-box-accent')}
    ${box(440, 160, 170, 52, 'e_b^{p+1}[n]', 'order p+1', 'dg-box-gold')}
    ${arr(194, 82, 360, 82)}${arr(194, 186, 360, 186)}
    ${arr(295, 82, 374, 82)}${arr(295, 186, 374, 186)}
    ${arr(406, 82, 440, 82)}${arr(406, 186, 440, 186)}
    ${path('M280 97 V300 H390', 'dg-line-soft')}
    ${box(650, 110, 146, 90, '|K| < 1', 'Cauchy-Schwarz bound', 'dg-box-red', { fs1: 12 })}
    ${txt(410, 282, 'e_f^{p+1} = e_f^p - K_{p+1} e_b^p[n-1]      e_b^{p+1} = e_b^p[n-1] - K*_{p+1} e_f^p[n]', 'dg-mono', 'middle', 'style="font-size:11px"')}
  `, 'Stochastic lattice stage recursions with reflection coefficient');

  /* 11 ─ m5-2 AR/MA/ARMA generators */
  D['ar-ma-arma'] = () => svg(820, 290, `
    ${txt(136, 24, 'AR(p): poles, feedback only', 'dg-text')}
    ${circle(60, 90, 14, 'dg-box-gold')}${txt(60, 94, '+', 'dg-mono')}
    ${box(110, 66, 110, 48, 'x[n]', 'output sample', 'dg-box-teal')}
    ${path('M220 90 H280 V150 H80 V104', 'dg-line-accent dg-arrow-accent')}
    ${box(170, 140, 110, 30, '-a1 ... -ap', '', 'dg-box-soft', { fs1: 11 })}
    ${txt(76, 140, 'u[n]', 'dg-mono')}
    ${txt(136, 210, 'x[n] = --sum a_k x[n-k] + u[n]', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(136, 232, 'PSD peaks at resonances', 'dg-sub')}

    ${line(305, 20, 305, 268, 'dg-line-soft')}
    ${txt(450, 24, 'MA(q): zeros, feedforward only', 'dg-text')}
    ${circle(345, 90, 14, 'dg-box-gold')}${txt(345, 94, 'u[n]', 'dg-mono-muted', 'middle', 'style="font-size:9px"')}
    ${box(380, 66, 110, 48, 'FIR H(z)', 'B(z)', 'dg-box-accent')}
    ${box(520, 66, 110, 48, 'x[n]', '', 'dg-box-teal')}
    ${arr(359, 90, 380, 90)}${arr(490, 90, 520, 90)}
    ${txt(450, 140, 'taps: b1 ... bq on u[n-k]', 'dg-sub')}
    ${txt(450, 210, 'x[n] = u[n] + sum b_k u[n-k]', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(450, 232, 'Always stable (FIR)', 'dg-sub')}

    ${line(650, 20, 650, 268, 'dg-line-soft')}
    ${txt(735, 24, 'ARMA(p,q): both', 'dg-text')}
    ${circle(685, 90, 14, 'dg-box-gold')}${txt(685, 94, '+', 'dg-mono')}
    ${box(715, 66, 90, 48, 'x[n]', '', 'dg-box-teal', { fs1: 11 })}
    ${path('M755 114 V150 H700 V104', 'dg-line-accent')}
    ${txt(735, 210, 'x + sum a x = u + sum b u', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${txt(735, 232, 'peaks AND zeros', 'dg-sub')}
  `, 'AR, MA and ARMA process generator structures');

  /* 12 ─ m6-2 RLS transversal recursion */
  D['rls-flow'] = () => svg(820, 300, `
    ${box(24, 52, 160, 54, 'x[n] regressor', '', 'dg-box-teal')}
    ${box(220, 52, 180, 54, 'Filter w[n-1]', 'y = w^T x (a priori)', 'dg-box')}
    ${box(436, 52, 160, 54, 'Error xi[n]', 'd[n] - y[n]', 'dg-box-gold')}
    ${arr(184, 79, 220, 79)}${arr(400, 79, 436, 79)}
    ${box(24, 150, 200, 60, 'Gain Vector k[n]', 'P[n-1]x / (lambda + x^T P x)', 'dg-box-accent')}
    ${box(260, 150, 200, 60, 'Weight Update', 'w[n] = w[n-1] + k[n] xi[n]', 'dg-box-blue')}
    ${box(496, 150, 200, 60, 'P[n] Update', 'lambda^-1 (I - k x^T) P[n-1]', 'dg-box-red')}
    ${arr(100, 106, 100, 150)}${arr(224, 180, 260, 180)}${arr(460, 180, 496, 180)}
    ${path('M516 106 V180 H460', 'dg-line-gold dg-arrow-gold')}
    ${navyBox(300, 240, 220, 44, ['lambda = Forgetting Factor', 'Neff ~ 1/(1-lambda)'])}
    ${txt(410, 322, '', 'dg-sub')}
    ${txt(410, 292, 'RLS minimises sum_i lambda^(n-i) e^2(i) exactly each sample (deterministic), not E[e^2].', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
  `, 'RLS transversal algorithm gain, weight and inverse-correlation updates');

  window.Diagrams = D;
})();
