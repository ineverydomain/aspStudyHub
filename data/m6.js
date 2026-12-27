window.ASP = window.ASP || { modules: [], addModule(m) { this.modules.push(m); } };
window.ASP.addModule({
  id: 'm6', num: '06', title: 'Recursive Least Squares & Advanced Structures', short: 'RLS',
  color: '#1d4ed8', grad: 'linear-gradient(135deg,#172554,#1d4ed8)', soft: '#e3ecff',
  blurb: 'Deterministic exponentially-weighted least squares, matrix-inversion-lemma derivation of RLS recursions, LMS-vs-RLS, APA, and QR/systolic implementations.',
  description: 'RLS minimises sum lambda^(n-i)e^2(i) exactly each sample: gain k=P x/(lambda+x^T P x), w+=k*xi, P update via Sherman-Morrison. Converges ~2N samples independent of eigenvalue spread, at O(N^2) cost.',
  topics: [
    {
      id: 'm6-1', title: 'Least-Squares Cost, Normal Equations & Forgetting Factor', minutes: 12,
      oneLiner: 'RLS minimises the deterministic weighted cost \u039e[n]=\u03a3\u03bb<sup>n\u2212i</sup>e<sup>2</sup>(i) over <em>all past data</em>; differentiating gives normal equations \u03a6[n]w\u0302=\u03b6[n] with \u03a6=\u03a3\u03bb<sup>n\u2212i</sup>x x<sup>T</sup>, i.e. w\u0302=\u03a6<sup>\u22121</sup>\u03b6 (pseudoinverse projection).',
      sections: [
        {
          h: 'Explanation: Deterministic Optimisation vs Stochastic LMS',
          html: `<p><strong>LMS</strong> minimises <em>expected</em> MSE E[e<sup>2</sup>] with noisy one-sample gradient. <strong>RLS</strong> minimises an <em>exact finite-data</em> cost over everything seen so far \u2014 no expectation needed. Result: convergence in ~2N samples regardless of eigenvalue spread &chi;(R), at O(N<sup>2</sup>) cost per sample.</p>
          <p><strong>Forgetting factor &lambda;&isin;(0,1]:</strong> weight of sample i at time n is &lambda;<sup>n&minus;i</sup>. &lambda;=1 infinite memory (stationary); &lambda;&lt;1 (typically 0.95&ndash;0.999) exponentially fades old data for tracking. Effective memory N<sub>eff</sub>&asymp;1/(1&minus;&lambda;).</p>`
        },
        {
          h: 'Derivations: Cost Expansion \u2192 Normal Equations \u2192 Projection/Pseudoinverse',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation steps (deterministic least squares)</div><ol class="deriv-steps">
            <li><span><strong>1. Weighted cost</strong> (real case; e[i]=d[i]&minus;w<sup>T</sup>[n]x[i] with <em>current</em> w[n] applied to all past i):</span><code class="eq-line">&Xi;[n] = &Sigma;<sub>i=0..n</sub> &lambda;<sup>n&minus;i</sup> e<sup>2</sup>[i]</code></li>
            <li><span><strong>2. Expand square:</strong></span><code class="eq-line">&Xi; = &Sigma;&lambda;<sup>n&minus;i</sup>d<sup>2</sup>[i] &minus; 2w<sup>T</sup>[n]&Sigma;&lambda;<sup>n&minus;i</sup>d[i]x[i] + w<sup>T</sup>[n](&Sigma;&lambda;<sup>n&minus;i</sup>x[i]x<sup>T</sup>[i])w[n]</code></li>
            <li><span><strong>3. Define deterministic correlations</strong> &Phi;[n] (matrix) and &zeta;[n] (vector):</span><code class="eq-line">&Phi;[n] \u225c &Sigma;<sub>i</sub> &lambda;<sup>n&minus;i</sup> x[i]x<sup>T</sup>[i], &nbsp; &zeta;[n] \u225c &Sigma;<sub>i</sub> &lambda;<sup>n&minus;i</sup> d[i]x[i]</code></li>
            <li><span><strong>4. Differentiate wrt w, set zero</strong> (same vector calculus as Wiener):</span><code class="eq-line">&nabla;&Xi; = &minus;2&zeta;[n] + 2&Phi;[n]w[n] = 0 &nbsp;&rArr;&nbsp; &Phi;[n]&circ;w[n] = &zeta;[n]</code><code class="eq-line">&circ;w[n] = &Phi;<sup>&minus;1</sup>[n] &zeta;[n]</code></li>
            <li><span><strong>5. Time updates:</strong> peel i=n term, factor &lambda;:</span><code class="eq-line">&Phi;[n] = &lambda;&Phi;[n&minus;1] + x[n]x<sup>T</sup>[n], &nbsp; &zeta;[n] = &lambda;&zeta;[n&minus;1] + d[n]x[n]</code></li>
            <li><span><strong>6. Geometry:</strong> with data matrix X<sub>n</sub> and weighting &Lambda;<sub>n</sub>=diag(&lambda;<sup>n</sup>,&hellip;,1), &Phi;=X<sup>T</sup>&Lambda;X, &zeta;=X<sup>T</sup>&Lambda;d, optimum is weighted orthogonal projection; &circ;w=X<sup>\u2020</sup>d (Moore&ndash;Penrose pseudoinverse (X<sup>T</sup>&Lambda;X)<sup>&minus;1</sup>X<sup>T</sup>&Lambda;). Startup n&lt;N: &Phi; singular \u2192 regularise &Phi;[0]=&delta;I.</span></li>
          </ol></div>`
        }
      ],
      formula: { label: 'RLS cost & normal equations', expr: '&Xi;[n]=&Sigma;&lambda;<sup>n&minus;i</sup>e<sup>2</sup>(i)   ·   &Phi;[n]&circ;w[n]=&zeta;[n]   ·   &Phi;[n]=&lambda;&Phi;[n&minus;1]+x[n]x<sup>T</sup>[n]   ·   N<sub>eff</sub>&asymp;1/(1&minus;&lambda;)', note: 'Analogy to memorise: <strong>(&Phi;,&zeta;) deterministic &hArr; (R,p) statistical</strong> Wiener-Hopf. RLS solves sampled-data version exactly each step.' },
      sim: 'sim-rls',
      example: {
        title: 'Effective memory for lambda = 0.98 / 0.995 / 1',
        q: 'Compute N_eff and weight of a sample 50 steps old for each lambda.',
        steps: [
          '<code>&lambda;=0.98: N<sub>eff</sub>=1/0.02=50</code>; weight <code>0.98<sup>50</sup>=0.364</code>.',
          '<code>&lambda;=0.995: N<sub>eff</sub>=200</code>; weight <code>0.995<sup>50</sup>=0.779</code>.',
          '<code>&lambda;=1: N<sub>eff</sub>=\u221e</code>; weight always 1 (stationary, no forgetting).'
        ],
        ans: 'Neff 50 / 200 / infinite; w50 = 0.364 / 0.779 / 1'
      },
      revision: [
        'RLS cost deterministic sum lambda^(n-i)e^2(i); differentiate => Phi w = zeta.',
        'Lambda=1 infinite memory; lambda<1 tracking; Neff~1/(1-lambda).',
        'Geometry: weighted projection / pseudoinverse X^dagger d; regularise Phi[0]=delta I.'
      ],
      video: { id: 'p7RDKVy_-iE', t: '0:30', label: 'Recursive least squares: cost, forgetting factor and normal equations' },
      pyqs: [
        { q: 'Why is least-squares method useful? Purpose of recursive algorithm?', year: 'Question Bank', marks: 5, ans: '<p>Least squares chooses parameters minimising sum of squared measured-minus-predicted errors: squaring makes signs positive and objective quadratic/differentiable, ideal for estimation/system ID (outliers are its weakness). Recursive algorithm updates previous estimate with new data only (\u03a6,\u03b6 recursions), avoiding full recomputation each sample \u2014 essential for real-time operation.</p>' },
        { q: 'Role of forgetting factor lambda in RLS? Effect of lambda close to 1?', year: 'Question Bank', marks: 5, ans: '<p>&lambda; weights past errors by &lambda;<sup>n&minus;i</sup>: &lambda;\u21921 long memory, stable/low-variance estimate, slow tracking (\u03bb=1 infinite memory, stationary); smaller &lambda; emphasises recent data, faster tracking, higher variance. N<sub>eff</sub>&asymp;1/(1&minus;&lambda;) (0.98\u219250, 0.995\u2192200 samples).</p>' },
        { q: 'Derive deterministic normal equations Phi[n] w-hat = zeta[n] for exponentially weighted RLS.', year: 'Question Bank', marks: 8, ans: '<p>Expand &Xi;[n]=&Sigma;&lambda;<sup>n&minus;i</sup>(d[i]&minus;w<sup>T</sup>x[i])<sup>2</sup> = const&minus;2w<sup>T</sup>&zeta;+w<sup>T</sup>\u03a6w with \u03a6=&Sigma;&lambda;<sup>n&minus;i</sup>xx<sup>T</sup>, &zeta;=&Sigma;&lambda;<sup>n&minus;i</sup>dx. Gradient &minus;2&zeta;+2\u03a6w=0 \u2192 <strong>\u03a6&circ;w=&zeta;, &circ;w=\u03a6<sup>&minus;1</sup>&zeta;</strong>. Updates: \u03a6[n]=\u03bb\u03a6[n&minus;1]+x[n]x<sup>T</sup>[n], &zeta;[n]=\u03bb&zeta;[n&minus;1]+d[n]x[n].</p>' }
      ]
    },
    {
      id: 'm6-2', title: 'RLS Recursions via Matrix Inversion Lemma (Full Derivation)', minutes: 15,
      oneLiner: 'Rank-1 update of \u03a6 plus Sherman\u2013Morrison gives gain k[n]=P[n\u22121]x[n]/(\u03bb+x<sup>T</sup>P x), then w\u0302[n]=w\u0302[n\u22121]+k\u03be[n] and P[n]=\u03bb<sup>\u22121</sup>(I&minus;k x<sup>T</sup>)P[n\u22121] \u2014 exact least squares in O(N\u00b2) per sample.',
      sections: [
        {
          h: 'Derivations: Matrix Inversion Lemma \u2192 Gain Vector \u2192 Weight & P Updates',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation steps (the centrepiece RLS proof)</div><ol class="deriv-steps">
            <li><span><strong>1. Rank-1 problem:</strong> &Phi;[n]=&lambda;&Phi;[n&minus;1]+x[n]x<sup>T</sup>[n]. Direct inversion O(N<sup>3</sup>) each sample is wasteful; use Matrix Inversion Lemma (Sherman&ndash;Morrison&ndash;Woodbury):</span><code class="eq-line">(A+BCD)<sup>&minus;1</sup> = A<sup>&minus;1</sup> &minus; A<sup>&minus;1</sup>B(C<sup>&minus;1</sup>+DA<sup>&minus;1</sup>B)<sup>&minus;1</sup>DA<sup>&minus;1</sup></code></li>
            <li><span><strong>2. Set A=&lambda;&Phi;[n&minus;1], B=x[n], C=1, D=x<sup>T</sup>[n]</strong>; write P[n]\u225c&Phi;<sup>&minus;1</sup>[n]:</span><code class="eq-line">P[n] = &lambda;<sup>&minus;1</sup>P[n&minus;1] &minus; &lambda;<sup>&minus;1</sup>P[n&minus;1]x[n]x<sup>T</sup>[n]P[n&minus;1] / (&lambda; + x<sup>T</sup>[n]P[n&minus;1]x[n])</code></li>
            <li><span><strong>3. Gain vector</strong> k[n]\u225c&Phi;<sup>&minus;1</sup>[n]x[n]=P[n]x[n]. Multiply step-2 P-update by x[n] and simplify:</span><code class="eq-line">k[n] = P[n&minus;1]x[n] / (&lambda; + x<sup>T</sup>[n]P[n&minus;1]x[n])</code></li>
            <li><span><strong>4. Compact P update:</strong> substitute k into step 2:</span><code class="eq-line">P[n] = &lambda;<sup>&minus;1</sup>(I &minus; k[n]x<sup>T</sup>[n]) P[n&minus;1]</code></li>
            <li><span><strong>5. Weight update:</strong> &circ;w[n]=P[n]&zeta;[n], &zeta;[n]=&lambda;&zeta;[n&minus;1]+d[n]x[n]; use &lambda;P[n]=(I&minus;kx<sup>T</sup>)P[n&minus;1]... algebra gives a-priori error form:</span><code class="eq-line">&xi;[n] = d[n] &minus; &circ;w<sup>T</sup>[n&minus;1]x[n] &nbsp; (a priori error, old weights)</code><code class="eq-line">&circ;w[n] = &circ;w[n&minus;1] + k[n]\u03be[n]</code></li>
            <li><span><strong>6. A-posteriori error</strong> e[n]=d[n]&minus;&circ;w<sup>T</sup>[n]x[n]=\u03b3[n]\u03be[n] with conversion \u03b3=1&minus;x<sup>T</sup>k \u2208(0,1]. Init: &circ;w[0]=0, P[0]=&delta;<sup>&minus;1</sup>I (&delta;&gt;0 small regularisation).</span></li>
          </ol></div>
          <div class="callout warn"><span class="co-ico">⚠️</span><span><strong>Numerical warning:</strong> subtraction in P update can lose symmetry/positive-definiteness in fixed point \u2192 divergence. Production RLS uses QR/square-root forms (Module 6.4).</span></div>`
        }
      ],
      diagram: { id: 'rls-flow', caption: 'RLS transversal recursion: gain k, weight update, P update', note: 'Draw x[n] splitting to filter (y, xi) and gain calculator; k*xi feeds weight update; P update box maintains inverse correlation.' },
      formula: { label: 'Standard RLS recursions (memorise as a block)', expr: 'k[n]=P[n&minus;1]x[n]/(&lambda;+x<sup>T</sup>[n]P[n&minus;1]x[n])   ·   &xi;[n]=d[n]&minus;&circ;w<sup>T</sup>[n&minus;1]x[n]   ·   &circ;w[n]=&circ;w[n&minus;1]+k[n]&xi;[n]   ·   P[n]=&lambda;<sup>&minus;1</sup>(I&minus;k[n]x<sup>T</sup>[n])P[n&minus;1]', note: 'Complex case: transpose \u2192 conjugate transpose everywhere (<sup>H</sup>). Signal-flow order per sample: compute &xi; (old w) \u2192 k \u2192 update w \u2192 update P.' },
      example: {
        title: 'One scalar RLS step (M=1)',
        q: 'lambda=1, P[n-1]=0.01 (delta=100 init), x[n]=2, w-hat[n-1]=0, d[n]=3. Compute xi, k, w-hat[n], P[n].',
        steps: [
          '<code>&xi;=3&minus;0&times;2=3</code>.',
          '<code>k=0.01&times;2/(1+2&times;0.01&times;2)=0.02/1.04=0.01923</code>.',
          '<code>&circ;w=0+0.01923&times;3=0.05769</code>.',
          '<code>P[n]=(0.01&minus;0.01923&times;2&times;0.01&times;2)/1 = 0.01&minus;0.000769=0.009231</code> (=1/(1/0.01+4) \u2713 via direct Phi inversion).'
        ],
        ans: 'xi=3, k=0.01923, w=0.0577, P=0.009231'
      },
      revision: [
        'Lemma on rank-1 Phi update => P[n] formula => k[n]=P[n]x[n].',
        'Weights: w += k * xi (a priori error with old weights).',
        'P update lambda^-1(I-kx^T)P; init P0=delta^-1 I. O(N^2)/sample.'
      ],
      video: { id: 'p7RDKVy_-iE', t: '3:00', label: 'RLS algorithm derivation via matrix inversion lemma' },
      pyqs: [
        { q: 'Draw RLS block diagram/signal flow and derive recursions using matrix inversion lemma.', year: 'Question Bank', marks: 10, ans: '<p>Flow: delay line &rarr; filter &circ;w[n&minus;1] &rarr; &xi;[n]=d&minus;y; x[n] also &rarr; gain k[n]=P[n&minus;1]x[n]/(\u03bb+x<sup>T</sup>P[n&minus;1]x[n]) (from Sherman&ndash;Morrison on \u03a6[n]=\u03bb\u03a6[n&minus;1]+xx<sup>T</sup>); weights &circ;w[n]=&circ;w[n&minus;1]+k[n]\u03be[n]; inverse corr. P[n]=\u03bb<sup>&minus;1</sup>(I&minus;k[n]x<sup>T</sup>[n])P[n&minus;1]. Init &circ;w[0]=0, P[0]=\u03b4<sup>&minus;1</sup>I. Complex: conjugate transpose.</p>' },
        { q: 'Explain exponentially weighted RLS algorithm (cost + recursions + lambda role).', year: 'Question Bank', marks: 8, ans: '<p>Minimise J(n)=&Sigma;<sub>i=0..n</sub>\u03bb<sup>n&minus;i</sup>e<sup>2</sup>(i), 0&lt;\u03bb\u22641. Recursions as above with k=P x/(\u03bb+x<sup>T</sup>Px), e/\u03be=d&minus;w<sup>T</sup>x, w\u2190w+k\u03be, P\u2190\u03bb<sup>&minus;1</sup>(P&minus;kx<sup>T</sup>P). \u03bb=1 equal weights/long memory; \u03bb&lt;1 recent emphasis/fast tracking, higher variance. P(0)=\u03b4<sup>&minus;1</sup>I.</p>' },
        { q: 'Basic laws/principles of recursion in RLS.', year: 'Question Bank', marks: 5, ans: '<p>Retain previous &circ;w and P; process new (x[n],d[n]); compute gain k and a-priori error \u03be; update w and P (rank-1, lemma-based); forgetting \u03bb weights history; regularised initialisation and numerical stability (symmetry/PD of P) must be maintained.</p>' }
      ]
    },
    {
      id: 'm6-3', title: 'RLS vs LMS in Practice: Equalisation, Echo & Affine Projection', minutes: 12,
      oneLiner: 'RLS converges in ~2N samples independent of eigenvalue spread (cost O(N\u00b2)); LMS is O(N) but spread-sensitive \u2014 APA projects onto K recent hyperplanes (K=1 NLMS, K\u2192N RLS-like) as the middle ground.',
      sections: [
        {
          h: 'Explanation & Comparison Table',
          html: `<div class="table-wrap"><table class="data-table"><thead><tr><th>Property</th><th>LMS / NLMS</th><th>RLS</th><th>APA (order K)</th></tr></thead><tbody>
          <tr><td><strong>Criterion</strong></td><td>stochastic gradient of E[e<sup>2</sup>]</td><td>exact deterministic weighted LS over all past</td><td>exact LS over last K samples</td></tr>
          <tr><td><strong>Convergence</strong></td><td>slow if &chi;(R)&gt;&gt;1; ~modes &tau;&asymp;1/\u03bc\u03bb<sub>i</sub></td><td>~2N samples, spread-independent</td><td>between NLMS (K=1) and RLS (K=N)</td></tr>
          <tr><td><strong>Cost/sample</strong></td><td>O(N) mults</td><td>O(N<sup>2</sup>) mults + matrix memory</td><td>O(K<sup>2</sup>N)</td></tr>
          <tr><td><strong>Tracking</strong></td><td>needs &mu; compromise (EMSE)</td><td>\u03bb forgetting, fast re-converge</td><td>\u03bb-like windowing via K</td></tr>
          <tr><td><strong>Stability risks</strong></td><td>&mu; too large \u2192 diverge</td><td>P loses PD in fixed point \u2192 QR forms</td><td>matrix inverse (K\u00d7K) conditioning</td></tr>
          </tbody></table></div>
          <p><strong>Applications:</strong> RLS adaptive equalisation (training then decision-directed, fast channel tracking), echo cancellation (LMS/NLMS usually enough &amp; cheaper; RLS for fast reconvergence), system identification, interference cancellation.</p>`
        },
        {
          h: 'Derivation: APA Update (Project on K Hyperplanes)',
          html: `<div class="deriv-box"><div class="deriv-title">APA derivation steps</div><ol class="deriv-steps">
            <li><span><strong>1. NLMS = projection on 1 hyperplane</strong> w<sup>T</sup>[n+1]x[n]=d[n] (Module 3 minimal perturbation).</span></li>
            <li><span><strong>2. APA-K:</strong> enforce last K samples exactly: X<sub>K</sub>[n]=[x[n],&hellip;,x[n&minus;K+1]] (N\u00d7K matrix), d<sub>K</sub>[n] vector.</span><code class="eq-line">X<sub>K</sub><sup>T</sup>[n] w[n+1] = d<sub>K</sub>[n] &nbsp; (K constraints)</code></li>
            <li><span><strong>3. Minimum-perturbation solution</strong> (same Lagrange idea, regularised):</span><code class="eq-line">w[n+1] = w[n] + &mu; X<sub>K</sub>[n] (X<sub>K</sub><sup>T</sup>X<sub>K</sub> + &delta;I)<sup>&minus;1</sup> e<sub>K</sub>[n]</code><code class="eq-line">e<sub>K</sub>[n] = d<sub>K</sub>[n] &minus; X<sub>K</sub><sup>T</sup>[n]w[n]</code></li>
            <li><span><strong>4. Limits:</strong> K=1 \u2192 NLMS; K=N \u2192 RLS-speed. Speech APA typically K=2&ndash;5 (fast correlated-input convergence, far below RLS cost).</span></li>
          </ol></div>`
        }
      ],
      formula: { label: 'APA update', expr: 'w[n+1]=w[n]+&mu;X<sub>K</sub>(X<sub>K</sub><sup>T</sup>X<sub>K</sub>+&delta;I)<sup>&minus;1</sup>e<sub>K</sub>   ·   K=1: NLMS   ·   K=N: RLS-like', note: 'Partial-update variants update only M&lt;N taps per sample (periodic/sequential/max-energy) for huge AEC filters on low-power DSP.' },
      example: {
        title: 'Choose algorithm for 3 scenarios',
        q: '(a) 4000-tap acoustic echo canceller on low-power DSP. (b) Fast-fading equaliser needing convergence in ~2N samples. (c) Correlated speech input, moderate complexity budget. Recommend LMS-family/RLS/APA each.',
        steps: [
          '(a) <strong>NLMS / FDAF / partial-update</strong>: O(N) or O(logN)/sample, RLS O(N<sup>2</sup>) impossible.',
          '(b) <strong>RLS (or QR-RLS)</strong>: spread-independent ~2N convergence, O(N<sup>2</sup>) acceptable for moderate N.',
          '(c) <strong>APA K=4</strong>: exploits recent correlations, cost O(K<sup>2</sup>N) << RLS O(N<sup>2</sup>).'
        ],
        ans: 'NLMS/FDAF; RLS; APA(K~4)'
      },
      revision: [
        'RLS fast/spread-free but O(N^2)+numerics; LMS cheap but spread-sensitive.',
        'APA interpolates NLMS(K=1) to RLS(K=N) via K recent hyperplanes.',
        'Echo: LMS/NLMS practical; equalisation training: RLS rapid reconvergence.'
      ],
      video: { id: '6M63cebk-44', t: '2:00', label: 'RLS applications: equalisation, echo cancellation and APA' },
      pyqs: [
        { q: 'Explain importance of RLS and advantages over LMS with comparison table.', year: 'Question Bank', marks: 8, ans: '<p>RLS recursively minimises exponentially-weighted sum of squared errors over all past data, converging in ~2N samples independent of eigenvalue spread \u2014 vital for correlated inputs/fast channels (equalisation, echo, sysID). LMS: O(N), simple, but slow modes &tau;&asymp;1/\u03bc\u03bb<sub>min</sub> and EMSE trade-off. RLS cost: O(N<sup>2</sup>) mults/memory + finite-precision P-stability care.</p>' },
        { q: 'How is RLS used in adaptive equalisation? Explain echo cancellation with LMS.', year: 'Question Bank', marks: 10, ans: '<p><strong>RLS equaliser:</strong> distorted received samples enter adaptive FIR; output compared with known training (then decisions) to form error; RLS updates taps rapidly compensating multipath/bandwidth ISI and tracking channel change. <strong>LMS echo canceller:</strong> far-end reference x[n] drives filter estimating echo path \u0177[n]; subtract from mic d[n] (echo+near speech) \u2192 residual e[n]; LMS w+=\u03bcex learns path, residual shrinks; double-talk detector freezes adaptation during near-end speech.</p>' },
        { q: 'APA advantage over LMS and drawback of high projection order?', year: 'Question Bank', marks: 5, ans: '<p>APA uses K&gt;1 recent regressors (projection on K hyperplanes): faster convergence for correlated inputs than LMS/NLMS, cheaper than full RLS. High K: O(K<sup>2</sup>N) compute/memory, ill-conditioning/numerical sensitivity, diminishing returns beyond moderate K (2&ndash;5 typical).</p>' }
      ]
    },
    {
      id: 'm6-4', title: 'RLS Lattice, Pseudoinverse, QR-RLS & Systolic / Partial Update', minutes: 12,
      oneLiner: 'Fast arithmetics replace O(N\u00b2) transversal RLS: lattice order-recursion O(N), pseudoinverse projection X<sup>\u2020</sup>, QR triangularisation (condition \u221a\u03c7) with Givens rotations, systolic arrays and partial updates for huge filters.',
      sections: [
        {
          h: 'Explanation: Same LS Solution, Cheaper & Stabler Organisation',
          html: `<ul>
          <li><strong>RLS lattice:</strong> order-recursive + time-recursive scalar stages (forward/backward error vectors, energies \u03c3<sup>2</sup>, angle parameter &gamma;<sub>p</sub>[n] converting a-priori/a-posteriori errors). O(N)/sample, no matrix subtraction destroying PD.</li>
          <li><strong>Pseudoinverse view:</strong> &circ;w=X<sup>\u2020</sup>d, X<sup>\u2020</sup>=(X<sup>T</sup>&Lambda;X)<sup>&minus;1</sup>X<sup>T</sup>&Lambda;, projection P<sub>X</sub>=XX<sup>\u2020</sup>, annihilator I&minus;P<sub>X</sub>. Startup rank deficiency (n&lt;N) handled by &delta;I regularisation.</li>
          <li><strong>QR-RLS:</strong> triangularise weighted data matrix \u03bb<sup>1/2</sup>X by unitary Q (Givens rotations per new row): Q\u03bb<sup>1/2</sup>X=[R;0], solve Rw=u by back-substitution. Condition halves: &chi;(R)=&radic;&chi;(\u03a6).</li>
          <li><strong>Systolic arrays:</strong> McWhirter-style pipelined processing cells (CORDIC/Givens cells) propagate rows through triangular array \u2014 O(N) cells, high throughput. <strong>Partial update:</strong> update subset of taps/blocks per sample for N=2000+ AEC on edge DSP.</li></ul>`
        },
        {
          h: 'Derivations: Pseudoinverse & QR Least-Squares Reduction',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation steps (geometry \u2192 algebra)</div><ol class="deriv-steps">
            <li><span><strong>1. Weighted data geometry:</strong> minimise ||d<sub>n</sub>&minus;X<sub>n</sub>w||<sup>2</sup><sub>&Lambda;n</sub> with X columns = regressor histories.</span><code class="eq-line">X<sup>T</sup>&Lambda;(d &minus; X&circ;w) = 0 &nbsp;&rArr;&nbsp; (X<sup>T</sup>&Lambda;X)&circ;w = X<sup>T</sup>&Lambda;d</code></li>
            <li><span><strong>2. Pseudoinverse solution:</strong></span><code class="eq-line">&circ;w = X<sup>\u2020</sup>d, &nbsp; X<sup>\u2020</sup> = (&Phi;)<sup>&minus;1</sup>X<sup>T</sup>&Lambda;, &nbsp; P<sub>X</sub>=XX<sup>\u2020</sup> (projection), &nbsp; P<sup>\u22a5</sup>=I&minus;P<sub>X</sub></code></li>
            <li><span><strong>3. QR reduction:</strong> unitary Q preserves norm: ||d&tilde;&minus;X&wtilde;w||<sup>2</sup>=||u&minus;Rw||<sup>2</sup>+||v||<sup>2</sup> where [R;0]=Q X&wtilde;, [u;v]=Q d&wtilde;.</span><code class="eq-line">minimise &rArr; R&circ;w = u (upper triangular, back-substitution), &nbsp; Emin = ||v||<sup>2</sup></code></li>
            <li><span><strong>4. Recursive update:</strong> new weighted row [\u03bb<sup>1/2</sup>R, \u03bb<sup>1/2</sup>u; x<sup>T</sup>, d] re-triangularised by Givens rotations (each rotation zeroes one subdiagonal entry with &radic;(a<sup>2</sup>+b<sup>2</sup>) norms) \u2014 systolic cell operation.</span></li>
          </ol></div>`
        }
      ],
      formula: { label: 'Pseudoinverse & QR-RLS essentials', expr: '&circ;w=X<sup>\u2020</sup>d, X<sup>\u2020</sup>=(&Phi;)<sup>&minus;1</sup>X<sup>T</sup>&Lambda;   ·   R&circ;w=u   ·   &chi;(R)=&radic;&chi;(\u03a6)', note: 'Fast transversal/lattice RLS: O(N)/sample exact-LS but careful finite-precision design (normalisations, angle parameters). Systolic QR is hardware-preferred.' },
      example: {
        title: 'Condition-number benefit of QR over normal equations',
        q: 'Data matrix X has condition chi(X)=100. Compare normal-equations matrix Phi=X^T X conditioning vs QR triangular R.',
        steps: [
          'Normal equations: <code>&chi;(\u03a6)=\u03c7(X)<sup>2</sup>=10,000</code> (squared, error-prone).',
          'QR: <code>&chi;(R)=\u03c7(X)=100</code> in the \u03a6=\u03c7(R<sup>2</sup>) convention stated as &chi;(R)=&radic;&chi;(\u03a6) \u2014 dynamic range halved in dB: 40 dB \u2192 20 dB.',
          'Hence 16-bit fixed-point QR-RLS feasible where normal-equation RLS diverges.'
        ],
        ans: 'chi(Phi)=10000 vs chi(R)=100 (half dynamic range in dB)'
      },
      revision: [
        'Pseudoinverse = weighted projection; startup singular => delta-I regularisation.',
        'QR: unitary norm preservation => triangular Rw=u; Givens row updates; sqrt condition.',
        'Lattice O(N), systolic pipelined cells, partial updates for very large N.'
      ],
      video: { id: 'na7tk-yc7I0', t: '4:00', label: 'RLS lattice, QR decomposition and systolic implementations' },
      pyqs: [
        { q: 'Explain RLS lattice / pseudoinverse concept and startup rank deficiency.', year: 'Question Bank', marks: 5, ans: '<p>RLS optimum is weighted projection &circ;w=X<sup>\u2020</sup>d, X<sup>\u2020</sup>=(X<sup>T</sup>&Lambda;X)<sup>&minus;1</sup>X<sup>T</sup>&Lambda; (Moore&ndash;Penrose), projector P<sub>X</sub>=XX<sup>\u2020</sup>. At startup n&lt;N, samples &lt; weights so &Phi;=X<sup>T</sup>&Lambda;X singular; regularise &Phi;[0]=\u03b4I (&delta;&gt;0) guaranteeing invertibility. Lattice form recurses order+time with scalar energies/angle parameters in O(N).</p>' },
        { q: 'Why is QR used in RLS? Describe systolic/partial-update ideas in 2\u20133 lines each.', year: 'Question Bank', marks: 5, ans: '<p>QR triangularises weighted data matrix by unitary rotations: solve Rw=u by back-substitution, condition &radic;\u03c7(\u03a6) vs \u03c7(\u03a6) for normal equations, numerically stable. <strong>Systolic:</strong> array of Givens/CORDIC cells propagate each new data row through triangular processor pipeline (McWhirter). <strong>Partial update:</strong> adapt only subset/block of taps per sample (periodic/sequential/max-energy) to fit huge filters (e.g. 2000-tap AEC) on low-power processors.</p>' },
        { q: 'Factors considered when developing recursive algorithms for linear adaptive filters.', year: 'Question Bank', marks: 5, ans: '<p>Computational complexity, memory, numerical stability (finite precision, PD preservation), convergence speed, tracking ability (forgetting/window), initialisation/regularisation, and data storage/latency. Recursive design reuses previous estimate + new sample rather than recomputing full LS each time.</p>' }
      ]
    }
  ]
});
