window.ASP = window.ASP || { modules: [], addModule(m) { this.modules.push(m); } };
window.ASP.addModule({
  id: 'm2', num: '02', title: 'Wiener Filter, Steepest Descent & LMS', short: 'Wiener & LMS',
  color: '#7c3aed', grad: 'linear-gradient(135deg,#3b1470,#7c3aed)', soft: '#ede9fe',
  blurb: 'MSE surface expansion, Wiener–Hopf derivation, two-tap numerical, steepest-descent modal analysis, and LMS as stochastic gradient.',
  description: 'The mathematical core: J(w)=sigma_d^2-2w^Tp+w^TRw, gradient zero gives Rw=p, steepest descent eigenmode decay, then instantaneous-gradient LMS w+=mu*e*x.',
  topics: [
    {
      id: 'm2-1', title: 'Linear Optimum Filtering & MSE Cost Surface', minutes: 12,
      oneLiner: 'Optimum filtering chooses FIR weights w minimising J(w)=E[(d[n]\u2212w<sup>T</sup>x[n])<sup>2</sup>]; expanding the square gives the quadratic bowl J=\u03c3<sub>d</sub><sup>2</sup>\u22122w<sup>T</sup>p+w<sup>T</sup>Rw with one global minimum.',
      sections: [
        {
          h: 'Explanation: The Linear Optimum Filtering Problem',
          html: `<p><strong>Problem statement (write this first in any derivation):</strong> given observable input vector x[n] (current + past samples) and desired response d[n], find FIR weights w so output y[n]=w<sup>T</sup>x[n] is "as close as possible" to d[n] on average.</p>
          <ul><li><strong>SNR context:</strong> ratio of useful-signal power to noise power; Wiener filter uses known/estimated statistics to minimise MSE &mdash; it is optimum-linear-MMSE, <em>not</em> automatically adaptive.</li>
          <li><strong>Assumptions for this module:</strong> x, d zero-mean, jointly WSS; R positive-definite so bowl is strict.</li>
          <li><strong>Why quadratic matters:</strong> setting gradient to zero will give an exact linear system Rw=p (next topic). The bowl shape is why adaptive descent works at all.</li></ul>`
        },
        {
          h: 'Derivation: Expand the Square to Get J(w) = \u03c3_d\u00b2 \u2212 2w\u1d40p + w\u1d40Rw',
          html: `<div class="deriv-box"><div class="deriv-title">Step-by-step expansion (the 5-mark opening every Wiener/LMS derivation needs)</div><ol class="deriv-steps">
            <li><span><strong>1. Instantaneous squared error</strong> (drop expectation momentarily):</span><code class="eq-line">e<sup>2</sup>[n] = (d[n] &minus; w<sup>T</sup>x[n])<sup>2</sup></code></li>
            <li><span><strong>2. Expand the trinomial</strong> (use w<sup>T</sup>x scalar = its transpose):</span><code class="eq-line">e<sup>2</sup> = d<sup>2</sup>[n] &minus; 2d[n]w<sup>T</sup>x[n] + (w<sup>T</sup>x[n])(x<sup>T</sup>[n]w)</code><code class="eq-line">= d<sup>2</sup>[n] &minus; 2w<sup>T</sup>(d[n]x[n]) + w<sup>T</sup>(x[n]x<sup>T</sup>[n])w</code></li>
            <li><span><strong>3. Take expectation</strong> (linearity lets E pass through: E[w<sup>T</sup>d x]=w<sup>T</sup>E[dx]):</span><code class="eq-line">J(w) = E[d<sup>2</sup>] &minus; 2w<sup>T</sup>E[d[n]x[n]] + w<sup>T</sup>E[x[n]x<sup>T</sup>[n]]w</code></li>
            <li><span><strong>4. Name the three statistics:</strong></span><code class="eq-line">&sigma;<sub>d</sub><sup>2</sup> \u225c E[d<sup>2</sup>[n]] &nbsp; (scalar desired power)</code><code class="eq-line">p \u225c E[d[n]x[n]] = [r<sub>dx</sub>[0], r<sub>dx</sub>[1], &hellip;]<sup>T</sup></code><code class="eq-line">R \u225c E[x[n]x<sup>T</sup>[n]] &nbsp; (Toeplitz autocorrelation matrix)</code></li>
            <li><span><strong>5. Canonical quadratic:</strong></span><code class="eq-line">J(w) = &sigma;<sub>d</sub><sup>2</sup> &minus; 2w<sup>T</sup>p + w<sup>T</sup>Rw</code></li>
            <li><span><strong>6. Convexity check:</strong> Hessian &nabla;<sup>2</sup>J = 2R. R positive-definite &rArr; Hessian PD everywhere &rArr; strict bowl, one global minimum, zero local minima.</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'wiener-fir', caption: 'FIR Wiener transversal filter', note: 'Label delay taps z^-1, tap weights w0..wp, summer = y[n], subtractor = e[n]. Then write J=E[e^2].' },
      formula: { label: 'MSE cost surface', expr: 'e[n] = d[n] &minus; w<sup>T</sup>x[n]   ·   J(w) = E[e<sup>2</sup>[n]]   ·   J(w) = &sigma;<sub>d</sub><sup>2</sup> &minus; 2w<sup>T</sup>p + w<sup>T</sup>Rw', note: 'Complex case: replace <sup>T</sup> by <sup>H</sup> (conjugate transpose), J=&sigma;<sub>d</sub><sup>2</sup>&minus;w<sup>H</sup>p&minus;p<sup>H</sup>w+w<sup>H</sup>Rw. Same optimum form Rw=p.' },
      example: {
        title: 'Reading J(w) terms for a 2-tap filter',
        q: 'For M=2 taps, write J(w) explicitly in w=[w0,w1]^T, R=[[r0,r1],[r1,r0]], p=[p0,p1]^T.',
        steps: [
          '<code>w<sup>T</sup>p = w<sub>0</sub>p<sub>0</sub> + w<sub>1</sub>p<sub>1</sub></code> (linear term).',
          '<code>w<sup>T</sup>Rw = r<sub>0</sub>w<sub>0</sub><sup>2</sup> + 2r<sub>1</sub>w<sub>0</sub>w<sub>1</sub> + r<sub>0</sub>w<sub>1</sub><sup>2</sup></code> (quadratic term).',
          '<code>J = &sigma;<sub>d</sub><sup>2</sup> &minus; 2(w<sub>0</sub>p<sub>0</sub>+w<sub>1</sub>p<sub>1</sub>) + r<sub>0</sub>(w<sub>0</sub><sup>2</sup>+w<sub>1</sub><sup>2</sup>) + 2r<sub>1</sub>w<sub>0</sub>w<sub>1</sub></code>.'
        ],
        ans: 'J is quadratic bowl in (w0,w1); minimum found by partial derivatives = 0'
      },
      revision: [
        'Expand e^2, push E inside, name sigma_d^2, p=E[dx], R=E[xx^T].',
        'Hessian 2R PD (full-rank) => unique global minimum, no local traps (FIR only).',
        'Wiener needs known/estimated statistics; basic Wiener itself is not adaptive.'
      ],
      video: { id: '4S_kQx6uamA', t: '0:30', label: 'FIR Wiener filter: MSE formulation and transversal structure' },
      pyqs: [
        { q: 'Explain the linear optimum filtering problem. Derive the mean-square-error cost function J(w).', year: 'Question Bank', marks: 7, ans: '<p>Choose w to minimise J(w)=E[(d[n]&minus;w<sup>T</sup>x[n])<sup>2</sup>]. Expanding: e<sup>2</sup>=d<sup>2</sup>&minus;2w<sup>T</sup>(dx)+w<sup>T</sup>(xx<sup>T</sup>)w. Taking expectations with &sigma;<sub>d</sub><sup>2</sup>=E[d<sup>2</sup>], p=E[dx], R=E[xx<sup>T</sup>] gives <strong>J(w)=&sigma;<sub>d</sub><sup>2</sup>&minus;2w<sup>T</sup>p+w<sup>T</sup>Rw</strong>, a quadratic bowl since Hessian 2R is positive-definite.</p>' },
        { q: 'What type of filter is the Wiener filter? State its main limitation.', year: 'Question Bank', marks: 3, ans: '<p>Optimum <strong>linear MMSE</strong> filter (FIR or IIR by problem). Limitation: R and p statistics must be known/estimated; if they change, redesign (re-inversion) is needed, and estimation/inversion errors degrade performance. Basic Wiener is not automatically adaptive.</p>' }
      ]
    },
    {
      id: 'm2-2', title: 'Wiener-Hopf Equations, Orthogonality & J_min Derivation', minutes: 12,
      oneLiner: 'Setting \u2207J=0 gives Rw<sub>opt</sub>=p (Wiener-Hopf), so w<sub>opt</sub>=R<sup>\u22121</sup>p and J<sub>min</sub>=\u03c3<sub>d</sub><sup>2</sup>\u2212p<sup>T</sup>R<sup>\u22121</sup>p; geometrically the optimal error is orthogonal to every input tap.',
      sections: [
        {
          h: 'Explanation: Optimum = Orthogonal Error',
          html: `<p><strong>Principle of orthogonality:</strong> at the optimum, error e<sub>0</sub>[n]=d[n]&minus;w<sub>opt</sub><sup>T</sup>x[n] is uncorrelated with <em>every</em> regressor component. In Hilbert-space language, estimate &circ;d=w<sub>opt</sub><sup>T</sup>x is the orthogonal projection of d onto span{x[n],&hellip;,x[n&minus;p]}, and error is the perpendicular remainder (shortest distance). This gives a second, calculus-free derivation of the same equations \u2014 write either (or both) in exams.</p>`
        },
        {
          h: 'Derivations: Gradient-Zero Route AND Orthogonality Route',
          html: `<div class="deriv-box"><div class="deriv-title">Route A \u2014 Differentiate J(w) and set gradient to zero</div><ol class="deriv-steps">
            <li><span><strong>1. Start from quadratic:</strong></span><code class="eq-line">J(w) = &sigma;<sub>d</sub><sup>2</sup> &minus; 2w<sup>T</sup>p + w<sup>T</sup>Rw</code></li>
            <li><span><strong>2. Vector derivatives</strong> (R symmetric): &part;(w<sup>T</sup>p)/&part;w = p; &part;(w<sup>T</sup>Rw)/&part;w = 2Rw.</span><code class="eq-line">&nabla;<sub>w</sub>J(w) = &minus;2p + 2Rw</code></li>
            <li><span><strong>3. Stationary point:</strong></span><code class="eq-line">&nabla;J = 0 &nbsp;&rArr;&nbsp; Rw<sub>opt</sub> = p &nbsp;&rArr;&nbsp; w<sub>opt</sub> = R<sup>&minus;1</sup>p &nbsp; (R PD &rArr; invertible)</code></li>
            <li><span><strong>4. Minimum MSE</strong> (substitute w<sub>opt</sub>=R<sup>&minus;1</sup>p):</span><code class="eq-line">J<sub>min</sub> = &sigma;<sub>d</sub><sup>2</sup> &minus; 2p<sup>T</sup>R<sup>&minus;1</sup>p + p<sup>T</sup>R<sup>&minus;1</sup>RR<sup>&minus;1</sup>p = &sigma;<sub>d</sub><sup>2</sup> &minus; p<sup>T</sup>R<sup>&minus;1</sup>p</code><code class="eq-line">J<sub>min</sub> = &sigma;<sub>d</sub><sup>2</sup> &minus; p<sup>T</sup>w<sub>opt</sub> &nbsp; (&le; &sigma;<sub>d</sub><sup>2</sup> since p<sup>T</sup>R<sup>&minus;1</sup>p &ge; 0)</code></li>
          </ol></div>
          <div class="deriv-box"><div class="deriv-title">Route B \u2014 Orthogonality (same answer, no calculus)</div><ol class="deriv-steps">
            <li><span><strong>1. Require error orthogonal to each tap k=0..p:</strong></span><code class="eq-line">E[e<sub>0</sub>[n] x[n&minus;k]] = 0 &nbsp;&forall;k</code></li>
            <li><span><strong>2. Stack as vector and substitute e<sub>0</sub>=d&minus;w<sub>opt</sub><sup>T</sup>x:</strong></span><code class="eq-line">E[x[n]e<sub>0</sub>[n]] = E[x[n]d[n]] &minus; E[x[n]x<sup>T</sup>[n]]w<sub>opt</sub> = p &minus; Rw<sub>opt</sub> = 0</code></li>
            <li><span><strong>3. Same Wiener&ndash;Hopf system:</strong></span><code class="eq-line">Rw<sub>opt</sub> = p</code></li>
          </ol></div>
          <p><strong>Estimation procedure (exam last point):</strong> estimate r<sub>x</sub>[k] and r<sub>dx</sub>[k] by sample/time averages (ergodicity), build Toeplitz R and vector p, solve Rw=p by Gaussian elimination/Cholesky/Levinson. Stationary statistics assumed.</p>`
        }
      ],
      formula: { label: 'Wiener-Hopf solution & minimum MSE', expr: 'R w<sub>opt</sub> = p   ·   w<sub>opt</sub> = R<sup>&minus;1</sup>p   ·   J<sub>min</sub> = &sigma;<sub>d</sub><sup>2</sup> &minus; p<sup>T</sup>R<sup>&minus;1</sup>p   ·   E[e<sub>0</sub>[n]x[n]] = 0', note: 'Complex signals: R=E[xx<sup>H</sup>], p=E[xd*] under y=w<sup>H</sup>x convention and gradient &nabla;<sub>w*</sub>J=Rw&minus;p \u2014 same Rw=p form. State your convention.' },
      example: {
        title: 'Verify J_min formula on a scalar (1-tap) case',
        q: 'M=1: R=r_x[0]=2, p=r_dx[0]=1, sigma_d^2=3. Find w_opt and J_min both ways.',
        steps: [
          'Wiener-Hopf scalar: <code>2 w<sub>opt</sub> = 1 &rArr; w<sub>opt</sub>=0.5</code>.',
          'J directly: <code>J=3&minus;2(0.5)(1)+(0.5)<sup>2</sup>(2)=3&minus;1+0.5=2.5</code>.',
          'J_min formula: <code>3 &minus; p<sup>2</sup>/R = 3 &minus; 1/2 = 2.5</code> \u2713 (error orthogonal: E[ex]=1&minus;2&times;0.5=0).'
        ],
        ans: 'w_opt=0.5, J_min=2.5'
      },
      revision: [
        'Gradient of J = -2p+2Rw = 0 => Rw=p => w_opt=R^-1 p.',
        'Jmin = sigma_d^2 - p^T R^-1 p = sigma_d^2 - p^T w_opt.',
        'Orthogonality E[e0 x]=0 is equivalent statement (projection geometry).'
      ],
      video: { id: 'J-Uck-9S_zQ', t: '0:30', label: 'Wiener-Hopf equations derivation for FIR adaptive filter' },
      pyqs: [
        { q: 'Derive the Wiener-Hopf equations for optimum FIR coefficients from the MSE cost function. Hence find J_min.', year: 'Question Bank', marks: 7, ans: '<p>J(w)=&sigma;<sub>d</sub><sup>2</sup>&minus;2w<sup>T</sup>p+w<sup>T</sup>Rw with R=E[xx<sup>T</sup>], p=E[dx]. Gradient &nabla;J=&minus;2p+2Rw. Setting =0 gives <strong>Rw<sub>opt</sub>=p, w<sub>opt</sub>=R<sup>&minus;1</sup>p</strong> (R PD). Substituting: J<sub>min</sub>=&sigma;<sub>d</sub><sup>2</sup>&minus;p<sup>T</sup>R<sup>&minus;1</sup>p=&sigma;<sub>d</sub><sup>2</sup>&minus;p<sup>T</sup>w<sub>opt</sub>.</p>' },
        { q: 'Explain the principle of orthogonality for the Wiener filter.', year: 'Question Bank', marks: 5, ans: '<p>Optimal error e<sub>0</sub>[n]=d[n]&minus;w<sub>opt</sub><sup>T</sup>x[n] satisfies E[e<sub>0</sub>[n]x[n&minus;k]]=0 for every tap k. Geometrically estimate is orthogonal projection of d onto span of regressors; error is perpendicular (minimum norm). Stacking gives E[xe<sub>0</sub>]=p&minus;Rw<sub>opt</sub>=0, i.e. Wiener-Hopf equations.</p>' },
        { q: 'State significance of Wiener-Hopf equations in adaptive filter theory.', year: 'Question Bank', marks: 5, ans: '<p>They connect input/desired statistics (R,p) to best linear coefficients and define theoretical optimum (J<sub>min</sub>) against which LMS/NLMS/RLS converge and are judged. LMS iteratively estimates w<sub>opt</sub>=R<sup>&minus;1</sup>p without explicitly knowing R,p; RLS recursively solves least-squares analogue.</p>' }
      ]
    },
    {
      id: 'm2-3', title: 'Two-Tap Wiener Numerical: Solve Rw = p \u2192 w_opt, J_min', minutes: 10,
      oneLiner: 'Exactly the exam numerical pattern: build 2\u00d72 Toeplitz R from r_x[0],r_x[1] and p from r_dx[0],r_dx[1], solve the two simultaneous equations, then J<sub>min</sub>=\u03c3<sub>d</sub><sup>2</sup>\u2212p<sup>T</sup>w<sub>opt</sub>.',
      sections: [
        {
          h: 'Explanation: Numerical Method (No Shortcuts Skipped)',
          html: `<p><strong>Given pattern in papers:</strong> R (often from r<sub>x</sub>[0]=1, r<sub>x</sub>[1], r<sub>x</sub>[2] for 3 taps, or directly as matrix) and p, plus &sigma;<sub>d</sub><sup>2</sup>=E[d<sup>2</sup>] if J<sub>min</sub> asked. Method is always:</p><ol>
          <li>Write equations Rw=p row by row.</li>
          <li>Solve (elimination / Cramer: w=R<sup>&minus;1</sup>p, det check).</li>
          <li>Verify by substitution.</li>
          <li>If asked: J<sub>min</sub>=&sigma;<sub>d</sub><sup>2</sup>&minus;p<sup>T</sup>w<sub>opt</sub> (needs &sigma;<sub>d</sub><sup>2</sup>; if not given, give reduction term p<sup>T</sup>w<sub>opt</sub>).</li></ol>
          <div class="callout exam"><span class="co-ico">✍️</span><span><strong>Marks live in steps:</strong> equations (1) + solution (2) + verification (1) + J<sub>min</sub> (1). Never jump straight to answer.</span></div>`
        },
        {
          h: 'Derivation/Worked Solution: Question-Bank 3\u00d73 System Reduced to 2\u00d72 Method',
          html: `<div class="deriv-box"><div class="deriv-title">Worked example pattern (use simulator to verify)</div><ol class="deriv-steps">
            <li><span><strong>Given:</strong> R=[[1,.5,.25],[.5,1,.5],[.25,.5,1]], p=[.5,.25,.125]<sup>T</sup> (3-tap version of same method).</span><code class="eq-line">w<sub>1</sub> + 0.5w<sub>2</sub> + 0.25w<sub>3</sub> = 0.5</code><code class="eq-line">0.5w<sub>1</sub> + w<sub>2</sub> + 0.5w<sub>3</sub> = 0.25</code><code class="eq-line">0.25w<sub>1</sub> + 0.5w<sub>2</sub> + w<sub>3</sub> = 0.125</code></li>
            <li><span><strong>Observe structure:</strong> p = &frac12;&times;(first column of R) &rArr; guess w = [&frac12;,0,0]<sup>T</sup> satisfies all rows.</span></li>
            <li><span><strong>Verify:</strong> row1: 0.5+0+0=0.5 \u2713; row2: 0.25+0+0=0.25 \u2713; row3: 0.125 \u2713.</span><code class="eq-line">w<sub>opt</sub> = [0.5, 0, 0]<sup>T</sup>, &nbsp; p<sup>T</sup>w<sub>opt</sub> = 0.25</code></li>
            <li><span><strong>J<sub>min</sub></strong> (if &sigma;<sub>d</sub><sup>2</sup> given, say 1): <code>J<sub>min</sub>=1&minus;0.25=0.75</code>.</span></li>
          </ol></div>`
        }
      ],
      formula: { label: 'Two-tap solution formulas', expr: 'det(R) = R<sub>11</sub>R<sub>22</sub> &minus; R<sub>12</sub><sup>2</sup>   ·   w<sub>0</sub> = (R<sub>22</sub>p<sub>1</sub> &minus; R<sub>12</sub>p<sub>2</sub>)/det(R)   ·   w<sub>1</sub> = (&minus;R<sub>12</sub>p<sub>1</sub> + R<sub>11</sub>p<sub>2</sub>)/det(R)', note: 'For Toeplitz 2-tap: R<sub>11</sub>=R<sub>22</sub>=r<sub>x</sub>[0], R<sub>12</sub>=r<sub>x</sub>[1]. det must be &gt;0 for valid R (Cauchy&ndash;Schwarz r<sub>1</sub><sup>2</sup> &lt; r<sub>0</sub><sup>2</sup> unless perfectly correlated).' },
      sim: 'sim-wiener',
      example: {
        title: '2-tap numerical with J_min (simulator preset)',
        q: 'R=[[1,0.5],[0.5,1]], p=[0.5,0.25]^T, sigma_d^2=1. Find w_opt and J_min.',
        steps: [
          'Equations: <code>w0+0.5w1=0.5</code>; <code>0.5w0+w1=0.25</code>.',
          'det=1&minus;0.25=0.75. <code>w0=(1&times;0.5&minus;0.5&times;0.25)/0.75=0.375/0.75=0.5</code>; <code>w1=(&minus;0.5&times;0.5+1&times;0.25)/0.75=0</code>.',
          '<code>p<sup>T</sup>w<sub>opt</sub>=0.5&times;0.5+0.25&times;0=0.25</code>; <code>J<sub>min</sub>=1&minus;0.25=0.75</code>.'
        ],
        ans: 'w_opt=[0.5, 0]; J_min=0.75 (for sigma_d^2=1)'
      },
      revision: [
        'Equations -> solve (det/Cramer) -> verify rows -> Jmin=sigma_d^2-p^T w_opt.',
        'QB 3x3 example answer w=[0.5,0,0] because p = half first column of R.',
        'det(R)<=0 means invalid/singular R: flag it, do not invent solution.'
      ],
      video: { id: 'EE7c8uRLeSU', t: '0:30', label: 'Two-tap Wiener filter worked numerical example' },
      pyqs: [
        { q: 'For R=[[1,.5,.25],[.5,1,.5],[.25,.5,1]], p=[.5,.25,.125]^T, evaluate Wiener tap weights.', year: 'Question Bank', marks: 5, ans: '<p>Equations: w<sub>1</sub>+0.5w<sub>2</sub>+0.25w<sub>3</sub>=0.5; 0.5w<sub>1</sub>+w<sub>2</sub>+0.5w<sub>3</sub>=0.25; 0.25w<sub>1</sub>+0.5w<sub>2</sub>+w<sub>3</sub>=0.125. Solution <strong>w<sub>opt</sub>=[0.5,0,0]<sup>T</sup></strong> (p is half first column of R; substitution verifies all rows). p<sup>T</sup>w<sub>opt</sub>=0.25, so J<sub>min</sub>=&sigma;<sub>d</sub><sup>2</sup>&minus;0.25.</p>' },
        { q: 'Two-tap Wiener: R=[[1,.5],[.5,1]], p=[.5,.25]^T, sigma_d^2=1. Find w_opt and J_min.', year: 'Question Bank', marks: 5, ans: '<p>det=0.75; w<sub>0</sub>=(0.5&minus;0.125)/0.75=0.5, w<sub>1</sub>=(&minus;0.25+0.25)/0.75=0. <strong>w<sub>opt</sub>=[0.5,0]</strong>; <strong>J<sub>min</sub>=1&minus;0.25=0.75</strong>.</p>' }
      ]
    },
    {
      id: 'm2-4', title: 'Method of Steepest Descent: Modal Convergence Derivation', minutes: 13,
      oneLiner: 'Steepest descent steps opposite the gradient w\u2190w\u2212\u03bc\u2207J; in eigen-coordinates each mode decays as (1\u2212\u03bc\u03bb<sub>i</sub>)<sup>n</sup>, so convergence needs 0&lt;\u03bc&lt;2/\u03bb<sub>max</sub> and large eigenvalue spread creates a slow canyon.',
      sections: [
        {
          h: 'Explanation: Why Iterate Instead of Inverting R?',
          html: `<p>Wiener solution needs R<sup>&minus;1</sup>: O(M<sup>3</sup>) inversion and exact statistics. <strong>Steepest descent</strong> replaces inversion by repeated downhill steps on J(w). It still needs exact R,p (expectations) \u2014 LMS next topic removes that too. Draw J bowl contours: gradient points uphill wall; step downhill opposite gradient; canyon (large &chi;) \u2192 zigzag across steep walls, crawl along floor.</p>`
        },
        {
          h: 'Derivations: Update Rule, Modal Decay & Step-Size Bounds',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation steps (gradient search \u2192 modal convergence)</div><ol class="deriv-steps">
            <li><span><strong>1. First-order cost change:</strong> J(w+&Delta;w) &asymp; J(w)+(&nabla;J)<sup>T</sup>&Delta;w. To decrease J fastest, choose &Delta;w opposite gradient:</span><code class="eq-line">&Delta;w = &minus;&mu; &nabla;J(w) &nbsp;&rArr;&nbsp; w[k+1] = w[k] &minus; &mu; &nabla;J(w[k])</code></li>
            <li><span><strong>2. Insert MSE gradient</strong> &nabla;J=2Rw&minus;2p (absorb factor 2 into &mu;):</span><code class="eq-line">w[n+1] = w[n] + &mu;(p &minus; Rw[n])</code></li>
            <li><span><strong>3. Weight-error recursion:</strong> define v[n]=w[n]&minus;w<sub>opt</sub>, use Rw<sub>opt</sub>=p:</span><code class="eq-line">v[n+1] = v[n] &minus; &mu;Rv[n] = (I &minus; &mu;R) v[n]</code></li>
            <li><span><strong>4. Diagonalise</strong> R=Q&Lambda;Q<sup>T</sup>, modal error v&prime;=Q<sup>T</sup>v decouples:</span><code class="eq-line">v<sub>i</sub>&prime;[n+1] = (1 &minus; &mu;&lambda;<sub>i</sub>) v<sub>i</sub>&prime;[n] &nbsp;&rArr;&nbsp; v<sub>i</sub>&prime;[n] = (1 &minus; &mu;&lambda;<sub>i</sub>)<sup>n</sup> v<sub>i</sub>&prime;[0]</code></li>
            <li><span><strong>5. Convergence iff every mode decays:</strong></span><code class="eq-line">|1 &minus; &mu;&lambda;<sub>i</sub>| &lt; 1 &nbsp;&forall;i &nbsp;&rArr;&nbsp; 0 &lt; &mu; &lt; 2/&lambda;<sub>max</sub></code></li>
            <li><span><strong>6. Practical trace bound</strong> (avoid computing &lambda;<sub>max</sub>, since &lambda;<sub>max</sub> &lt; &Sigma;&lambda;<sub>i</sub>=Tr(R)):</span><code class="eq-line">0 &lt; &mu; &lt; 2/Tr(R) = 2/((p+1)E[x<sup>2</sup>]) &nbsp; (sufficient, conservative)</code></li>
            <li><span><strong>7. Time constants:</strong> &tau;<sub>i</sub> &asymp; 1/(&mu;&lambda;<sub>i</sub>) samples for small &mu;&lambda;<sub>i</sub>. Fastest mode limited by &lambda;<sub>max</sub> stability, slowest by &lambda;<sub>min</sub> crawl. Ratio &chi;=&lambda;<sub>max</sub>/&lambda;<sub>min</sub> sets difficulty.</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'lms-convergence', caption: 'Modal decay rates and steepest-descent canyon behaviour', note: 'Label lambda_max mode (fast, stability limit) and lambda_min mode (slow floor). Draw zigzag trajectory on elongated contours.' },
      formula: { label: 'Steepest-descent update & bound', expr: 'w[n+1] = w[n] + &mu;(p &minus; Rw[n])   ·   v[n+1]=(I&minus;&mu;R)v[n]   ·   0 &lt; &mu; &lt; 2/&lambda;<sub>max</sub>', note: 'Factor-2 conventions vary: w&minus;&mu;&nabla;J with &nabla;J=2Rw&minus;2p is identical after absorbing 2 into &mu;. <strong>State your &mu; definition.</strong>' },
      example: {
        title: 'Modal factors and bounds for lambda = {1.8, 0.2}, mu = 0.2 and 1.0',
        q: 'R eigenvalues 1.8 and 0.2. For mu=0.2 and mu=1.0 compute mode factors. Which converges in mean?',
        steps: [
          'Mean bound: <code>&mu; &lt; 2/1.8 = 1.111</code>. Both 0.2 and 1.0 satisfy mean bound.',
          'mu=0.2: factors <code>1&minus;0.36=0.64</code> (fast), <code>1&minus;0.04=0.96</code> (slow, &tau;&asymp;25 samples).',
          'mu=1.0: factors <code>1&minus;1.8=&minus;0.8</code> (oscillatory decay), <code>1&minus;0.2=0.8</code>. Mean converges but mean-square bound 2/Tr may already fail (see LMS sim).'
        ],
        ans: 'mu=0.2: factors 0.64/0.96 monotone; mu=1.0: -0.8/0.8 oscillatory'
      },
      revision: [
        'w[n+1]=w[n]-mu*grad J; MSE grad => w+mu(p-Rw).',
        'Modes (1-mu lambda_i)^n; need 0<mu<2/lambda_max; trace bound 2/Tr(R) sufficient.',
        'Large spread chi => canyon zigzag + slow floor; white input chi=1 => straight downhill.'
      ],
      video: { id: 'Qt7z3NWTEIE', t: '0:30', label: 'Steepest descent method for adaptive filtering' },
      pyqs: [
        { q: 'Derive the steepest-descent weight update for MSE cost and its solution/convergence condition.', year: 'Question Bank', marks: 7, ans: '<p>First-order J(w+&Delta;w)&asymp;J+(&nabla;J)<sup>T</sup>&Delta;w; choose &Delta;w=&minus;&mu;&nabla;J: w[k+1]=w[k]&minus;&mu;&nabla;J(w[k]). With &nabla;J=2Rw&minus;2p (2 absorbed): w[n+1]=w[n]+&mu;(p&minus;Rw[n]). Error v=w&minus;w<sub>opt</sub> obeys v[n+1]=(I&minus;&mu;R)v[n]; eigenmodes multiply by (1&minus;&mu;&lambda;<sub>i</sub>) each step. Decay iff |1&minus;&mu;&lambda;<sub>i</sub>|&lt;1 &forall;i &rArr; <strong>0&lt;&mu;&lt;2/&lambda;<sub>max</sub></strong> (conservative 2/Tr(R)).</p>' },
        { q: 'What is the main drawback of steepest descent? How can it be improved?', year: 'Question Bank', marks: 5, ans: '<p>Slow convergence when eigenvalue spread &chi;=&lambda;<sub>max</sub>/&lambda;<sub>min</sub> is large (canyon zigzag/crawl) and it needs exact gradient/R,p unavailable in real time. Improvements: optimal step-size/line search, conjugate gradient, preconditioning/normalisation (leading to NLMS).</p>' },
        { q: 'Do two steepest-descent iterations for scalar J(w)=(w&minus;2)^2 starting w0=0, mu=0.25 (define mu convention w+= -mu*dJ/dw ... state yours).', year: 'Question Bank', marks: 5, ans: '<p>With update w[k+1]=w[k]&minus;&mu;(2w&minus;4) absorbing conventions differently possible \u2014 e.g. using w&minus;&mu;(w&minus;2): w<sub>1</sub>=0.5, w<sub>2</sub>=0.875, approaching 2 geometrically with factor (1&minus;&mu;). Any consistent convention with geometric approach earns marks; state factor clearly.</p>' }
      ]
    },
    {
      id: 'm2-5', title: 'LMS Algorithm: From Steepest Descent to Stochastic Gradient', minutes: 13,
      oneLiner: 'LMS replaces expected R,p by one-sample estimates \u03c1\u0302=x x<sup>T</sup>, \u03c1\u0302=d x, giving y=w<sup>T</sup>x,&nbsp; e=d\u2212y,&nbsp; w\u2190w+\u03bc e x \u2014 no matrix knowledge, O(M) per sample.',
      sections: [
        {
          h: 'Explanation: The Widrow\u2013Hoff Leap',
          html: `<p>Steepest descent needs R=E[xx<sup>T</sup>] and p=E[dx] (ensemble expectations hardware cannot compute instantly). <strong>LMS (Widrow&ndash;Hoff, 1960)</strong> estimates the gradient from the <em>current single sample</em>: noisy step-by-step, but on average it follows true descent. Structure: delay line \u2192 inner product y \u2192 subtract d\u2192e \u2192 update all weights proportionally to e&times;x.</p>
          <p><strong>Complex LMS:</strong> w[n+1]=w[n]+\u03bc e*[n] x[n] (conjugate error) to keep gradient convention consistent with y=w<sup>H</sup>x.</p>`
        },
        {
          h: 'Derivation: LMS from Steepest Descent (Instantaneous Gradient)',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation steps (8-mark LMS origin proof)</div><ol class="deriv-steps">
            <li><span><strong>1. True steepest descent for MSE:</strong></span><code class="eq-line">w[n+1] = w[n] + &mu;(p &minus; Rw[n])</code></li>
            <li><span><strong>2. Recognise expectation form:</strong></span><code class="eq-line">p &minus; Rw[n] = E[dx] &minus; E[xx<sup>T</sup>]w = E[x(d &minus; w<sup>T</sup>x)] = E[x[n]e[n]]</code></li>
            <li><span><strong>3. Widrow\u2013Hoff instantaneous estimate:</strong> replace E[\u00b7] by current sample value (drop E):</span><code class="eq-line">R\u0302[n] = x[n]x<sup>T</sup>[n], &nbsp; p\u0302[n] = d[n]x[n] &nbsp;&rArr;&nbsp; &nabla;\u0302J[n] = &minus;2e[n]x[n]</code></li>
            <li><span><strong>4. Substitute into descent step</strong> (absorb 2 into &mu;):</span><code class="eq-line">y[n] = w<sup>T</sup>[n]x[n]</code><code class="eq-line">e[n] = d[n] &minus; y[n]</code><code class="eq-line">w[n+1] = w[n] + &mu; e[n] x[n]</code></li>
            <li><span><strong>5. Cost:</strong> filtering M mults + update M mults \u2248 2M+1 mults/sample, O(M). No inversion, no division (contrast NLMS/RLS).</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'lms-flow', caption: 'LMS flow graph: filtering + instantaneous gradient update', note: 'Signal-flow graph must show e[n] and x[n] both feeding update box, and w[n+1] feeding back to inner product next sample.' },
      formula: { label: 'LMS core equations (real-valued)', expr: 'y[n] = w<sup>T</sup>[n] x[n]   ·   e[n] = d[n] &minus; y[n]   ·   w[n+1] = w[n] + &mu; e[n] x[n]', note: 'Step-size &mu;: small = smooth/slow/low misadjustment; large = fast/noisy/possibly divergent. Bounds derived next module: mean &mu;&lt;2/&lambda;<sub>max</sub>, mean-square stricter.' },
      example: {
        title: 'Two LMS iterations on M=2 weights',
        q: 'Start w=[0,0]^T, mu=0.1. Sample1: x=[1,0.5]^T,d=1. Sample2: x=[0.5,1]^T,d=1. Iterate LMS.',
        steps: [
          'n=1: <code>y=0, e=1</code>; <code>w=0+0.1&times;1&times;[1,0.5]=[0.1,0.05]</code>.',
          'n=2: <code>y=0.1&times;0.5+0.05&times;1=0.10</code>; <code>e=0.90</code>.',
          'Update: <code>w= [0.1,0.05]+0.1&times;0.9&times;[0.5,1]=[0.145,0.14]</code>.'
        ],
        ans: 'After 2 samples w=[0.145, 0.14] (still adapting toward [0.5,0]-type optimum direction)'
      },
      revision: [
        'LMS = SD with E[.] replaced by current sample: gradient -2ex.',
        'Three equations y=w^Tx, e=d-y, w+=mu ex (complex: mu e* x).',
        'O(M) per sample, no R/p/division; price is gradient noise (EMSE next).'
      ],
      video: { id: 'kXJ_WQlweiI', t: '0:30', label: 'LMS algorithm principle, flow graph and weight update' },
      pyqs: [
        { q: 'Derive LMS algorithm from steepest descent method. Draw its signal-flow graph.', year: 'Question Bank', marks: 8, ans: '<p>SD: w[n+1]=w+&mu;(p&minus;Rw). Note p&minus;Rw=E[xe]. Replace expectations by instantaneous estimates &rho;&circ;[n]=d[n]x[n], R&circ;[n]=x[n]x<sup>T</sup>[n] so gradient estimate &minus;2e[n]x[n]. Hence y=w<sup>T</sup>x, e=d&minus;y, <strong>w[n+1]=w[n]+\u03bc e[n]x[n]</strong> (2 absorbed in &mu;). Flow: delay line &rarr; inner product &rarr; subtractor &rarr; e,x update box &rarr; w[n+1] feedback.</p>' },
        { q: 'Explain LMS structure and why it is popular despite gradient noise.', year: 'Question Bank', marks: 5, ans: '<p>Four blocks: input delay line (x[n]), multiplier-summer (y), subtractor (e=d&minus;y), coefficient update w+=\u03bc ex. Popular: no explicit R/p, matrix inversion or division; O(M) per sample suits fixed-point DSP/FPGA. Gradient noise causes steady-state weight jitter/excess MSE (misadjustment), traded against small-&mu; smoothness.</p>' },
        { q: 'What is complex LMS update and when is conjugate used?', year: 'Question Bank', marks: 3, ans: '<p>For complex signals y=w<sup>H</sup>x, e=d&minus;y, update <strong>w[n+1]=w[n]+\u03bc e*[n]x[n]</strong>. Conjugate on error (vs transpose in gradient) keeps descent direction consistent with Hermitian correlation R=E[xx<sup>H</sup>].</p>' }
      ]
    }
  ]
});
