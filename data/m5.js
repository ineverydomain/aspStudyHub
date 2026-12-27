window.ASP = window.ASP || { modules: [], addModule(m) { this.modules.push(m); } };
window.ASP.addModule({
  id: 'm5', num: '05', title: 'Prediction, AR/MA/ARMA & Lattice Filters', short: 'Prediction & Lattice',
  color: '#b45309', grad: 'linear-gradient(135deg,#451a03,#b45309)', soft: '#fef3c7',
  blurb: 'Forward/backward prediction Wiener-Hopf, lattice recursions, |K|<1 stability proof, AR synthesis and PSD estimation, gradient adaptive lattice.',
  description: 'Projection applied to prediction: orthogonal backward errors build order-recursive lattice; reflection coefficients bounded by Cauchy-Schwarz guarantee minimum-phase AR synthesis (LPC).',
  topics: [
    {
      id: 'm5-1', title: 'Forward & Backward Linear Prediction (Wiener-Hopf for Predictors)', minutes: 13,
      oneLiner: 'Forward prediction estimates x[n] from past samples, backward estimates x[n\u2212p] from later samples in the window; both are orthogonal projections, so errors are orthogonal to every regressor used.',
      sections: [
        {
          h: 'Explanation: Two Directions, One Projection Idea',
          html: `<p><strong>Forward predictor (order p):</strong> &circ;x[n] from x[n&minus;1..n&minus;p]. Error e<sub>f</sub>[n]=x[n]&minus;&circ;x[n]. Used for interpolation, LPC analysis, AR modelling.</p>
          <p><strong>Backward predictor:</strong> &circ;x[n&minus;p] from later samples x[n&minus;p+1..n] in same observation window. Counter-intuitive causally, but backward errors of successive orders form an <em>orthogonal basis</em> (Gram&ndash;Schmidt for free) \u2014 the engine of lattice filters and joint-process estimation.</p>`
        },
        {
          h: 'Derivations: Predictor Wiener-Hopf Equations (Forward & Backward)',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation steps (apply Module 2 with d &larr; target sample)</div><ol class="deriv-steps">
            <li><span><strong>1. Forward setup:</strong> regressor u<sub>f</sub>[n]=[x[n&minus;1],&hellip;,x[n&minus;p]]<sup>T</sup>, target d=x[n], estimate &circ;x[n]=&minus;&Sigma;a<sub>p,k</sub>x[n&minus;k] (sign convention so error FIR leading coeff +1).</span><code class="eq-line">e<sub>f</sub><sup>p</sup>[n] = x[n] + &Sigma;<sub>k=1..p</sub> a<sub>p,k</sub> x[n&minus;k]</code></li>
            <li><span><strong>2. Minimise E[e<sub>f</sub><sup>2</sup>], gradient zero &rArr; Wiener-Hopf</strong> R<sub>f</sub>a=p<sub>f</sub> with R<sub>f</sub>=E[u u<sup>T</sup>], p<sub>f</sub>=E[u x[n]] (autocorrelations at lags). Equivalent orthogonality:</span><code class="eq-line">E[e<sub>f</sub><sup>p</sup>[n] x*[n&minus;k]] = 0, &nbsp; k=1..p</code></li>
            <li><span><strong>3. Backward setup:</strong> regressor u<sub>b</sub>[n]=[x[n&minus;p+1],&hellip;,x[n]]<sup>T</sup> (later samples), target x[n&minus;p].</span><code class="eq-line">&circ;x[n&minus;p] = &Sigma;<sub>k=1..p</sub> b<sub>k</sub> x[n&minus;p+k], &nbsp; e<sub>b</sub>[n] = x[n&minus;p] &minus; &circ;x[n&minus;p]</code></li>
            <li><span><strong>4. Backward Wiener-Hopf:</strong> minimise E[e<sub>b</sub><sup>2</sup>]:</span><code class="eq-line">R<sub>b</sub> b = p<sub>b</sub>, &nbsp; R<sub>b</sub>=E[u<sub>b</sub>u<sub>b</sub><sup>T</sup>], &nbsp; p<sub>b</sub>=E[u<sub>b</sub>x[n&minus;p]]</code><code class="eq-line">E[e<sub>b</sub>[n] x*[n&minus;k]] = 0 for regressors in window</code></li>
            <li><span><strong>5. Augmented form:</strong> stacking forward+backward regressors gives block Wiener-Hopf with block-Toeplitz R (entries r<sub>x</sub>[lags]); key exam sentence: optimum error orthogonal to every predictor input.</span></li>
            <li><span><strong>6. Transversal realisation:</strong> taps = delayed available samples &times; coefficients b<sub>k</sub> &rarr; summer &rarr; &circ;x; subtract actual sample &rarr; error. (&Delta; sign flips if error defined estimate&minus;actual &mdash; state yours.)</span></li>
          </ol></div>`
        }
      ],
      formula: { label: 'Predictor errors & equations', expr: 'e<sup>f</sup><sub>p</sub>[n]=x[n]+&Sigma;a<sub>p,k</sub>x[n&minus;k]   ·   e<sup>b</sup>[n]=x[n&minus;p]&minus;&Sigma;b<sub>k</sub>x[n&minus;p+k]   ·   R<sub>b</sub>b=p<sub>b</sub>', note: 'Sign conventions for a<sub>p,k</sub> vary (some write &circ;x=&Sigma;a x with e=x&minus;&circ;x, no explicit minus). <strong>Define estimate &amp; error before deriving.</strong>' },
      example: {
        title: 'Order-1 forward predictor for AR(1)-like correlation',
        q: 'WSS x with r_x[0]=2, r_x[1]=1. Find order-1 forward predictor &circ;x[n]=c x[n-1] minimising MSE, and prediction-error power.',
        steps: [
          'Scalar Wiener: <code>R=r<sub>x</sub>[0]=2, p=r<sub>dx</sub>=E[x[n]x[n&minus;1]]=1 &rArr; c=p/R=0.5</code>.',
          '<code>&circ;x[n]=0.5x[n&minus;1]</code>. Orthogonality check: <code>E[e x[n&minus;1]]=1&minus;0.5&times;2=0 \u2713</code>.',
          'Error power: <code>&sigma;<sub>e</sub><sup>2</sup>=r<sub>x</sub>[0]&minus;p\u00b7c=2&minus;0.5=1.5</code>.'
        ],
        ans: 'c=0.5, sigma_e^2=1.5 (25% power reduction)'
      },
      revision: [
        'Forward: predict x[n] from past; Backward: predict x[n-p] from later window samples.',
        'Both: minimise E[e^2] => Rw=p form + E[e * regressor]=0.',
        'Backward errors orthogonalise delay line (lattice engine).'
      ],
      video: { id: 'na7tk-yc7I0', t: '0:30', label: 'Forward and backward linear prediction errors' },
      pyqs: [
        { q: 'Explain backward linear prediction of a discrete-time stochastic process with transversal-filter structure.', year: 'Question Bank', marks: 5, ans: '<p>Backward prediction estimates earlier sample x[n&minus;M] from later samples x[n&minus;M+1..n]: &circ;x[n&minus;M]=&Sigma;b<sub>k</sub>x[n&minus;M+k], e<sub>b</sub>=x[n&minus;M]&minus;&circ;x. Transversal filter: available later samples through delay/tap vector, multipliers b<sub>k</sub>, summer; subtract actual past sample for error. Coefficients minimise E[e<sub>b</sub><sup>2</sup>] (Wiener-Hopf R<sub>b</sub>b=p<sub>b</sub>). Used in lattice filters/linear-prediction analysis.</p>' },
        { q: 'Derive augmented Wiener-Hopf equations for backward prediction error filter.', year: 'Question Bank', marks: 8, ans: '<p>Data vector u[n]=[x[n&minus;M+1]..x[n]]<sup>T</sup>, estimate b<sup>T</sup>u[n], e<sub>b</sub>=x[n&minus;M]&minus;b<sup>T</sup>u. J<sub>b</sub>=E[e<sub>b</sub><sup>2</sup>] expands to quadratic in b; &nabla;J<sub>b</sub>=0 gives <strong>R<sub>b</sub>b=p<sub>b</sub></strong>, R<sub>b</sub>=E[uu<sup>T</sup>], p<sub>b</sub>=E[u x[n&minus;M]] (autocorrelation lags under WSS). Augmented block form stacks forward/backward vectors in block-Toeplitz R; equivalently E[e<sub>b</sub>u*]=0 (error orthogonal to each predictor input).</p>' },
        { q: 'Derive LMS-type transformation/update for backward predictor coefficients.', year: 'Question Bank', marks: 5, ans: '<p>Stochastic gradient on J<sub>b</sub>(b): <strong>b[n+1]=b[n]+\u03bc u[n]e<sub>b</sub>[n]</strong> with u later-sample vector, e<sub>b</sub>=x[n&minus;M]&minus;b<sup>T</sup>u (sign flips if e defined reversed). Lattice recursions instead transform forward/backward errors stage-by-stage via reflection coefficients (next topics).</p>' }
      ]
    },
    {
      id: 'm5-2', title: 'AR, MA & ARMA Process Models + PSD Estimation', minutes: 12,
      oneLiner: 'White noise u[n] through a shaping filter generates coloured processes: AR = all-pole feedback (resonances/peaks), MA = FIR feedforward (zeros/notches), ARMA = both; PSD = &sigma;<sub>u</sub><sup>2</sup>|B(e<sup>jw</sup>)|<sup>2</sup>/|A(e<sup>jw</sup>)|<sup>2</sup>.',
      sections: [
        {
          h: 'Explanation: Three Generators, One Driving Noise',
          html: `<ul>
          <li><strong>Process generator:</strong> u[n] white &rarr; shaping filter H(z) &rarr; x[n] with desired spectrum/autocorrelation.</li>
          <li><strong>AR(p):</strong> x[n] depends on <em>past outputs</em> x (feedback) + white drive. Spectrum sharply peaked at resonances; requires stability (poles inside unit circle via |K|<sub>p</sub>&lt;1).</li>
          <li><strong>MA(q):</strong> x[n] depends on <em>past driving noises</em> u only (FIR). Always stable; spectrum has zeros/notches, no ringing poles.</li>
          <li><strong>ARMA(p,q):</strong> both feedback (a) and feedforward (b) &mdash; peaks and zeros, most flexible, hardest to estimate.</li></ul>`
        },
        {
          h: 'Derivations: Difference Equations, Transfer Functions & PSDs',
          html: `<div class="deriv-box"><div class="deriv-title">Model equations stacked (memorise in this order)</div><ol class="deriv-steps">
            <li><span><strong>1. AR(p):</strong></span><code class="eq-line">x[n] + &Sigma;<sub>k=1..p</sub> a<sub>k</sub> x[n&minus;k] = u[n]</code><code class="eq-line">H<sub>AR</sub>(z) = X/U = 1/A(z), &nbsp; A(z)=1+&Sigma;a<sub>k</sub>z<sup>&minus;k</sup></code><code class="eq-line">S<sub>x</sub>(&omega;) = &sigma;<sub>u</sub><sup>2</sup> / |A(e<sup>j&omega;</sup>)|<sup>2</sup></code></li>
            <li><span><strong>2. MA(q):</strong></span><code class="eq-line">x[n] = u[n] + &Sigma;<sub>k=1..q</sub> b<sub>k</sub> u[n&minus;k]</code><code class="eq-line">H<sub>MA</sub>(z) = B(z) = 1+&Sigma;b<sub>k</sub>z<sup>&minus;k</sup></code><code class="eq-line">S<sub>x</sub>(&omega;) = &sigma;<sub>u</sub><sup>2</sup>|1+&Sigma;b<sub>k</sub>e<sup>&minus;j&omega;k</sup>|<sup>2</sup></code></li>
            <li><span><strong>3. ARMA(p,q):</strong></span><code class="eq-line">x[n] + &Sigma;<sub>k=1..p</sub> a<sub>k</sub>x[n&minus;k] = u[n] + &Sigma;<sub>k=1..q</sub> b<sub>k</sub>u[n&minus;k]</code><code class="eq-line">H(z)=B(z)/A(z), &nbsp; S<sub>x</sub>(&omega;)=&sigma;<sub>u</sub><sup>2</sup>|B(e<sup>j&omega;</sup>)|<sup>2</sup>/|A(e<sup>j&omega;</sup>)|<sup>2</sup></code></li>
            <li><span><strong>4. AR &hArr; prediction equivalence:</strong> optimal forward predictor coefficients equal AR parameters (a<sub>p,k</sub>=a<sub>k</sub>) and error variance = driving variance (&sigma;<sub>p</sub><sup>2</sup>=&sigma;<sub>u</sub><sup>2</sup>) because future white innovation u[n] is orthogonal to past x. Prediction-error (analysis) filter A(z) in LPC speech coding.</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'ar-ma-arma', caption: 'AR feedback, MA feedforward and combined ARMA generators', note: 'AR: x feeds back through -a_k delays to summer. MA: u feeds delay taps b_k only. ARMA: both paths into summer.' },
      formula: { label: 'AR / MA / ARMA PSDs', expr: 'AR: S=&sigma;<sub>u</sub><sup>2</sup>/|A|<sup>2</sup>   ·   MA: S=&sigma;<sub>u</sub><sup>2</sup>|B|<sup>2</sup>   ·   ARMA: S=&sigma;<sub>u</sub><sup>2</sup>|B|<sup>2</sup>/|A|<sup>2</sup>', note: 'Estimation difficulty order: <strong>AR easiest</strong> (linear Yule-Walker from correlations), MA harder (spectral factorisation), ARMA hardest (both sets, nonlinear).' },
      example: {
        title: 'AR(1) PSD shape and stability condition',
        q: 'x[n]=0.8x[n-1]+u[n], sigma_u^2=0.36. Write A(z), PSD at omega=0 and omega=pi, and stability verdict.',
        steps: [
          '<code>A(z)=1&minus;0.8z<sup>&minus;1</sup></code> (a<sub>1</sub>=&minus;0.8 in x+&Sigma;ax form).',
          'At &omega;=0: <code>|A|=|1&minus;0.8|=0.2 \u2192 S=0.36/0.04=9</code> (peak).',
          'At &omega;=&pi;: <code>|A|=|1+0.8|=1.8 \u2192 S=0.36/3.24=0.111</code> (valley). Pole at z=0.8 inside unit circle \u2192 stable.'
        ],
        ans: 'S(0)=9, S(pi)=0.111; stable lowpass resonance'
      },
      revision: [
        'AR feedback poles/peaks; MA FIR zeros/stable; ARMA both, PSD sigma_u^2|B|^2/|A|^2.',
        'AR predictor coefficients = AR params; error var = driver var.',
        'Estimation: AR linear easiest, ARMA hardest.'
      ],
      video: { id: '0Xp3CEPeU0U', t: '0:30', label: 'AR, MA and ARMA models and power spectrum estimation' },
      pyqs: [
        { q: 'Draw and explain AR process generator. Give difference equation and PSD.', year: 'Question Bank', marks: 5, ans: '<p>White noise u[n] enters summer; output x[n] feeds back through delays with coefficients &minus;a<sub>k</sub>: <strong>x[n]=&minus;&Sigma;a<sub>k</sub>x[n&minus;k]+u[n]</strong> (AR(p), A(z)=1+&Sigma;a<sub>k</sub>z<sup>&minus;k</sup>, H=1/A). Feedback creates correlation/spectrum shape determined by a<sub>k</sub>; PSD S<sub>x</sub>=&sigma;<sub>u</sub><sup>2</sup>/|A(e<sup>j&omega;</sup>)|<sup>2</sup> with sharp resonances. Stability needs poles of 1/A inside unit circle.</p>' },
        { q: 'Explain MA and ARMA PSD estimation methods.', year: 'Question Bank', marks: 10, ans: '<p><strong>MA(q):</strong> x=u+&Sigma;b<sub>k</sub>u[n&minus;k], S=&sigma;<sub>u</sub><sup>2</sup>|1+&Sigma;b<sub>k</sub>e<sup>&minus;j&omega;k</sup>|<sup>2</sup>; always stable FIR, represents spectral zeros; order/coefficient selection key. <strong>ARMA(p,q):</strong> x+&Sigma;a<sub>k</sub>x[n&minus;k]=u+&Sigma;b<sub>k</sub>u[n&minus;k], S=&sigma;<sub>u</sub><sup>2</sup>|B|<sup>2</sup>/|A|<sup>2</sup>; represents peaks+zeros but both numerator/denominator estimation is nonlinear/difficult vs pure AR (linear Yule-Walker).</p>' },
        { q: 'Model of a process generator (general).', year: 'Question Bank', marks: 3, ans: '<p>White-noise source u[n] \u2192 shaping filter H(z) \u2192 random process x[n] with target PSD/autocorrelation. AR/MA/ARMA choices of H(z) generate coloured processes from white excitation.</p>' }
      ]
    },
    {
      id: 'm5-3', title: 'Stochastic Lattice Recursions & Gradient Adaptive Lattice (GAL)', minutes: 14,
      oneLiner: 'Order update uses orthogonal splitting: e<sub>f</sub><sup>p+1</sup>=e<sub>f</sub><sup>p</sup>\u2212K<sub>p+1</sub>e<sub>b</sub><sup>p</sup>[n\u22121] and mirrored backward recursion, with K<sub>p+1</sub>=E[e<sub>f</sub>e<sub>b</sub>*]/\u03c3<sub>p</sub><sup>2</sup>; GAL adapts each K by normalised stochastic gradient independently.',
      sections: [
        {
          h: 'Explanation: Why Lattice Beats Transversal',
          html: `<p>Transversal taps x[n&minus;k] are correlated (coupled R, eigenvalue spread, full recompute on order change). Lattice stages produce <strong>backward errors that are mutually orthogonal</strong> \u2014 automatic Gram&ndash;Schmidt \u2014 each stage adds one reflection coefficient K<sub>p+1</sub> without touching earlier stages, and stability is checked by |K|<sub>p</sub>&lt;1 (next topic).</p>`
        },
        {
          h: 'Derivations: Order-Update Recursions from Projection Splitting',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation steps (projection splitting \u2192 lattice stage)</div><ol class="deriv-steps">
            <li><span><strong>1. Forward order expansion:</strong> W<sub>1,p+1</sub>=W<sub>1,p</sub> \u2295<sup>\u22a5</sup> span{e<sub>b</sub><sup>p</sup>[n&minus;1]} (new regressor x[n&minus;p&minus;1] orthogonalised is delayed backward error).</span></li>
            <li><span><strong>2. Split projection of x[n]</strong> and subtract from x[n]:</span><code class="eq-line">e<sub>f</sub><sup>p+1</sup>[n] = e<sub>f</sub><sup>p</sup>[n] &minus; [E[e<sub>f</sub><sup>p</sup>[n]e<sub>b</sub><sup>p</sup>*[n&minus;1]] / E[|e<sub>b</sub><sup>p</sup>[n&minus;1]|<sup>2</sup>]] \u00b7 e<sub>b</sub><sup>p</sup>[n&minus;1]</code></li>
            <li><span><strong>3. Define forward reflection coeff. &amp; recursion:</strong></span><code class="eq-line">K<sup>f</sup><sub>p+1</sub> = E[e<sub>f</sub><sup>p</sup>[n]e<sub>b</sub><sup>p</sup>*[n&minus;1]] / &sigma;<sub>p,b</sub><sup>2</sup></code><code class="eq-line">e<sub>f</sub><sup>p+1</sup>[n] = e<sub>f</sub><sup>p</sup>[n] &minus; K<sup>f</sup><sub>p+1</sub> e<sub>b</sub><sup>p</sup>[n&minus;1]</code></li>
            <li><span><strong>4. Mirror backward recursion:</strong></span><code class="eq-line">e<sub>b</sub><sup>p+1</sup>[n] = e<sub>b</sub><sup>p</sup>[n&minus;1] &minus; K<sup>b</sup><sub>p+1</sub> e<sub>f</sub><sup>p</sup>[n], &nbsp; K<sup>b</sup><sub>p+1</sub> = (K<sup>f</sup><sub>p+1</sub>)* (real case equal K<sub>p+1</sub>)</code></li>
            <li><span><strong>5. Joint Process Estimator (JPE):</strong> estimate d by orthogonal backward-error basis, coefficients decoupled:</span><code class="eq-line">&circ;d[n] = &Sigma;<sub>k</sub> k<sup>d</sup><sub>k</sub> e<sub>b</sub><sup>k</sup>[n], &nbsp; k<sup>d</sup><sub>k</sub> = E[d e<sub>b</sub><sup>k</sup>*]/&sigma;<sub>k</sub><sup>2</sup> (independent per stage)</code></li>
            <li><span><strong>6. GAL adaptation:</strong> minimise J<sub>p+1</sub>(K)=E|e<sub>f</sub><sup>p+1</sup>|<sup>2</sup>+E|e<sub>b</sub><sup>p+1</sup>|<sup>2</sup> (real case): &part;J/&part;K=&minus;4&Delta;<sub>p+1</sub>+4K&sigma;<sub>p</sub><sup>2</sup>. Instantaneous + power-normalised:</span><code class="eq-line">K<sub>p+1</sub>[n+1] = K<sub>p+1</sub>[n] + &mu;[e<sub>f</sub><sup>p+1</sup>e<sub>b</sub><sup>p</sup>[n&minus;1] + e<sub>b</sub><sup>p+1</sup>e<sub>f</sub><sup>p</sup>] / D<sub>p+1</sub>[n]</code><code class="eq-line">D<sub>p+1</sub>[n] = &lambda;D<sub>p+1</sub>[n&minus;1] + (1&minus;&lambda;)[(e<sub>f</sub><sup>p</sup>)<sup>2</sup>+(e<sub>b</sub><sup>p</sup>[n&minus;1])<sup>2</sup>] (normaliser)</code></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'lattice-stage', caption: 'Single lattice stage: forward/backward recursions driven by K_{p+1}', note: 'Draw e_f^p and delayed e_b^p[n-1] inputs, K multipliers, subtractors, outputs e_f^{p+1}, e_b^{p+1}. Cascade stages = lattice.' },
      formula: { label: 'Lattice recursions', expr: 'e<sup>f</sup><sub>p+1</sub>=e<sup>f</sup><sub>p</sub>&minus;K<sub>p+1</sub>e<sup>b</sup><sub>p</sub>[n&minus;1]   ·   e<sup>b</sup><sub>p+1</sub>=e<sup>b</sup><sub>p</sub>[n&minus;1]&minus;K*<sub>p+1</sub>e<sup>f</sup><sub>p</sub>', note: 'Real-valued: K<sup>f</sup>=K<sup>b</sup>=K (single reflection coeff. per stage). Complex: conjugate pair.' },
      example: {
        title: 'One lattice stage numeric step',
        q: 'Stage p errors: e_f^p[n]=0.8, e_b^p[n-1]=0.4, K_{p+1}=0.5 (real). Compute order p+1 errors.',
        steps: [
          'Forward: <code>e<sub>f</sub><sup>p+1</sup>=0.8&minus;0.5&times;0.4=0.6</code>.',
          'Backward (needs e_b^p[n] value; assume 0.3): <code>e<sub>b</sub><sup>p+1</sup>=0.3&minus;0.5&times;0.8=&minus;0.1</code>.'
        ],
        ans: 'e_f^(p+1)=0.6; e_b^(p+1)=-0.1 for assumed e_b^p[n]=0.3'
      },
      revision: [
        'Lattice stage: ef/e b order updates with delayed partner error &times; K.',
        'K from cross-correlation of ef^p and delayed eb^p normalised by error power.',
        'GAL: per-stage normalised stochastic gradient; stages decouple (no eigenvalue spread issue).'
      ],
      video: { id: '775Ijpq5JR8', t: '0:30', label: 'Stochastic lattice filter recursions' },
      pyqs: [
        { q: 'Derive stochastic lattice recursions for forward/backward prediction errors of order p+1.', year: 'Question Bank', marks: 8, ans: '<p>Expand regressor subspace by one vector; its orthogonal component is delayed backward error e<sub>b</sub><sup>p</sup>[n&minus;1]. Projection splitting gives e<sub>f</sub><sup>p+1</sup>=e<sub>f</sub><sup>p</sup>&minus;K<sup>f</sup><sub>p+1</sub>e<sub>b</sub><sup>p</sup>[n&minus;1] with K<sup>f</sup>=E[e<sub>f</sub><sup>p</sup>e<sub>b</sub><sup>p</sup>*]/&sigma;<sub>p,b</sub><sup>2</sup>. Mirror: e<sub>b</sub><sup>p+1</sup>[n]=e<sub>b</sub><sup>p</sup>[n&minus;1]&minus;K<sup>b</sup><sub>p+1</sub>e<sub>f</sub><sup>p</sup>[n], K<sup>b</sup>=(K<sup>f</sup>)* (equal real K<sub>p+1</sub>).</p>' },
        { q: 'Explain Gradient Adaptive Lattice (GAL) algorithm principle.', year: 'Question Bank', marks: 5, ans: '<p>Each stage adapts its single reflection coeff. K minimising combined forward+backward error powers J<sub>p+1</sub>(K). Stochastic gradient replaces expectations by instantaneous error products, normalised by exponentially-smoothed error power D[n] for power robustness. Stages adapt independently/sequentially (orthogonal errors), immune to transversal eigenvalue spread.</p>' },
        { q: 'What is Joint Process Estimator advantage?', year: 'Question Bank', marks: 3, ans: '<p>Using orthogonal backward-error basis, &circ;d=&Sigma;k<sup>d</sup><sub>k</sub>e<sub>b</sub><sup>k</sup> with k<sup>d</sup><sub>k</sub>=E[d e<sub>b</sub><sup>k</sup>*]/&sigma;<sub>k</sub><sup>2</sup> computed independently per stage; adding order appends one coeff. without recomputing previous ones.</p>' }
      ]
    },
    {
      id: 'm5-4', title: 'Reflection-Coefficient Bound |K|<sub>p</sub> & AR Stability (Minimum Phase)', minutes: 12,
      oneLiner: 'Cauchy\u2013Schwarz on forward/backward errors proves |K<sub>p</sub>|\u22641 with strict &lt;1 for any non-deterministic process; hence prediction polynomial A(z) is minimum-phase and its reciprocal AR synthesis filter 1/A(z) is unconditionally stable.',
      sections: [
        {
          h: 'Explanation: Why |K|&lt;1 Is the Stability Guarantee',
          html: `<p>Reflection coefficients (PARCOR in LPC speech coding) parameterise stages. If any |K<sub>p</sub>|&ge;1, error variance would collapse to zero / synthesis poles leave unit circle (unstable speech synthesiser). <strong>|K<sub>p</sub>|&lt;1 for all p</strong> is proved, not assumed &mdash; and is the reason LPC transmits K\u2019s safely at 2.4 kbps vs 64 kbps PCM.</p>`
        },
        {
          h: 'Derivations: Variance Equality, Cauchy\u2013Schwarz Bound & Vaidyanathan Minimum-Phase Proof',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation steps (proofs exam expects)</div><ol class="deriv-steps">
            <li><span><strong>1. Forward/backward variance equality</strong> (WSS induction): base p=0 both =r<sub>x</sub>[0]; step uses recursions:</span><code class="eq-line">&sigma;<sub>p+1,f</sub><sup>2</sup> = &sigma;<sub>p</sub><sup>2</sup>(1 &minus; |K<sub>p+1</sub>|<sup>2</sup>) = &sigma;<sub>p+1,b</sub><sup>2</sup> \u225c &sigma;<sub>p+1</sub><sup>2</sup></code></li>
            <li><span><strong>2. Cauchy&ndash;Schwarz bound:</strong> &Delta;<sub>p</sub>=<e<sup>f</sup><sub>p&minus;1</sub>, e<sup>b</sup><sub>p&minus;1</sub>[n&minus;1]&gt;, K<sub>p</sub>=&Delta;<sub>p</sub>/&sigma;<sub>p&minus;1</sub><sup>2</sup>:</span><code class="eq-line">|&Delta;<sub>p</sub>|<sup>2</sup> &le; ||e<sup>f</sup>||<sup>2</sup>||e<sup>b</sup>||<sup>2</sup> = (&sigma;<sub>p&minus;1</sub><sup>2</sup>)<sup>2</sup> &nbsp;&rArr;&nbsp; |K<sub>p</sub>|<sup>2</sup> &le; 1</code></li>
            <li><span><strong>3. Strict inequality:</strong> equality needs linearly dependent errors &rArr; &sigma;<sub>p</sub><sup>2</sup>=&sigma;<sub>p&minus;1</sub><sup>2</sup>(1&minus;1)=0 perfect prediction. Physical processes have innovation noise (&sigma;<sub>p</sub><sup>2</sup>&gt;0) &rArr;</span><code class="eq-line">|K<sub>p</sub>| &lt; 1 &nbsp;&forall;p&ge;1</code></li>
            <li><span><strong>4. Vaidyanathan minimum-phase idea:</strong> factor A<sub>p</sub>(z)=&prod;(1&minus;q<sub>k</sub>z<sup>&minus;1</sup>). Orthogonality of full error to regressor space forces each root q=r<sub>yy</sub>[1]/r<sub>yy</sub>[0] for intermediate y; Cauchy&ndash;Schwarz gives |q|&lt;1. Hence all roots inside unit circle:</span><code class="eq-line">A<sub>p</sub>(z) minimum-phase &nbsp;&rArr;&nbsp; H(z)=1/A<sub>p</sub>(z) stable AR synthesis</code></li>
            <li><span><strong>5. Levinson recursions</strong> (polynomial form of lattice):</span><code class="eq-line">A<sub>p+1</sub>(z) = A<sub>p</sub>(z) &minus; K<sub>p+1</sub> z<sup>&minus;1</sup>B<sub>p</sub>(z), &nbsp; B<sub>p+1</sub>(z)=z<sup>&minus;1</sup>B<sub>p</sub>(z)&minus;K*<sub>p+1</sub>A<sub>p</sub>(z)</code></li>
          </ol></div>`
        }
      ],
      formula: { label: 'Stability bound & error-power decay', expr: '&sigma;<sub>p</sub><sup>2</sup> = &sigma;<sub>0</sub><sup>2</sup> &prod;<sub>m=1..p</sub>(1&minus;|K<sub>m</sub>|<sup>2</sup>)   ·   |K<sub>p</sub>|&lt;1   ·   A<sub>p</sub>(z) min-phase \u21d2 1/A<sub>p</sub> stable', note: 'Error power strictly decreases each order (factor 1&minus;|K|<sup>2</sup>) but stays positive; larger |K| (close to 1) = highly predictable/narrowband stage.' },
      example: {
        title: 'Error-power decay from reflection coefficients',
        q: 'sigma_0^2=10, K1=0.6, K2=0.3, K3=0.8. Compute sigma_3^2 and stability verdict.',
        steps: [
          '<code>&sigma;<sub>1</sub><sup>2</sup>=10(1&minus;0.36)=6.4</code>.',
          '<code>&sigma;<sub>2</sub><sup>2</sup>=6.4(1&minus;0.09)=5.824</code>.',
          '<code>&sigma;<sub>3</sub><sup>2</sup>=5.824(1&minus;0.64)=2.097</code>. All |K|&lt;1 \u2192 stable/minimum-phase.'
        ],
        ans: 'sigma_3^2=2.10; stable (all |K|<1)'
      },
      revision: [
        'Variance equality forward=backward by induction; sigma_{p+1}^2=sigma_p^2(1-|K_{p+1}|^2).',
        'Cauchy-Schwarz => |K|<=1; physical innovation => strict <1.',
        'All roots of A_p(z) inside unit circle => 1/A stable (LPC guarantee).'
      ],
      video: { id: '6M63cebk-44', t: '0:30', label: 'Gradient adaptive lattice and reflection coefficients' },
      pyqs: [
        { q: 'Prove forward and backward prediction error variances are equal at every order (WSS).', year: 'Question Bank', marks: 8, ans: '<p>Induction: p=0 both r<sub>x</sub>[0]. Assume &sigma;<sub>p,f</sub><sup>2</sup>=&sigma;<sub>p,b</sub><sup>2</sup>=&sigma;<sub>p</sub><sup>2</sup>. Expand E|e<sub>f</sub><sup>p+1</sup>|<sup>2</sup> and E|e<sub>b</sub><sup>p+1</sup>|<sup>2</sup> with lattice recursions/K definitions: both reduce to &sigma;<sub>p</sub><sup>2</sup>&minus;|&Delta;<sub>p+1</sub>|<sup>2</sup>/&sigma;<sub>p</sub><sup>2</sup>=&sigma;<sub>p</sub><sup>2</sup>(1&minus;|K<sub>p+1</sub>|<sup>2</sup>). Hence equal at p+1.</p>' },
        { q: 'Prove |K_p| < 1 using Cauchy-Schwarz. State consequence for AR model stability.', year: 'Question Bank', marks: 8, ans: '<p>K<sub>p</sub>=&Delta;<sub>p</sub>/&sigma;<sub>p&minus;1</sub><sup>2</sup>, &Delta;=<e<sup>f</sup><sub>p&minus;1</sub>,e<sup>b</sup><sub>p&minus;1</sub>>. C-S: |&Delta;|<sup>2</sup>&le;||e<sup>f</sup>||<sup>2</sup>||e<sup>b</sup>||<sup>2</sup>=( &sigma;<sub>p&minus;1</sub><sup>2</sup>)<sup>2</sup> (variance equality) \u2192 |K|<sup>2</sup>&le;1. Equality \u2192 zero prediction error, impossible with innovation noise \u2192 strict &lt;1. Hence A<sub>p</sub>(z) minimum-phase (Vaidyanathan root argument likewise |q|<sub>=|r<sub>yy</sub>[1]/r<sub>yy</sub>[0]|&lt;1), so AR synthesis 1/A<sub>p</sub>(z) unconditionally stable.</p>' },
        { q: 'Relation between lattice, AR modelling and LPC speech coding.', year: 'Question Bank', marks: 5, ans: '<p>Forward predictor polynomial A<sub>p</sub>(z) synthesis 1/A<sub>p</sub> is AR vocal-tract model; predictor coeffs = AR params, error var = excitation var. Reflection (PARCOR) coeffs K<sub>p</sub> parameterise lattice/Levinson recursions; |K|&lt;1 guarantees stable synthesis. LPC transmits K\u2019s+pitch (~2.4 kbps) instead of PCM 64 kbps.</p>' }
      ]
    }
  ]
});
