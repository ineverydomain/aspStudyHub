window.ASP = window.ASP || { modules: [], addModule(m) { this.modules.push(m); } };
window.ASP.addModule({
  id: 'm1', num: '01', title: 'Foundations & Correlation Structures', short: 'Foundations',
  color: '#6d28d9', grad: 'linear-gradient(135deg,#2e1065,#6d28d9)', soft: '#ede9fe',
  blurb: 'Why adaptive (not fixed) filters, FIR closed loop, random processes, WSS/ergodicity, autocorrelation–PSD, and correlation-matrix eigenstructure.',
  description: 'Module 1 lecture foundation: adaptive vs fixed filtering, canonical applications, probability/WSS/ergodicity, Wiener–Khinchin PSD, and properties of R (Toeplitz, Hermitian, positive-definite, eigenvalue spread).',
  topics: [
    {
      id: 'm1-1', title: 'Adaptive Filtering Concept, FIR Model & Applications', minutes: 14,
      oneLiner: 'An adaptive filter is a programmable FIR filter whose coefficients are continuously corrected by the error e[n]=d[n]−y[n], so it can track an unknown or changing system that a fixed filter cannot.',
      sections: [
        {
          h: 'Explanation: Why Fixed Filters Fail (Start Here)',
          html: `<p>A <strong>fixed (LTI) filter</strong> is designed once from <em>known</em> statistics and then frozen. It fails when any of these is false in real life:</p><ul>
          <li><strong>Unknown plant:</strong> the acoustic room, telephone hybrid, or radio channel impulse response was never measured.</li>
          <li><strong>Time-varying channel:</strong> multipath fading, Doppler and moving obstacles change the channel every fraction of a second.</li>
          <li><strong>Non-stationary noise:</strong> speech, traffic and keyboard noise change level and spectrum constantly.</li></ul>
          <p><strong>Adaptive filter definition:</strong> a filter with <em>adjustable</em> coefficients controlled by an <em>adaptive algorithm</em> that minimises a performance criterion (usually mean-square error) from live data &mdash; no human redesign needed.</p>
          <div class="callout tip"><span class="co-ico">💡</span><span><strong>Memory hook:</strong> Fixed filter = frozen w. Adaptive filter = w[n] updated every sample from the error. That one feedback arrow is the whole subject.</span></div>`
        },
        {
          h: 'Canonical Architecture & FIR Choice (Derivation of the Setup)',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation steps: from tapped delay line to error signal</div><ol class="deriv-steps">
            <li><span><strong>1. Regressor vector:</strong> group the current and past p input samples into one vector.</span><code class="eq-line">x[n] = [x[n], x[n&minus;1], &hellip;, x[n&minus;p]]<sup>T</sup></code></li>
            <li><span><strong>2. Weight vector:</strong> the p+1 adjustable tap weights at time n.</span><code class="eq-line">w[n] = [w<sub>0</sub>[n], w<sub>1</sub>[n], &hellip;, w<sub>p</sub>[n]]<sup>T</sup></code></li>
            <li><span><strong>3. Filtering process (inner product):</strong></span><code class="eq-line">y[n] = w<sup>T</sup>[n] x[n] = &Sigma;<sub>k=0..p</sub> w<sub>k</sub>[n] x[n&minus;k]</code></li>
            <li><span><strong>4. Error signal (feedback):</strong> compare output with desired response d[n].</span><code class="eq-line">e[n] = d[n] &minus; y[n] = d[n] &minus; w<sup>T</sup>[n] x[n]</code></li>
            <li><span><strong>5. Cost to minimise:</strong> mean-square error over the ensemble.</span><code class="eq-line">J(w) = E[e\u00b2[n]] = E[(d[n] &minus; w<sup>T</sup>x[n])\u00b2]</code></li>
            <li><span><strong>6. Adaptation step (generic):</strong> every algorithm in this course only supplies a rule for &Delta;w[n].</span><code class="eq-line">w[n+1] = w[n] + &Delta;w[n], &nbsp; &Delta;w[n] = f(x[n], e[n])</code></li>
          </ol></div>
          <p><strong>Why FIR, never IIR (exam favourite):</strong> (1) <em>Structural stability</em> &mdash; FIR poles are fixed at z=0, adapting zeros can never make it explode; IIR adaptation can push poles outside the unit circle. (2) <em>Convex cost</em> &mdash; because y is <em>linear</em> in w, J(w) is a bowl with one global minimum (Module 2); IIR output is nonlinear in feedback taps, giving many local minima where gradient descent gets trapped.</p>
          <p><strong>Two operating phases:</strong> <em>Training</em> &mdash; known pilot d[n] is sent, filter converges fast. <em>Tracking (decision-directed)</em> &mdash; payload data has no known d[n], so slicer decisions &circ;d[n] are substituted and adaptation continues slowly.</p>`
        },
        {
          h: 'Six Canonical Applications (Only x[n] and d[n] Change)',
          html: `<div class="table-wrap"><table class="data-table"><thead><tr><th>Application</th><th>Input x[n]</th><th>Desired d[n]</th><th>Goal</th></tr></thead><tbody>
          <tr><td><strong>System identification</strong></td><td>excitation u[n] driving both plant &amp; model</td><td>plant output h&lowast;u + noise</td><td>w[n] &rarr; h (unknown channel)</td></tr>
          <tr><td><strong>Adaptive noise cancellation</strong></td><td>noise reference sensor</td><td>primary = signal + noise</td><td>predict &amp; subtract noise, keep signal</td></tr>
          <tr><td><strong>Echo cancellation</strong></td><td>far-end speech</td><td>mic = echo + near-end speech</td><td>estimate &amp; subtract echo only</td></tr>
          <tr><td><strong>Channel equalisation</strong></td><td>distorted received samples</td><td>training symbols / decisions</td><td>undo ISI + noise enhancement care (DFE)</td></tr>
          <tr><td><strong>Adaptive line enhancement (ALE)</strong></td><td>delayed x[n&minus;&Delta;]</td><td>x[n] itself</td><td>enhance periodic signal, reject broadband noise</td></tr>
          <tr><td><strong>Smart antennas</strong></td><td>array element signals</td><td>desired user reference</td><td>beam toward user, null interferers</td></tr>
          </tbody></table></div>`
        }
      ],
      diagrams: [
        { id: 'adaptive-loop', caption: 'Closed-loop adaptive FIR filter', note: 'Draw delay line + w[n], summer for y, subtractor for e, update box fed by x[n] and e[n]. This one diagram earns marks in almost every paper.' },
        { id: 'adapt-apps', caption: 'Six canonical applications; training vs tracking', note: 'For any application question, state x[n], d[n] and what w converges to \u2014 that is the marking scheme.' }
      ],
      formula: { label: 'Adaptive filtering core relations', expr: 'y[n] = w<sup>T</sup>[n] x[n]   ·   e[n] = d[n] &minus; y[n]   ·   J(w) = E[e\u00b2[n]]   ·   w[n+1] = w[n] + &Delta;w[n]', note: 'Convention warning: this site uses <strong>e = d &minus; y</strong> everywhere, so LMS update carries a <strong>plus</strong> sign. If a textbook defines e = y &minus; d, flip the sign.' },
      example: {
        title: 'One LMS-style update by hand (preview of Module 2)',
        q: 'At sample n: x[n] = [1, 0.5]<sup>T</sup>, w[n] = [0.2, 0.1]<sup>T</sup>, d[n] = 1.0, &mu; = 0.1. Compute y, e and the LMS update.',
        steps: [
          'Output: <code>y = 0.2(1) + 0.1(0.5) = 0.25</code>.',
          'Error: <code>e = 1.0 &minus; 0.25 = 0.75</code>.',
          'Update: <code>&Delta;w = &mu; e x = 0.1 &times; 0.75 &times; [1, 0.5]<sup>T</sup> = [0.075, 0.0375]<sup>T</sup></code>.',
          'New weights: <code>w[n+1] = [0.275, 0.1375]<sup>T</sup></code> (moved toward making y closer to d).'
        ],
        ans: 'y=0.25, e=0.75, w[n+1]=[0.275, 0.1375]'
      },
      revision: [
        'Adaptive = FIR + error feedback + weight update every sample. Fixed filter cannot track unknown/time-varying statistics.',
        'y=w^T x, e=d-y, J=E[e^2]. FIR chosen: poles at z=0 (always stable) + single convex MSE bowl.',
        'Applications differ only in x[n]/d[n]: sysID, ANC, echo, equalisation, ALE, beamforming.'
      ],
      video: { id: '088g4IB9blI', t: '0:30', label: 'FIR adaptive filter structure and applications' },
      pyqs: [
        { q: 'What is the primary purpose of an adaptive filter? How does it differ from a fixed filter?', year: 'Question Bank', marks: 2, ans: '<p>An adaptive filter automatically changes its coefficients to reduce the difference between desired signal d(n) and output y(n), using e(n)=d(n)&minus;y(n) feedback. Purpose: estimate unknown/changing systems, cancel echo/noise, equalise channels. A fixed filter has constant coefficients designed for known stationary statistics and fails when the channel or noise changes; an adaptive filter tracks such changes continuously.</p>' },
        { q: 'Draw and explain the canonical adaptive-filter block diagram. Why are FIR structures preferred over IIR in adaptive filtering?', year: 'Question Bank', marks: 5, ans: '<p>Draw input delay line forming x[n], adjustable FIR w[n] producing y[n]=w<sup>T</sup>[n]x[n], subtractor forming e[n]=d[n]&minus;y[n], and weight-update box using x[n], e[n] to produce w[n+1]. <strong>FIR preferred:</strong> (1) poles fixed at z=0 so adaptation can never cause instability (IIR poles can migrate outside unit circle); (2) output linear in w gives strictly convex quadratic MSE with unique global minimum, no local-minimum traps.</p>' },
        { q: 'List applications of adaptive filters in telecommunication, audio, biomedical and radar systems.', year: 'Question Bank', marks: 5, ans: '<p><strong>Telecom:</strong> echo cancellation (telephone/VoIP hybrid), channel equalisation, interference suppression. <strong>Audio:</strong> acoustic echo cancellation, noise reduction, feedback suppression, speech enhancement. <strong>Biomedical:</strong> ECG/EEG/EMG denoising, power-line (50 Hz) interference and motion-artefact removal. <strong>Radar:</strong> clutter/interference suppression, moving-target detection, weak-echo enhancement. <strong>Wireless:</strong> channel estimation, beamforming, adaptive equalisation.</p>' },
        { q: 'Distinguish training mode and decision-directed tracking mode of an adaptive equaliser.', year: 'Question Bank', marks: 3, ans: '<p><strong>Training:</strong> transmitter sends known pilot sequence; receiver generates exact d[n] replica; fast convergence to Wiener solution. <strong>Decision-directed tracking:</strong> after training, payload data is unknown; slicer decisions &circ;d[n] (correct at low BER) substitute for d[n] so adaptation tracks slow channel drift.</p>' }
      ]
    },
    {
      id: 'm1-2', title: 'Random Processes, WSS & Ergodicity', minutes: 12,
      oneLiner: 'Adaptive algorithms work with ensemble averages E[\u00b7] that hardware cannot measure directly; WSS says statistics depend only on lag, and ergodicity says one long recording\u2019s time average equals that ensemble average.',
      sections: [
        {
          h: 'Explanation: Random Variables & Expectation (Intuition First)',
          html: `<p>A <strong>random variable</strong> x assigns a number to each outcome of an experiment. Its <strong>expectation (mean)</strong> E[x] is the ensemble average over infinitely many parallel repetitions — the "average behaviour". Key moments:</p><ul>
          <li><strong>Mean</strong> &mu;<sub>x</sub> = E[x] (DC component).</li>
          <li><strong>Variance/power</strong>: &sigma;<sub>x</sub><sup>2</sup> = E[|x&minus;&mu;<sub>x</sub>|<sup>2</sup>] = E[|x|<sup>2</sup>] &minus; |&mu;<sub>x</sub>|<sup>2</sup>.</li>
          <li><strong>Zero-mean convention</strong> (used throughout ASP): &mu;<sub>x</sub>=&mu;<sub>d</sub>=0 after DC removal, so covariance = correlation: C<sub>xy</sub> = R<sub>xy</sub> = E[x y*], and variance = power.</li></ul>
          <p><strong>Independence vs uncorrelatedness:</strong> independence (joint pdf factors, <em>every</em> nonlinear function decorrelates) &rArr; uncorrelated (only E[xy*]=E[x]E[y*]=0). Converse is false in general — <em>except</em> for jointly Gaussian variables, where uncorrelated &hArr; independent (proof sketch in derivation box).</p>`
        },
        {
          h: 'Derivations: WSS Conditions, Ergodicity & Gaussian Theorem',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation: what WSS assumes and why hardware can use time averages</div><ol class="deriv-steps">
            <li><span><strong>1. Wide-Sense Stationarity (WSS) \u2014 two conditions only:</strong></span><code class="eq-line">E[x[n]] = &mu;<sub>x</sub> = constant (independent of n)</code><code class="eq-line">r<sub>x</sub>[n, n&minus;k] \u225c E[x[n] x*[n&minus;k]] = r<sub>x</sub>[k] (depends on lag k only)</code></li>
            <li><span><strong>2. Joint WSS</strong> for x and d additionally needs cross-correlation lag-only:</span><code class="eq-line">r<sub>dx</sub>[k] \u225c E[d[n] x*[n&minus;k]]</code></li>
            <li><span><strong>3. Ergodicity bridge:</strong> hardware sees ONE record x[0..N], not the ensemble. If ergodic:</span><code class="eq-line">E[x[n]] = lim<sub>N&rarr;&infin;</sub> (1/(2N+1)) &Sigma;<sub>n=&minus;N..N</sub> x[n]</code><code class="eq-line">r<sub>x</sub>[k] = lim<sub>N&rarr;&infin;</sub> (1/(2N+1)) &Sigma;<sub>n</sub> x[n] x*[n&minus;k]</code></li>
            <li><span><strong>4. Jointly Gaussian special case:</strong> pdf \u221d exp(&minus;&frac12;x<sup>T</sup>R<sup>&minus;1</sup>x). If uncorrelated, R is diagonal, exponent splits into a sum, pdf factors:</span><code class="eq-line">p(x) = &prod;<sub>i</sub> p<sub>i</sub>(x<sub>i</sub>) &nbsp;&rArr;&nbsp; uncorrelated &hArr; independent (Gaussian only)</code></li>
            <li><span><strong>5. LTI filtering of WSS input:</strong> mean scales by H(e<sup>j0</sup>), output autocorrelation is double convolution:</span><code class="eq-line">r<sub>y</sub>[k] = h[k] &lowast; h*[&minus;k] &lowast; r<sub>x</sub>[k], &nbsp; &Phi;<sub>y</sub>(e<sup>jw</sup>) = |H(e<sup>jw</sup>)|<sup>2</sup> &Phi;<sub>x</sub>(e<sup>jw</sup>)</code></li>
          </ol></div>`
        }
      ],
      formula: { label: 'WSS + ergodicity in four lines', expr: 'E[x[n]] = &mu;<sub>x</sub> (constant)   ·   r<sub>x</sub>[n,n&minus;k] = r<sub>x</sub>[k]   ·   time avg \u2192 ensemble avg (ergodic)   ·   Gaussian: uncorr. \u21d4 indep.', note: 'Strict-sense stationarity = full joint pdf time-invariant (stronger). MAKAUT adaptive-filter theory almost always needs only <strong>WSS</strong>.' },
      example: {
        title: 'Check WSS claim for x[n] = A cos(&omega;<sub>0</sub>n + &Theta;), &Theta; uniform on [0,2&pi;)',
        q: 'Show this random-phase sinusoid is WSS (mean zero, autocorrelation lag-only) and find r_x[k].',
        steps: [
          'Mean: <code>E[x[n]] = A E[cos(&omega;<sub>0</sub>n+&Theta;)] = 0</code> (uniform phase averages to zero at every n).',
          'Autocorrelation: <code>E[x[n]x[n&minus;k]] = (A\u00b2/2) E[cos(&omega;<sub>0</sub>n+&Theta;)cos(&omega;<sub>0</sub>(n&minus;k)+&Theta;)]</code>.',
          'Product-to-sum leaves <code>(A\u00b2/2)·cos(&omega;<sub>0</sub>k)</code> \u2014 n cancels, lag k remains.',
          'Therefore <code>r<sub>x</sub>[k] = (A\u00b2/2) cos(&omega;<sub>0</sub>k)</code>, periodic forever (no decay) \u2014 exactly why ALE can predict a sinusoid.'
        ],
        ans: 'WSS with r_x[k]=(A^2/2)cos(w0 k); power r_x[0]=A^2/2'
      },
      revision: [
        'WSS = constant mean + autocorrelation depends on lag only. Jointly WSS also for cross-correlation.',
        'Ergodicity: one long time average \u2248 ensemble average \u2014 justifies estimating R,p from recorded data.',
        'Independent \u21d2 uncorrelated always; converse only under joint Gaussianity.'
      ],
      video: { id: '599Xi1gKIt8', t: '0:30', label: 'WSS vs strict stationarity and ergodicity in random processes' },
      pyqs: [
        { q: 'Define wide-sense stationarity (WSS) for a discrete-time random process. How does it differ from strict-sense stationarity?', year: 'Question Bank', marks: 3, ans: '<p>A process {x[n]} is <strong>WSS</strong> if (1) E[x[n]] = &mu;<sub>x</sub> constant for all n, and (2) autocorrelation E[x[n]x*[n&minus;k]] = r<sub>x</sub>[k] depends only on lag k. <strong>Strict-sense stationarity</strong> requires the full joint pdf to be time-shift invariant (all orders), which is stronger than needed; adaptive-filter theory uses second-order WSS conditions.</p>' },
        { q: 'What is ergodicity? Why is it essential for practical adaptive-filter hardware?', year: 'Question Bank', marks: 5, ans: '<p>Expectations are ensemble averages over infinitely many parallel realisations, but hardware observes <em>one</em> time record. An ergodic process has time averages converging to ensemble averages: E[x[n]] = lim (1/(2N+1))&Sigma;x[n] and r<sub>x</sub>[k] = lim (1/(2N+1))&Sigma;x[n]x*[n&minus;k]. This justifies estimating R and p from finite measured data (sample averages) and implementing LMS/RLS in real time.</p>' },
        { q: 'State the jointly Gaussian uncorrelatedness\u2013independence theorem.', year: 'Question Bank', marks: 3, ans: '<p>For jointly Gaussian zero-mean variables with pdf \u221d exp(&minus;&frac12;x<sup>T</sup>R<sup>&minus;1</sup>x), uncorrelatedness (diagonal R) makes the exponent separable, so p(x)=&prod;p<sub>i</sub>(x<sub>i</sub>): <strong>uncorrelated &hArr; independent</strong>. For non-Gaussian variables, uncorrelated does not imply independence.</p>' }
      ]
    },
    {
      id: 'm1-3', title: 'Autocorrelation, Cross-Correlation & Power Spectral Density', minutes: 12,
      oneLiner: 'Autocorrelation r_x[k] measures how similar x[n] is to its delayed copy; its Fourier transform (Wiener\u2013Khinchin) is the power spectral density, which must be real and non-negative at every frequency.',
      sections: [
        {
          h: 'Explanation: Correlation as Similarity & Power vs Frequency',
          html: `<p><strong>Autocorrelation</strong> r<sub>x</sub>[k]=E[x[n]x*[n&minus;k]] answers: "if I know x[n], how much does x[n&minus;k] resemble it?" Large |r<sub>x</sub>[k]| \u2192 predictable (narrowband); r<sub>x</sub>[k]=0 for k&ne;0 \u2192 white noise, nothing predictable. <strong>Cross-correlation</strong> r<sub>dx</sub>[k]=E[d[n]x*[n&minus;k]] is the same idea between desired and input \u2014 it fills vector p in Wiener theory.</p>
          <p><strong>PSD &Phi;<sub>x</sub>(e<sup>jw</sup>)</strong> redistributes total power r<sub>x</sub>[0] across frequency: peaks = resonant/narrowband energy, flat = white. Valid autocorrelation \u21d4 valid PSD (real, &ge;0).</p>
          <div class="callout warn"><span class="co-ico">⚠️</span><span><strong>Exam trap:</strong> r<sub>x</sub>[0] is <em>average power</em>, not variance unless mean is zero. Maximum claim must use Cauchy&ndash;Schwarz: |r<sub>x</sub>[k]| &le; r<sub>x</sub>[0].</span></div>`
        },
        {
          h: 'Derivations: Symmetry, Maximum at Zero Lag (Cauchy\u2013Schwarz) & PSD \u2265 0',
          html: `<div class="deriv-box"><div class="deriv-title">Proof steps you can reproduce in full (8\u201310 marks)</div><ol class="deriv-steps">
            <li><span><strong>1. Definitions (zero-mean WSS):</strong></span><code class="eq-line">r<sub>x</sub>[k] = E[x[n] x*[n&minus;k]], &nbsp; r<sub>dx</sub>[k] = E[d[n] x*[n&minus;k]]</code></li>
            <li><span><strong>2. Conjugate symmetry:</strong> shift index m=n+k and conjugate.</span><code class="eq-line">r<sub>x</sub>[&minus;k] = r<sub>x</sub>*[k] &nbsp;&rArr;&nbsp; real process: r<sub>x</sub>[&minus;k] = r<sub>x</sub>[k] (even)</code></li>
            <li><span><strong>3. Maximum at zero lag via Cauchy&ndash;Schwarz</strong> with u=x[n], v=x[n&minus;k]:</span><code class="eq-line">|E[uv*]|<sup>2</sup> &le; E[|u|<sup>2</sup>] E[|v|<sup>2</sup>] &nbsp;&rArr;&nbsp; |r<sub>x</sub>[k]|<sup>2</sup> &le; r<sub>x</sub>[0] \u00b7 r<sub>x</sub>[0]</code><code class="eq-line">|r<sub>x</sub>[k]| &le; r<sub>x</sub>[0] = E[|x[n]|<sup>2</sup>] &ge; 0</code></li>
            <li><span><strong>4. Wiener&ndash;Khinchin pair:</strong></span><code class="eq-line">&Phi;<sub>x</sub>(e<sup>jw</sup>) = &Sigma;<sub>k=&minus;&infin;..&infin;</sub> r<sub>x</sub>[k] e<sup>&minus;jwk</sup></code><code class="eq-line">r<sub>x</sub>[k] = (1/2&pi;) &int;<sub>&minus;&pi;</sub><sup>&pi;</sup> &Phi;<sub>x</sub>(e<sup>jw</sup>) e<sup>jwk</sup> dw, &nbsp; r<sub>x</sub>[0] = (1/2&pi;) &int; &Phi;<sub>x</sub> dw</code></li>
            <li><span><strong>5. PSD non-negativity proof:</strong> pass x through ideal narrow bandpass H<sub>&omega;0</sub> of width &Delta;&omega; centred at &omega;<sub>0</sub>. Output power:</span><code class="eq-line">&sigma;<sub>y</sub><sup>2</sup> = r<sub>y</sub>[0] \u2248 (&Delta;&omega;/2&pi;) &Phi;<sub>x</sub>(e<sup>j&omega;0</sup>) &nbsp; as &Delta;&omega;&rarr;0</code><code class="eq-line">But &sigma;<sub>y</sub><sup>2</sup> = E[|y|<sup>2</sup>] &ge; 0 and &Delta;&omega; &gt; 0 &nbsp;&rArr;&nbsp; &Phi;<sub>x</sub>(e<sup>jw</sup>) &ge; 0 &nbsp;&forall; w</code></li>
            <li><span><strong>6. White noise special case:</strong></span><code class="eq-line">r<sub>v</sub>[k] = &sigma;<sub>v</sub><sup>2</sup> &delta;[k] &nbsp;&rArr;&nbsp; &Phi;<sub>v</sub>(e<sup>jw</sup>) = &sigma;<sub>v</sub><sup>2</sup> (flat, constant)</code></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'acf-psd', caption: 'Autocorrelation shape and nonnegative PSD (Wiener\u2013Khinchin pair)', note: 'Shade r_x[0] as tallest point. Under PSD curve, total area (1/2pi)\u00b7integral equals r_x[0].' },
      formula: { label: 'Correlation & PSD essentials', expr: 'r<sub>x</sub>[k] = E[x[n]x*[n&minus;k]]   ·   |r<sub>x</sub>[k]| &le; r<sub>x</sub>[0]   ·   &Phi;<sub>x</sub>(e<sup>jw</sup>) = &Sigma; r<sub>x</sub>[k] e<sup>&minus;jwk</sup> &ge; 0', note: 'Real autocorrelation is <strong>even</strong> (r[&minus;k]=r[k]); complex is conjugate-symmetric. PSD negativity anywhere proves the sequence is <strong>not</strong> a valid autocorrelation.' },
      example: {
        title: 'Autocorrelation and PSD of discrete white noise',
        q: 'Process v[n] is zero-mean white noise, variance &sigma;<sub>v</sub><sup>2</sup>=2. Find r_v[k] and &Phi;_v and total power check.',
        steps: [
          'By definition uncorrelated samples: <code>r<sub>v</sub>[k]=2&delta;[k]</code> (2 at k=0, 0 else).',
          'DTFT: <code>&Phi;<sub>v</sub>(e<sup>jw</sup>)=&Sigma; 2&delta;[k]e<sup>&minus;jwk</sup>=2</code> flat.',
          'Power check: <code>(1/2&pi;)&int;<sub>&minus;&pi;</sub><sup>&pi;</sup>2 dw = 2 = r<sub>v</sub>[0]</code> \u2713.'
        ],
        ans: 'r_v[k]=2delta[k]; Phi_v=2 (flat); power=2'
      },
      revision: [
        'r_x[0]=power, max at zero lag (Cauchy-Schwarz), even for real signals.',
        'Wiener-Khinchin: PSD is DTFT of autocorrelation; PSD >=0 proof via narrowband filter power.',
        'White noise: impulse autocorrelation, flat PSD.'
      ],
      video: { id: 'tmRCEkReeJU', t: '0:30', label: 'Autocorrelation, cross-correlation and power spectral density' },
      pyqs: [
        { q: 'Prove that for a WSS process |r_x[k]| \u2264 r_x[0] for all k, and list symmetry properties of autocorrelation.', year: 'Question Bank', marks: 5, ans: '<p>Apply Cauchy&ndash;Schwarz to u=x[n], v=x[n&minus;k]: |E[uv*]|<sup>2</sup> &le; E[|u|<sup>2</sup>]E[|v|<sup>2</sup>], i.e. |r<sub>x</sub>[k]|<sup>2</sup> &le; r<sub>x</sub>[0]<sup>2</sup>, so |r<sub>x</sub>[k]| &le; r<sub>x</sub>[0]=E[|x[n]|<sup>2</sup>]&ge;0. Properties: conjugate symmetry r<sub>x</sub>[&minus;k]=r<sub>x</sub>*[k] (even if real), maximum at k=0, r<sub>x</sub>[0]=average power, periodic component in x gives non-decaying periodic r<sub>x</sub>[k].</p>' },
        { q: 'State and explain the Wiener&ndash;Khinchin theorem. Prove the PSD is non-negative.', year: 'Question Bank', marks: 5, ans: '<p><strong>Theorem:</strong> &Phi;<sub>x</sub>(e<sup>jw</sup>)=&Sigma;r<sub>x</sub>[k]e<sup>&minus;jwk</sup> and inverse r<sub>x</sub>[k]=(1/2&pi;)&int;&Phi;e<sup>jwk</sup>dw. <strong>Non-negativity:</strong> filter x with ideal bandpass width &Delta;&omega; at &omega;<sub>0</sub>; output power &sigma;<sub>y</sub><sup>2</sup>&asymp;(&Delta;&omega;/2&pi;)&Phi;<sub>x</sub>(&omega;<sub>0</sub>). Since &sigma;<sub>y</sub><sup>2</sup>=E[|y|<sup>2</sup>]&ge;0, &Phi;<sub>x</sub>(&omega;<sub>0</sub>)&ge;0 for every &omega;<sub>0</sub>.</p>' },
        { q: 'Define discrete-time white noise in correlation and PSD terms.', year: 'Question Bank', marks: 2, ans: '<p>Zero-mean process with r<sub>v</sub>[k]=&sigma;<sub>v</sub><sup>2</sup>&delta;[k] (uncorrelated samples) and flat PSD &Phi;<sub>v</sub>(e<sup>jw</sup>)=&sigma;<sub>v</sub><sup>2</sup> constant over [&minus;&pi;,&pi;].</p>' }
      ]
    },
    {
      id: 'm1-4', title: 'Correlation Matrix R: Structure, Eigenvalues & MSE Geometry', minutes: 14,
      oneLiner: 'R=E[x[n]x<sup>T</sup>[n]] is Toeplitz and positive-semidefinite; its eigenvalues rotate the MSE bowl into independent modes, and the spread \u03c7=\u03bb<sub>max</sub>/\u03bb<sub>min</sub> controls all LMS convergence speed.',
      sections: [
        {
          h: 'Explanation: From Regressor Vector to Matrix R',
          html: `<p>Stacking p+1 delayed samples gives regressor x[n]. Their second-order statistics form the <strong>autocorrelation (correlation) matrix</strong> R. WSS makes every diagonal constant (Toeplitz):</p>
          <p style="text-align:center"><code class="eq-line" style="display:inline-block">R = [[r<sub>x</sub>[0], r<sub>x</sub>[1], &hellip;, r<sub>x</sub>[p]]; [r<sub>x</sub>*[1], r<sub>x</sub>[0], &hellip;], &hellip;]</code></p>
          <ul>
          <li><strong>Hermitian/symmetric:</strong> R<sup>H</sup>=R (real case R<sup>T</sup>=R), so eigenvalues real, eigenvectors orthogonal.</li>
          <li><strong>Positive-semidefinite:</strong> u<sup>H</sup>Ru=E[|u<sup>H</sup>x[n]|<sup>2</sup>]&ge;0 for all u. Strictly positive-definite (&gt;0) iff no sample is an exact linear combination of others (full-rank / innovation present) &mdash; then R invertible.</li>
          <li><strong>Trace = total tap power:</strong> Tr(R)=(p+1)r<sub>x</sub>[0]=&Sigma;&lambda;<sub>i</sub>. Eigenvalues thus share a fixed power budget.</li>
          <li><strong>Eigenvalues bound:</strong> S<sub>min</sub> &le; &lambda;<sub>i</sub>(R) &le; S<sub>max</sub> where S is the PSD (Rayleigh quotient) &mdash; white input &rArr; all &lambda; equal.</li></ul>`
        },
        {
          h: 'Derivations: PSD Proof, Eigendecomposition & MSE Bowl-in-Modal-Form',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation: why R is PSD, why eigenvalues are real/orthogonal, and J in modal coordinates</div><ol class="deriv-steps">
            <li><span><strong>1. Positive-semidefiniteness (one line):</strong></span><code class="eq-line">u<sup>H</sup>Ru = E[u<sup>H</sup>x[n]x<sup>H</sup>[n]u] = E[|u<sup>H</sup>x[n]|<sup>2</sup>] &ge; 0</code></li>
            <li><span><strong>2. Eigenvalue reality:</strong> for Rq<sub>i</sub>=&lambda;<sub>i</sub>q<sub>i</sub>, premultiply by q<sub>i</sub><sup>H</sup> and conjugate:</span><code class="eq-line">&lambda;<sub>i</sub>||q<sub>i</sub>||<sup>2</sup> = q<sub>i</sub><sup>H</sup>Rq<sub>i</sub> = &lambda;<sub>i</sub>*||q<sub>i</sub>||<sup>2</sup> &nbsp;&rArr;&nbsp; &lambda;<sub>i</sub> real</code></li>
            <li><span><strong>3. Orthogonality for distinct eigenvalues:</strong></span><code class="eq-line">q<sub>j</sub><sup>H</sup>Rq<sub>i</sub> = &lambda;<sub>i</sub>q<sub>j</sub><sup>H</sup>q<sub>i</sub> = &lambda;<sub>j</sub>q<sub>j</sub><sup>H</sup>q<sub>i</sub> &nbsp;&rArr;&nbsp; (&lambda;<sub>i</sub>&minus;&lambda;<sub>j</sub>)q<sub>j</sub><sup>H</sup>q<sub>i</sub>=0</code></li>
            <li><span><strong>4. Spectral theorem:</strong> orthonormal Q, diagonal &Lambda;:</span><code class="eq-line">R = Q&Lambda;Q<sup>H</sup>, &nbsp; &Lambda; = Q<sup>H</sup>RQ = diag(&lambda;<sub>1</sub>,&hellip;)</code></li>
            <li><span><strong>5. MSE in modal coordinates</strong> (v=w&minus;w<sub>opt</sub>, v&prime;=Q<sup>T</sup>v):</span><code class="eq-line">J(w) = J<sub>min</sub> + v<sup>T</sup>Rv = J<sub>min</sub> + &Sigma;<sub>i</sub> &lambda;<sub>i</sub>(v<sub>i</sub>&prime;)<sup>2</sup></code></li>
            <li><span><strong>6. Geometry:</strong> contours are hyper-ellipsoids; axis i length \u221d 1/&radic;&lambda;<sub>i</sub>. White input (&lambda; all equal, &chi;=1): spheres &mdash; gradient points straight down. Coloured input (&chi;&gt;&gt;1): long canyon &mdash; steep-wall modes bounce, floor modes crawl. This single picture explains LMS, steepest descent and lattice motivation.</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'corr-matrix', caption: 'Toeplitz correlation matrix and eigenvalue-shaped MSE bowl', note: 'Draw R with r0 on main diagonal, r1 on first off-diagonals. Next to it draw elongated ellipse contours labelled lambda_max (steep) and lambda_min (floor).' },
      formula: { label: 'Correlation-matrix essentials', expr: 'R = E[x[n]x<sup>H</sup>[n]] (Toeplitz, Hermitian)   ·   u<sup>H</sup>Ru = E[|u<sup>H</sup>x|<sup>2</sup>] &ge; 0   ·   Tr(R) = &Sigma;&lambda;<sub>i</sub> = (p+1)r<sub>x</sub>[0]   ·   &chi;(R) = &lambda;<sub>max</sub>/&lambda;<sub>min</sub>', note: 'Eigenvalue word problem checklist: characteristic polynomial <strong>det(A&minus;&lambda;I)=0</strong>, solve &lambda;, then (A&minus;&lambda;I)v=0, verify Av=&lambda;v. Any nonzero scalar multiple of v is correct.' },
      sim: 'sim-eigen',
      example: {
        title: 'Eigenstructure of A = [[4,5,2],[5,4,2],[2,2,2]] (question-bank matrix)',
        q: 'Find eigenvalues and eigenvectors. Use characteristic factorisation and verify one vector by substitution.',
        steps: [
          'Characteristic: <code>det(A&minus;&lambda;I) = 0 \u21d2 (&lambda;&minus;10)(&lambda;&minus;1)(&lambda;+1) = 0</code> (expand sign convention may flip overall sign).',
          'Eigenvalues: <code>&lambda;<sub>1</sub>=10, &lambda;<sub>2</sub>=1, &lambda;<sub>3</sub>=&minus;1</code>; trace check <code>10+1&minus;1=10=4+4+2</code> \u2713, det check <code>10&times;1&times;(&minus;1)=&minus;10=det(A)</code>.',
          'For &lambda;=10: <code>(A&minus;10I)v=0 \u21d2 v<sub>1</sub>=[2,2,1]<sup>T</sup></code>. Verify: <code>Av<sub>1</sub>=[20,20,10]<sup>T</sup>=10v<sub>1</sub></code> \u2713.',
          'Others: <code>&lambda;=1: v<sub>2</sub>=[&minus;1,&minus;1,4]<sup>T</sup></code>; <code>&lambda;=&minus;1: v<sub>3</sub>=[&minus;1,1,0]<sup>T</sup></code>. (Indefinite matrix &mdash; not a correlation matrix, since R must be PSD.)'
        ],
        ans: 'lambda = 10, 1, -1; v1=[2,2,1], v2=[-1,-1,4], v3=[-1,1,0]'
      },
      revision: [
        'R Toeplitz+PSD; full-rank \u21d2 positive-definite \u21d2 invertible, all lambda_i>0.',
        'Tr(R)=sum lambda_i=(p+1)r_x[0]; det(R)=product lambda_i; spread chi=lambda_max/lambda_min.',
        'MSE modal form J=Jmin+sum lambda_i v_i^2 explains canyon vs sphere convergence.'
      ],
      video: { id: 'keOBDWgprVg', t: '0:30', label: 'Correlation matrix properties and eigenvalue spread' },
      pyqs: [
        { q: 'Prove the autocorrelation matrix R is Hermitian (symmetric) and positive-semidefinite. When is it strictly positive-definite?', year: 'Question Bank', marks: 5, ans: '<p><strong>Hermitian:</strong> R<sup>H</sup>=(E[xx<sup>H</sup>])<sup>H</sup>=E[(xx<sup>H</sup>)<sup>H</sup>]=R. <strong>PSD:</strong> u<sup>H</sup>Ru=E[|u<sup>H</sup>x[n]|<sup>2</sup>]&ge;0. <strong>Strictly PD</strong> iff u<sup>H</sup>x[n]=0 w.p.1 only for u=0, i.e. no sample is an exact linear combination of others (full-rank process with innovation noise); then all &lambda;<sub>i</sub>&gt;0, det(R)&gt;0, R invertible.</p>' },
        { q: 'Show every eigenvalue of a WSS correlation matrix lies between min and max PSD values.', year: 'Question Bank', marks: 5, ans: '<p>For Toeplitz R<sub>M</sub>, v<sup>H</sup>R<sub>M</sub>v=(1/2&pi;)&int;S<sub>x</sub>(&omega;)|V(&omega;)|<sup>2</sup>d&omega; and v<sup>H</sup>v=(1/2&pi;)&int;|V|<sup>2</sup>dw (Parseval). If S<sub>min</sub>&le;S<sub>x</sub>(&omega;)&le;S<sub>max</sub>, integrate inequalities: S<sub>min</sub>v<sup>H</sup>v &le; v<sup>H</sup>Rv &le; S<sub>max</sub>v<sup>H</sup>v. For eigenvector, Rayleigh quotient v<sup>H</sup>Rv/v<sup>H</sup>v=&lambda;<sub>i</sub>, hence S<sub>min</sub>&le;&lambda;<sub>i</sub>&le;S<sub>max</sub>.</p>' },
        { q: 'Find eigenvalues/eigenvectors of A=[[4,5,2],[5,4,2],[2,2,2]].', year: 'Question Bank', marks: 5, ans: '<p>det(A&minus;&lambda;I)=0 factors as (&lambda;&minus;10)(&lambda;&minus;1)(&lambda;+1)=0 (up to sign), so &lambda;=10,1,&minus;1. Nullspaces give v<sub>10</sub>=[2,2,1]<sup>T</sup>, v<sub>1</sub>=[&minus;1,&minus;1,4]<sup>T</sup>, v<sub>&minus;1</sub>=[&minus;1,1,0]<sup>T</sup> (any nonzero multiple valid; verify Av=&lambda;v).</p>' },
        { q: 'State the low-rank eigenvalue model and one communication application.', year: 'Question Bank', marks: 3, ans: '<p>Received covariance often has few dominant eigenvalues and many tiny ones: signal energy lives in a low-dimensional subspace. Keep dominant eigenvectors, discard weak (noise) modes. Applications: smart-antenna beamforming / DOA estimation, interference subspace suppression, MIMO channel estimation, reduced-rank equalisation \u2014 less computation, better robustness with limited snapshots.</p>' }
      ]
    }
  ]
});
