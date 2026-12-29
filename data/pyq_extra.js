/* Extra PYQs decoded from MAKAUT PE-EC702A papers 2022-23, 2023-24, 2024-25.
   Loaded after data/m1..m6.js, before app.js flattens topics. */
(function () {
  'use strict';
  var mods = window.ASP.modules;
  function mod(id) { return mods.filter(function (m) { return m.id === id; })[0]; }
  function topic(id) {
    var found = null;
    mods.forEach(function (m) { m.topics.forEach(function (t) { if (t.id === id) found = t; }); });
    return found;
  }
  function add(id, pyqs) { var t = topic(id); if (t) pyqs.forEach(function (p) { t.pyqs.push(p); }); }

  /* ---- NEW TOPIC: cyclostationary (2024-25 Q9c) ---- */
  mod('m1').topics.push({
    id: 'm1-5', title: 'Cyclostationary Processes', minutes: 10,
    oneLiner: 'A cyclostationary process has statistics that vary periodically with time (e.g. modulated/carrier signals), so correlation depends on both lag and absolute time through a cycle frequency \u03b1.',
    sections: [
      {
        h: 'Explanation: When WSS Fails but Periodicity Saves Structure',
        html: `<p><strong>Cyclostationary process:</strong> a random process whose mean/autocorrelation are <em>periodic in time</em> with some period (cycle):</p>
        <ul>
        <li><strong>Mean:</strong> &mu;<sub>x</sub>[n] periodic in n (period T<sub>0</sub>).</li>
        <li><strong>Cyclic autocorrelation</strong> at cycle frequency &alpha;=k/T<sub>0</sub> captures hidden periodicities (symbol rate, carrier, frame rate) invisible to ordinary PSD. Modulated signals (PSK/QAM/FDMA/TDMA bursts), speech frames and radar pulse trains are classic examples: a WSS model would average away the very structure a receiver exploits for timing/carrier recovery.</li>
        <li><strong>Relation to WSS:</strong> WSS is the &alpha;=0 cyclic component only. Nonzero-&alpha; components are extra exploitable correlation.</li></ul>`
      },
      {
        h: 'Derivations: Cyclic Autocorrelation & Spectral Correlation Density',
        html: `<div class="deriv-box"><div class="deriv-title">Definitions and Fourier pair</div><ol class="deriv-steps">
          <li><span><strong>1. Time-varying autocorrelation</strong> (general nonstationary): depends on n and lag k separately.</span><code class="eq-line">R<sub>x</sub>[n, n&minus;k] \u225c E[x[n] x*[n&minus;k]]</code></li>
          <li><span><strong>2. Cyclic decomposition</strong> \u2014 Fourier-expand R in n; coefficient at cycle frequency &alpha;:</span><code class="eq-line">R<sub>x</sub><sup>&alpha;</sup>[k] = lim<sub>N&rarr;&infin;</sub> (1/N) &Sigma;<sub>n</sub> R<sub>x</sub>[n, n&minus;k] e<sup>&minus;j2&pi;&alpha;n</sup></code></li>
          <li><span><strong>3. Spectral correlation density</strong> S<sub>x</sub><sup>&alpha;</sup>(f) is DTFT of R<sup>&alpha;</sup>[k] \u2014 correlates spectral components separated by &alpha; (f+\u03b1/2 vs f&minus;\u03b1/2), unlike ordinary PSD (&alpha;=0).</span></li>
          <li><span><strong>4. Example:</strong> BPSK with symbol period T<sub>s</sub> has cycle frequencies &alpha;=q/T<sub>s</sub> (and carrier cycles) \u2192 timing recovery exploits &alpha;=1/T<sub>s</sub> line.</span></li>
        </ol></div>`
      }
    ],
    diagram: { id: 'acf-psd', caption: 'Ordinary PSD is only the \u03b1=0 cyclic component', note: 'Cyclostationary PSD analysis looks for correlation between frequencies separated by cycle frequencies \u03b1.' },
    formula: { label: 'Cyclic autocorrelation', expr: 'R<sub>x</sub><sup>&alpha;</sup>[k] = lim (1/N)&Sigma; R<sub>x</sub>[n,n&minus;k] e<sup>&minus;j2\u03c0\u03b1n</sup>   ·   \u03b1 = q/T<sub>0</sub>', note: 'WSS &rArr; only \u03b1=0 survives. Modulated signals have lines at symbol/carrier cycle frequencies.' },
    revision: ['Cyclostationary: mean/correlation periodic in time; cycle frequencies \u03b1=q/T0.', 'Cyclic autocorrelation + spectral correlation density generalize r_x[k]/PSD.', 'Exploited in timing/carrier recovery, spectrum sensing, interference detection.'],
    video: { id: '599Xi1gKIt8', t: '2:00', label: 'Stationary and cyclostationary random processes' },
    pyqs: [
      { q: 'Write short notes on cyclostationary processes.', year: '2024-25', marks: 5, ans: '<p>A process is <strong>cyclostationary</strong> if its mean and autocorrelation are periodic in time with period T<sub>0</sub> (cycle frequencies &alpha;=q/T<sub>0</sub>). Ordinary autocorrelation R<sub>x</sub>[n,n&minus;k] depends on n as well as lag k; its Fourier coefficient in n gives cyclic autocorrelation R<sub>x</sub><sup>&alpha;</sup>[k], whose DTFT is spectral correlation density correlating frequencies separated by &alpha;. Examples: digitally modulated signals (symbol-rate cycles), TDMA bursts, radar pulses. WSS is the \u03b1=0 component. Exploited for timing/carrier recovery and spectrum sensing.</p>' }
    ]
  });

  /* ---- NEW TOPIC: Fast LMS / FDAF overlap-save (2023-24 Q8) ---- */
  mod('m3').topics.push({
    id: 'm3-5', title: 'Fast LMS: Block / FFT (FDAF) Implementation', minutes: 12,
    oneLiner: 'Fast (block) LMS holds weights over a block and uses FFT overlap-save linear convolution + circular-correlation gradient, cutting O(N) per sample to O(log N) per sample for long filters.',
    sections: [
      {
        h: 'Explanation: Why Block + FFT?',
        html: `<p>Sample-by-sample LMS costs ~2N multiplies/sample. For acoustic echo with N=1024\u20134096 taps that is prohibitive on low-power DSP. <strong>Fast block LMS / Frequency-Domain Adaptive Filter (FDAF)</strong> freezes w over a block of length L, computes filtering for the whole block by FFT convolution, forms block-averaged gradient by FFT correlation, then updates once per block. Price: L-sample latency and block buffers.</p>`
      },
      {
        h: 'Derivations: Overlap-Save Relations & Complexity',
        html: `<div class="deriv-box"><div class="deriv-title">Fast LMS relations (2023-24 Q8 pattern)</div><ol class="deriv-steps">
          <li><span><strong>1. Block filtering:</strong> weights w[k] fixed over block k (L samples); outputs y[kL+r]=w<sup>T</sup>[k]x[kL+r], errors e=d&minus;y.</span></li>
          <li><span><strong>2. Block gradient update:</strong></span><code class="eq-line">w[k+1] = w[k] + (&mu;<sub>B</sub>/L) &Sigma;<sub>r=0..L&minus;1</sub> e[kL+r] x[kL+r] = w[k] + &mu; X<sub>L</sub><sup>T</sup>e<sub>L</sub>[k]</code></li>
          <li><span><strong>3. Overlap-save:</strong> linear convolution length N+M&minus;1 needs FFT size \u2265 N+M&minus;1 (use 2N radix-2). Zero-pad weights with N zeros; IFFT output first N samples are circular-alias garbage \u2014 discard, keep last N valid linear-convolution samples.</span></li>
          <li><span><strong>4. Frequency-domain gradient:</strong> correlation X<sup>T</sup>e maps to conjugate-multiply U*(k)E(k) (DFT correlation theorem); constrain gradient (zero-pad/time-window) for constrained FDAF, or direct spectral update W[k+1]=W[k]+\u03bcU*E for unconstrained FDAF (3 FFTs/block vs 5).</span></li>
          <li><span><strong>5. Complexity comparison:</strong> time LMS: 2N mults/sample (2N<sup>2</sup> per N-block). FDAF FFT-size 2N: ~5&times;2N log<sub>2</sub>(2N) per block \u2192 per sample \u2248 10 log<sub>2</sub>N+14. N=1024: 2048 vs ~114 mults/sample (~18\u00d7).</span></li>
        </ol></div>`
      }
    ],
    diagram: { id: 'nlms-sign', caption: 'Block/FDAF sits in the LMS-variant family (block row)', note: 'Block diagram: input block buffer -> FFT -> multiply W -> IFFT overlap-save -> errors -> FFT -> conjugate-multiply gradient -> update W.' },
    formula: { label: 'Fast block LMS relations', expr: 'w[k+1]=w[k]+(&mu;<sub>B</sub>/L)&Sigma;e x   ·   FFT size \u2265 N+M&minus;1   ·   cost/sample \u2248 10log<sub>2</sub>N+14', note: 'Average block time constant \u03c4<sub>av</sub> \u2248 1/(\u03bc<sub>B</sub>\u03bb<sub>av</sub>) blocks (L samples each); prefer L \u2248 M (FFT 2M) for efficiency.' },
    revision: ['Fast LMS = block LMS + FFT overlap-save filtering + FFT-correlation gradient.', 'FFT size >= N+M-1 (zero-pad M-1; discard aliased head).', 'Latency L samples; huge win for long AEC filters, none for short filters.'],
    video: { id: 'mBXmOMr1EEI', t: '4:00', label: 'Fast block LMS / frequency-domain adaptive filtering' },
    pyqs: [
      { q: 'What is fast LMS algorithm? Derive its relations and block diagram. Compare complexity with standard LMS.', year: '2023-24', marks: 15, ans: '<p><strong>Fast/block LMS:</strong> weights frozen over block L; filtering by FFT overlap-save (FFT size \u22652N, zero-pad weights, discard first N aliased IFFT samples), gradient by circular correlation via conjugate spectral multiplication, one update/block: w[k+1]=w[k]+(\u03bc<sub>B</sub>/L)&Sigma;<sub>block</sub>ex. Constrained FDAF needs 5 FFTs/block, unconstrained 3. Complexity per sample \u224810log<sub>2</sub>N+14 vs 2N time-domain (N=1024: ~114 vs 2048). Price: block latency L and buffers; wins only for long filters.</p>' },
      { q: 'How many zero paddings for overlap-save with data block length N and impulse response length M? Preferred L vs M in block LMS?', year: '2023-24', marks: 1, ans: '<p>Linear convolution length N+M&minus;1 \u2192 FFT size at least N+M&minus;1, i.e. M&minus;1 extra zero samples beyond N (next pow-2 in practice). Efficient choice L\u2248M (FFT size 2M) for FDAF overlap-save.</p>' },
      { q: 'Average time constant of block LMS in terms of \u03bb_av and \u03bc_B?', year: '2023-24', marks: 1, ans: '<p>Mean recursion per block (I&minus;\u03bc<sub>B</sub>R) \u2192 average mode factor (1&minus;\u03bc<sub>B</sub>\u03bb<sub>av</sub>) per block, so \u03c4<sub>av</sub> \u2248 1/(\u03bc<sub>B</sub>\u03bb<sub>av</sub>) blocks (= L/(\u03bc<sub>B</sub>\u03bb<sub>av</sub>) samples).</p>' }
    ]
  });

  /* ---- m1-1 additions ---- */
  add('m1-1', [
    { q: 'Define an adaptive system. State processes involved in adaptive filtering systems. (2023-24 Q2)', year: '2023-24', marks: 5, ans: '<p><strong>Adaptive system:</strong> a system that self-adjusts its parameters from online input/output data to optimise a performance criterion without manual redesign. Processes: (1) <em>Filtering:</em> adjustable FIR computes y[n]=w<sup>T</sup>[n]x[n]; (2) <em>Error formation:</em> e[n]=d[n]&minus;y[n]; (3) <em>Adaptation:</em> algorithm updates w[n+1]=w[n]+\u0394w[n] from x[n],e[n] to minimise J=E[e<sup>2</sup>] (or LS cost); (4) optionally decision-directed tracking after training.</p>' },
    { q: 'What is estimator or filter (Group-A 2024-25 Q1VI)?', year: '2024-25', marks: 1, ans: '<p>An estimator/filter is a device/algorithm that produces an estimate &circ;signal of an unknown desired signal/system from observations, minimising an error criterion (e.g. MSE). Adaptive filter estimates unknown channel/noise using live error feedback.</p>' },
    { q: 'Main advantage of adaptive filter? (2022-23 Q1XI)', year: '2022-23', marks: 1, ans: '<p>Automatic tracking of unknown/time-varying signal, noise or channel statistics (fixed filters cannot), maintaining minimum-error performance without redesign.</p>' }
  ]);

  /* ---- m1-2 additions ---- */
  add('m1-2', [
    { q: 'Show i.i.d. process {X(n)} with common CDF F(x) is (strict-sense) stationary. (2024-25 Q9a)', year: '2024-25', marks: 5, ans: '<p>I.i.d. means every finite joint CDF factorises with same marginals: F<sub>X(n<sub>1</sub>),...,X(n<sub>k</sub>)</sub>(x<sub>1</sub>..x<sub>k</sub>)=&prod;F(x<sub>i</sub>) independent of absolute times n<sub>i</sub>. Any time shift n<sub>i</sub>\u2192n<sub>i</sub>+\u03c4 leaves joint law unchanged \u2192 strict-sense stationary (indeed WSS with r[k]=\u03c3<sup>2</sup>\u03b4[k] if finite variance, after mean check).</p>' },
    { q: 'How do you express mean of random function f(x) with pdf p(x)? Correlation between two samples? (2023-24 Q1I,VIII)', year: '2023-24', marks: 1, ans: '<p><strong>Mean:</strong> E[f(x)]=&int;f(x)p(x)dx. <strong>Correlation of samples:</strong> r<sub>x</sub>[n,m]=E[x[n]x*[m]]; WSS reduces to r<sub>x</sub>[n&minus;m].</p>' },
    { q: 'What is ergodic random process? (2022-23 Q7a)', year: '2022-23', marks: 3, ans: '<p>Ergodic if time averages over one long realisation converge to ensemble averages: lim (1/(2N+1))&Sigma;x[n]=E[x[n]] and lim (1/(2N+1))&Sigma;x[n]x*[n&minus;k]=r<sub>x</sub>[k] w.p.1. Enables estimating R,p from recorded data.</p>' },
    { q: 'Stochastic processes are ______ stationary. (2024-25 Q1II) Correlation for variables moving opposite is _______. (Q1III)', year: '2024-25', marks: 1, ans: '<p>Adaptive-filter theory usually assumes <strong>wide-sense stationary</strong> processes. Opposite-direction (perfectly anticorrelated) variables have correlation coefficient <strong>\u22121</strong> (negative correlation generally \u03c1&lt;0).</p>' }
  ]);

  /* ---- m1-3 additions ---- */
  add('m1-3', [
    { q: 'Express autocorrelation of derivative process {X\u2032(t)} in terms of {X(t)}. (2022-23 Q7d)', year: '2022-23', marks: 6, ans: '<p>For mean-square differentiable stationary X(t) with R<sub>X</sub>(\u03c4)=E[X(t)X(t+\u03c4)]: differentiate twice: <strong>R<sub>X\u2032</sub>(\u03c4) = &minus;R<sub>X</sub>\u2033(\u03c4)</strong> (second derivative wrt lag \u03c4). Cross: R<sub>X,X\u2032</sub>(\u03c4)=R<sub>X</sub>\u2032(\u03c4). Sign depends on lag convention; state yours.</p>' },
    { q: 'Range of partial correlation coefficient? (2024-25 Q1X)', year: '2024-25', marks: 1, ans: '<p><strong>[&minus;1, +1]</strong> like ordinary correlation coefficient (\u22121 perfect negative, 0 none, +1 perfect positive linear association after controlling other variables).</p>' },
    { q: 'Name linear stochastic models which do not use past values of model input/output? (2023-24 Q1IV)', year: '2023-24', marks: 1, ans: '<p><strong>MA (moving-average) models:</strong> x[n] is weighted sum of present/past white innovations u[n&minus;k] only \u2014 no past x values (FIR). AR uses past x; ARMA uses both.</p>' }
  ]);

  /* ---- m1-4 additions ---- */
  add('m1-4', [
    { q: 'Write homogeneous equation to determine eigenvalues of correlation matrix. (2023-24 Q1III)', year: '2023-24', marks: 1, ans: '<p><strong>det(R&minus;\u03bbI)=0</strong> (characteristic equation); eigenvectors from (R&minus;\u03bbI)v=0, v\u22600. Sum \u03bb<sub>i</sub>=Tr(R), product=det(R).</p>' },
    { q: 'Express correlation matrix R of observation vector x(n) of stationary process. (2023-24 Q1V)', year: '2023-24', marks: 1, ans: '<p>R=E[x[n]x<sup>H</sup>[n]] with entries R<sub>ij</sub>=E[x[n&minus;i+1]x*[n&minus;j+1]]=r<sub>x</sub>[j&minus;i]: Hermitian Toeplitz, r<sub>x</sub>[0] on diagonal, r<sub>x</sub>[1] first off-diagonals, etc.</p>' },
    { q: 'What is coordinate system? (2022-23 Q1VI, Group-A odd item)', year: '2022-23', marks: 1, ans: '<p>A frame (basis + origin) for representing vectors by coordinates: e.g. canonical basis in R<sup>n</sup> (coordinates = components) vs any other basis (coordinates = linear-combination coefficients). Change of basis = coordinate transform.</p>' }
  ]);

  /* ---- m2-1 additions ---- */
  add('m2-1', [
    { q: 'Design objective of linear discrete-time filter? Major considerations of statistical filtering problems? (2023-24 Q3)', year: '2023-24', marks: 5, ans: '<p><strong>Objective:</strong> choose coefficients (frequency response/impulse response) to approximate desired response while rejecting noise/distortion in a specified sense. <strong>Statistical filtering considerations:</strong> known/estimated signal &amp; noise spectra (PSD), stationarity/ergodicity for estimation, MSE vs other criteria, causality/stability, computational complexity and tracking of time variation.</p>' },
    { q: 'What type of problems can Wiener filters solve? Desired response for approximate inverse filter? (2022-23 Q9a, Q1VII)', year: '2022-23', marks: 4, ans: '<p>Linear MMSE estimation problems: denoising, prediction, system identification, equalisation/inverse filtering. For approximate inverse of channel H(z), set desired response to <strong>delayed impulse \u03b4[n&minus;\u0394]</strong> (z<sup>&minus;\u0394</sup>) so Wiener FIR learns \u2248 z<sup>&minus;\u0394</sup>/H(z) with bulk delay for causality.</p>' },
    { q: 'Is Wiener filter an FIR least-squares inverse filter? (2022-23 Q1III)', year: '2022-23', marks: 1, ans: '<p>In transversal use, yes in spirit: FIR Wiener filter is the MMSE (least-squares) linear estimator; with d=\u03b4[n&minus;\u0394] it becomes an approximate FIR inverse of the plant/channel. Strictly, Wiener is defined by MSE statistics, not only LS inversion.</p>' }
  ]);

  /* ---- m2-2 additions ---- */
  add('m2-2', [
    { q: 'Transversal-filter Wiener-Hopf: matrix formulation & J in terms of optimum taps. (2023-24 Q7)', year: '2023-24', marks: 15, ans: '<p>Transversal: y=w<sup>T</sup>x, J=&sigma;<sub>d</sub><sup>2</sup>&minus;2w<sup>T</sup>p+w<sup>T</sup>Rw. &nabla;J=0 \u2192 <strong>Rw<sub>opt</sub>=p</strong> (matrix form, R Toeplitz from r<sub>x</sub>[k], p from r<sub>dx</sub>[k]). J<sub>min</sub>=&sigma;<sub>d</sub><sup>2</sup>&minus;p<sup>T</sup>R<sup>&minus;1</sup>p=&sigma;<sub>d</sub><sup>2</sup>&minus;p<sup>T</sup>w<sub>opt</sub> (optimum-tap form).</p>' },
    { q: 'Plant 2+3z^-1 + noise v(n) (var 0.1), white input x var 1: find R, p, sigma_d^2, w_opt, J_min. (2023-24 Q11)', year: '2023-24', marks: 15, ans: '<p>d[n]=(2+3z<sup>&minus;1</sup>)x[n]+v[n]=2x[n]+3x[n&minus;1]+v[n], x white var1, v indep var0.1. <strong>R</strong>=E[xx<sup>T</sup>]=I<sub>2</sub>=[[1,0],[0,1]] (white taps uncorrelated). <strong>p</strong>=E[d x[n]]=[E[d x[n]],E[d x[n&minus;1]]]<sup>T</sup>=[2,3]<sup>T</sup>. <strong>&sigma;<sub>d</sub><sup>2</sup></strong>=E[d<sup>2</sup>]=4+9+0.1=13.1. <strong>w<sub>opt</sub></strong>=R<sup>&minus;1</sup>p=[2,3]<sup>T</sup>. <strong>J<sub>min</sub></strong>=13.1&minus;(2&times;2+3&times;3)=13.1&minus;13=0.1 (= noise var, plant exactly identified).</p>' }
  ]);

  /* ---- m2-4 additions ---- */
  add('m2-4', [
    { q: 'Procedure to find optimum value of updated weight vector (steepest descent). (2022-23 Q11a)', year: '2022-23', marks: 9, ans: '<p>Iterate: start w[0]; compute gradient &nabla;J=2Rw&minus;2p; step w[n+1]=w[n]+\u03bc(p&minus;Rw[n]) (2 absorbed); repeat until &nabla;J\u22480 i.e. Rw=p. Modal decay (1&minus;\u03bc\u03bb<sub>i</sub>)<sup>n</sup> governs each eigenmode; choose 0&lt;\u03bc&lt;2/\u03bb<sub>max</sub>; monitor J decrease/gradient norm as stopping test.</p>' },
    { q: 'How is size of incremental correction in steepest descent controlled? Stability condition? (2023-24 Q1VI,VII)', year: '2023-24', marks: 1, ans: '<p>By step-size parameter \u03bc multiplying gradient: \u0394w=&minus;\u03bc\u2207J. Stability (mean/mode decay): <strong>0&lt;\u03bc&lt;2/\u03bb<sub>max</sub></strong> (conservative &lt;2/Tr(R)).</p>' }
  ]);

  /* ---- m2-5 / m3 additions ---- */
  add('m2-5', [
    { q: 'Number of multiplications for LMS tap-weight update, M taps, real data? Complex? (2023-24 Q1II,IX)', year: '2023-24', marks: 1, ans: '<p><strong>Real LMS:</strong> filtering M mults + update M mults (+1 scale \u03bce) \u2248 2M+1 mults/sample; update alone M mults. <strong>Complex LMS:</strong> ~2M complex multiplications per iteration (M filtering + M update).</p>' },
    { q: 'Draw/explain LMS signal-flow graph. Define excess MSE. (2023-24 Q4)', year: '2023-24', marks: 5, ans: '<p>Flow: x[n] delay line \u2192 inner product y=w<sup>T</sup>x \u2192 subtractor e=d&minus;y \u2192 update \u0394w=\u03bcex fed back to w[n+1]. <strong>Excess MSE</strong> J<sub>ex</sub>=J&minus;J<sub>min</sub>=Tr(RK[n]) (steady state \u2248(\u03bc/2)Tr(R)&sigma;<sub>\u03b7</sub><sup>2</sup>): gradient-noise penalty above Wiener floor.</p>' }
  ]);
  add('m3-1', [
    { q: 'Derive convergence and stability of LMS algorithm (short version). (2024-25 Q4)', year: '2024-25', marks: 5, ans: '<p>Mean: E[v[n+1]]=(I&minus;\u03bcR)E[v[n]] under independence &rArr; modes (1&minus;\u03bc\u03bb<sub>i</sub>)<sup>n</sup> decay iff 0&lt;\u03bc&lt;2/\u03bb<sub>max</sub>. Mean-square stricter: \u03bc&lt;2/Tr(R) (small-\u03bc EMSE \u2248(\u03bc/2)Tr(R)&sigma;<sub>\u03b7</sub><sup>2</sup>). Too-large \u03bc: oscillation/divergence; too-small: slow/smooth.</p>' }
  ]);
  add('m3-3', [
    { q: 'White-noise LMS: condition for mean-square convergence and excess MSE (full form). (2024-25 Q11b / 2022-23 Q10b)', year: '2024-25', marks: 8, ans: '<p>White input var \u03c3<sup>2</sup>: R=\u03c3<sup>2</sup>I (M taps, Tr(R)=M\u03c3<sup>2</sup>). Mean: \u03bc&lt;2/\u03bb<sub>max</sub>=2/\u03c3<sup>2</sup>. Mean-square (Gaussian): stricter, commonly \u03bc&lt;2/Tr(R)=2/(M\u03c3<sup>2</sup>) (1-tap refined 2/(3\u03c3<sup>2</sup>)). Small-\u03bc EMSE\u2248(\u03bc/2)Tr(R)\u03c3<sub>v</sub><sup>2</sup>=(\u03bc/2)M\u03c3<sup>2</sup>\u03c3<sub>v</sub><sup>2</sup>; misadjustment M\u2248(\u03bc/2)M\u03c3<sup>2</sup>.</p>' }
  ]);
  add('m3-4', [
    { q: 'Need for canonical model of complex LMS algorithm? (2022-23 Q2)', year: '2022-23', marks: 5, ans: '<p>Complex baseband signals (QAM/PSK/radar) need y=w<sup>H</sup>x, e=d&minus;y and gradient w.r.t. w* (non-analytic cost): update w+=\u03bce*x. Canonical model fixes conjugate placement so Wiener-Hopf Rw=p and descent direction are consistent; naive real LMS on I/Q separately mishandles coupled complex gradient.</p>' },
    { q: 'Procedure for solving a constrained optimization problem (Lagrange route). (2022-23 Q11b)', year: '2022-23', marks: 6, ans: '<p>(1) Form objective + constraints; (2) Lagrangian L=objective+\u03bb(constraint); (3) differentiate wrt primal variables, set 0; (4) impose constraints to solve multipliers; (5) substitute back; (6) relax/regularise for practical algorithm (NLMS: min perturbation s.t. zero a-posteriori error \u2192 \u03bc/(\u03b5+||x||<sup>2</sup>), 0&lt;\u03bc&lt;2).</p>' }
  ]);

  /* ---- m4-1 additions ---- */
  add('m4-1', [
    { q: 'Dimension of real symmetric n\u00d7n trace-zero matrices (n\u22652)? Basis condition? (2024-25 Q5, Q1VIII)', year: '2024-25', marks: 5, ans: '<p>Symmetric n\u00d7n dimension = n(n+1)/2 (n diagonal + n(n&minus;1)/2 above-diagonal free entries). One independent linear constraint Tr(A)=0 reduces by 1: <strong>dim = n(n+1)/2 &minus; 1</strong>. <strong>Basis:</strong> S is a basis iff linearly independent and span(S)=V (every vector unique combination).</p>' },
    { q: 'Find basis for row space of [[1,-3,5,5],[-2,2,1,-3],[-3,1,7,1]]. (2024-25 Q7a)', year: '2024-25', marks: 6, ans: '<p>Row-reduce: R<sub>2</sub>+2R<sub>1</sub>=[0,&minus;4,11,7]; R<sub>3</sub>+3R<sub>1</sub>&minus;2(R<sub>2</sub>+2R<sub>1</sub>)=[0,0,0,2] \u2192 pivots in cols 1,2,4, rank 3. All three original rows are independent \u2192 <strong>basis = the three rows themselves</strong>, row-space dimension 3.</p>' },
    { q: 'Prove i-th row of AB is aB where a is i-th row of A. What is isomorphism? (2024-25 Q7b,c)', year: '2024-25', marks: 5, ans: '<p>(AB)<sub>ij</sub>=\u03a3<sub>k</sub>A<sub>ik</sub>B<sub>kj</sub>=&Sigma;a<sub>k</sub>B<sub>kj</sub>=(aB)<sub>j</sub> \u2192 row<sub>i</sub>(AB)=row<sub>i</sub>(A)\u00b7B. <strong>Isomorphism:</strong> bijective linear map T:V\u2192W preserving + and scaling (T(u+v)=T(u)+T(v), T(cu)=cT(u)) with inverse also linear; isomorphic spaces have same dimension.</p>' },
    { q: 'Find nullity of A=[[1,1,1,1],[2,3,4,5]]. (2022-23 Q3)', year: '2022-23', marks: 5, ans: '<p>Rows independent (R<sub>2</sub>&minus;2R<sub>1</sub>=[0,1,2,3]\u22600) \u2192 rank=2. Domain R<sup>4</sup>: <strong>nullity=4&minus;2=2</strong> (rank-nullity).</p>' },
    { q: 'Write five linear combinations of (1,-1),(1,2),(3,0) in E\u00b2. (2022-23 Q5)', year: '2022-23', marks: 5, ans: '<p>General form c<sub>1</sub>(1,&minus;1)+c<sub>2</sub>(1,2)+c<sub>3</sub>(3,0) = (c<sub>1</sub>+c<sub>2</sub>+3c<sub>3</sub>, &minus;c<sub>1</sub>+2c<sub>2</sub>). Five examples: (0,0) [all c=0]; (1,&minus;1) [1,0,0]; (1,2) [0,1,0]; (3,0) [0,0,1]; (2,1) [1,1,0]. The set is dependent and spans E<sup>2</sup> (dimension 2).</p>' }
  ]);

  /* ---- m4-3 / m4-4 additions ---- */
  add('m4-3', [
    { q: 'For orthonormal vectors, are they orthogonal? Is reverse true? (2022-23 Q1IX) + Gram-Schmidt transformation (2023-24 Q9d)', year: '2022-23', marks: 4, ans: '<p><strong>Orthonormal \u21d2 orthogonal</strong> (+ unit norm). <strong>Reverse false:</strong> orthogonal nonzero vectors need normalisation q=v/||v|| to become orthonormal. Gram-Schmidt transformation: &tilde;q<sub>k</sub>=x<sub>k</sub>&minus;&Sigma;<sub>j&lt;k</sub><x<sub>k</sub>,q<sub>j</sub>>q<sub>j</sub>, q<sub>k</sub>=&tilde;q<sub>k</sub>/||&tilde;q<sub>k</sub>|| (spans preserved).</p>' },
    { q: 'Orthographic projection items (Group-A odd items, 2022-23 Q1I,V,XII / 2024-25 Q1IV)', year: '2022-23', marks: 1, ans: '<p>Engineering-drawing items apparently included in these ASP papers: orthographic projection = parallel projection views (front/top on mutually perpendicular planes, each view shows <strong>2 dimensions</strong>); additional 3rd view for simple objects is typically the <strong>side view</strong>; together views represent the 3D object shape/size. (Note: unrelated to orthogonal projection in signal spaces.)</p>' }
  ]);
  add('m4-4', [
    { q: 'Complexity of QR decomposition algorithms? Order of L and U in LU solving? (2022-23 Q1X / 2024-25 Q1I)', year: '2022-23', marks: 1, ans: '<p><strong>QR:</strong> Householder/Gram-Schmidt O(mn<sup>2</sup>) flops for m\u00d7n (\u22482mn<sup>2</sup>&minus;2n<sup>3</sup>/3 Householder). <strong>LU:</strong> solving n\u00d7n system, both decomposed L (unit lower) and U (upper) are <strong>n\u00d7n</strong> same order as A.</p>' },
    { q: 'Short notes: QR decomposition and systolic array. (2024-25 Q8)', year: '2024-25', marks: 15, ans: '<p><strong>QR:</strong> A=QR, Q orthonormal columns (Gram-Schmidt/Householder/Givens on columns), R upper triangular; solve LS via Rw=Q<sup>T</sup>d back-substitution; condition halves vs normal equations \u2014 basis of QR-RLS. <strong>Systolic array:</strong> pipelined mesh of simple processing cells (Givens rotation cells) where data rows rhythmically flow through triangular array, each cell computing partial QR/RLS updates in parallel \u2192 high-throughput VLSI RLS.</p>' }
  ]);

  /* ---- m5-1 additions ---- */
  add('m5-1', [
    { q: 'Prove orthogonality property of backward prediction error vectors. (2023-24 Q5)', year: '2023-24', marks: 5, ans: '<p>Backward error e<sub>b</sub><sup>p</sup>[n]=P<sup>\u22a5</sup><sub>W</sub>(x[n&minus;p]) is orthogonal to regressor subspace W spanned by later samples: E[e<sub>b</sub> x*[n&minus;k]]=0 for k in window (projection theorem). Successive backward errors at increasing orders are mutually orthogonal: e<sub>b</sub><sup>j</sup> \u22a5 span of lower errors (Gram-Schmidt/lattice splitting), giving orthogonal basis for signal history \u2014 foundation of JPE decoupling.</p>' }
  ]);

  /* ---- m5-2 additions (ATC / subband coding) ---- */
  add('m5-2', [
    { q: 'What does ATC stand for in speech coders? Is sub-band coding the short-time transform of windowed signal? Type dividing speech into sub-bands? (2024-25 Q1VII,IX,XI; 2022-23 Q1VIII)', year: '2024-25', marks: 1, ans: '<p><strong>ATC = Adaptive Transform Coding</strong> (speech coder quantising transform coefficients adaptively). <strong>Sub-band coding (SBC)</strong> is the frequency-domain coding dividing speech into sub-bands via analysis filter bank + decimation (related to, but not identical with, block short-time transform coding of windowed frames, which uses FFT/DCT blocks). Many texts classify SBC alongside transform coding as frequency-domain coders.</p>' },
    { q: 'Short notes: Weighted Least Squares. (2022-23 Q8b)', year: '2022-23', marks: 8, ans: '<p>WLS minimises &Sigma;w<sub>i</sub>e<sub>i</sub><sup>2</sup> (weights w<sub>i</sub>&gt;0 reflect reliability/variance; exponential RLS weights are \u03bb<sup>n&minus;i</sup>). Normal equations (X<sup>T</sup>WX)&circ;w=X<sup>T</sup>Wd. RLS forgetting = time-varying WLS. Units: dependent-variable unit = slope unit \u00d7 independent unit (kg alone does not fix it; slope carries units).</p>' }
  ]);

  /* ---- m6-1/m6-2 additions ---- */
  add('m6-1', [
    { q: 'What is recursive least squares method? What is it used for? Why is LS method best? (2024-25 Q10a,b,e)', year: '2024-25', marks: 5, ans: '<p><strong>RLS:</strong> recursively computes &circ;w[n]=argmin &Sigma;\u03bb<sup>n&minus;i</sup>e<sup>2</sup>(i) each sample via gain/P recursions without re-solving. <strong>Uses:</strong> system ID, adaptive equalisation, echo/noise cancellation, tracking time-varying channels. <strong>LS best</strong> when errors Gaussian/equal variance: BLUE/maximum-likelihood, quadratic convex optimum with closed-form normal equations (caveat: outlier-sensitive).</p>' },
    { q: 'Purpose of recursive algorithm? Laws of recursion? (2024-25 Q10c,d)', year: '2024-25', marks: 8, ans: '<p><strong>Purpose:</strong> update previous solution with new data only \u2014 real-time tracking without O(N<sup>3</sup>) recompute. <strong>Laws/principles:</strong> retain previous &circ;w,P; form regressor/desired; compute gain k and a-priori error \u03be; update w+=k\u03be; rank-1 update P (lemma); forgetting weights history; regularised init &amp; PD/symmetry maintenance.</p>' },
    { q: 'In regression, unit of dependent variable if independent variable is kg? (2022-23 Q1IV)', year: '2022-23', marks: 1, ans: '<p>Not fixed by x-unit alone: unit(y)=unit(slope)\u00d7unit(x). If slope is dimensionless (standardised/simple proportionality y=bx), y is also in <strong>kg</strong>; with intercept, slope carries y/kg. State model form.</p>' }
  ]);
  add('m6-2', [
    { q: 'Expression of RLS correlation matrix in old values + correction term. (2023-24 Q6)', year: '2023-24', marks: 5, ans: '<p>\u03a6[n]=\u03bb\u03a6[n&minus;1]+x[n]x<sup>T</sup>[n] (old scaled + rank-1 correction). Inverse form: <strong>P[n]=\u03bb<sup>&minus;1</sup>[P[n&minus;1] &minus; k[n]x<sup>T</sup>[n]P[n&minus;1]]</strong>, k[n]=P[n&minus;1]x[n]/(\u03bb+x<sup>T</sup>P[n&minus;1]x[n]) \u2014 correction subtracts gain-aligned term, guaranteeing exact new inverse via lemma.</p>' }
  ]);

  /* ---- m6-4 additions ---- */
  add('m6-4', [
    { q: 'Short notes on Adaptive RLS lattice filters for fast nonstationary signals. (2024-25 Q2)', year: '2024-25', marks: 5, ans: '<p>RLS lattice propagates forward/backward error vectors, energies and cross-correlations order-by-order (reflection/angle parameters), achieving exact RLS convergence in O(N)/sample without matrix inversion. Exponential forgetting (\u03bb) in energy recursions tracks fast nonstationary channels; scalar divisions by energies &gt;0 keep it numerically robust vs transversal P updates. Order can grow by adding a stage.</p>' },
    { q: 'Factors to develop recursive algorithms for operation of linear adaptive filters. (2024-25 Q3)', year: '2024-25', marks: 5, ans: '<p>Complexity (mults/sample), memory, numerical stability/finite precision, convergence speed &amp; eigenvalue-spread sensitivity, tracking ability (forgetting/window), initialisation/regularisation, latency/buffering, and hardware suitability (systolic/FFT). Recursive = reuse previous estimate/correlation + rank-1 correction per new sample.</p>' }
  ]);
})();
