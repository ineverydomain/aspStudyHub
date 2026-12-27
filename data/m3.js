window.ASP = window.ASP || { modules: [], addModule(m) { this.modules.push(m); } };
window.ASP.addModule({
  id: 'm3', num: '03', title: 'LMS Convergence, EMSE & Variants', short: 'Convergence',
  color: '#db2777', grad: 'linear-gradient(135deg,#500724,#db2777)', soft: '#fce7f3',
  blurb: 'Mean convergence proof, mean-square/EMSE/misadjustment derivation, small-mu low-pass behaviour, NLMS minimal-perturbation derivation, sign/block/complex variants.',
  description: 'Repeated MAKAUT long answers: 0<mu<2/lambda_max (mean), stricter 2/Tr(R) (mean-square), EMSE~(mu/2)Tr(R)sigma^2, LMS as low-pass smoother, NLMS 0<mu<2.',
  topics: [
    {
      id: 'm3-1', title: 'LMS Mean Convergence Derivation (Independence Assumption)', minutes: 13,
      oneLiner: 'Taking expectations of LMS error dynamics \u2014 after invoking Widrow\u2019s independence assumption so E[x x<sup>T</sup> \u03b4]=R E[\u03b4] \u2014 each eigenmode decays as (1\u2212\u03bc\u03bb<sub>i</sub>)<sup>n</sup>, hence 0&lt;\u03bc&lt;2/\u03bb<sub>max</sub>.',
      sections: [
        {
          h: 'Explanation: Mean Convergence vs Weights "Dancing"',
          html: `<p><strong>Convergence in the mean</strong> only says <em>average</em> weights E[w[n]] \u2192 w<sub>opt</sub>. Individual w[n] keeps jittering from gradient noise (next topic). Still, mean analysis gives the first necessary step-size bound and mode time constants.</p>
          <p><strong>Weight error vector:</strong> define (either sign convention works if consistent) &delta;[n]=w[n]&minus;w<sub>opt</sub> or v=w<sub>opt</sub>&minus;w. This site uses &delta;=w&minus;w<sub>opt</sub> below; magnitude result identical.</p>`
        },
        {
          h: 'Derivation: Weight-Error Dynamics \u2192 Expectation \u2192 Eigenmodes',
          html: `<div class="deriv-box"><div class="deriv-title">Full mean-convergence proof (8-mark answer skeleton)</div><ol class="deriv-steps">
            <li><span><strong>1. Error in terms of weight error:</strong> e[n]=e<sub>0</sub>[n]&minus;x<sup>T</sup>[n]&delta;[n], where e<sub>0</sub>=d&minus;w<sub>opt</sub><sup>T</sup>x is optimal (Wiener) error.</span><code class="eq-line">e[n] = e<sub>0</sub>[n] &minus; x<sup>T</sup>[n]&delta;[n]</code></li>
            <li><span><strong>2. LMS update for &delta;:</strong></span><code class="eq-line">&delta;[n+1] = &delta;[n] + &mu;e[n]x[n] = (I &minus; &mu;x[n]x<sup>T</sup>[n])&delta;[n] + &mu;e<sub>0</sub>[n]x[n]</code></li>
            <li><span><strong>3. Take expectation.</strong> Orthogonality kills second term: E[e<sub>0</sub>x]=0 (Wiener-Hopf).</span><code class="eq-line">E[&delta;[n+1]] = E[(I&minus;&mu;xx<sup>T</sup>)&delta;[n]] + 0</code></li>
            <li><span><strong>4. Independence assumption (state explicitly!):</strong> assume &delta;[n] (built from <em>past</em> samples) independent of current x[n],d[n]. Then expectation factors:</span><code class="eq-line">E[(I&minus;&mu;xx<sup>T</sup>)&delta;] = (I &minus; &mu;E[xx<sup>T</sup>])E[&delta;] = (I &minus; &mu;R) E[&delta;[n]]</code></li>
            <li><span><strong>5. Mean recursion identical to steepest descent:</strong></span><code class="eq-line">m<sub>&delta;</sub>[n+1] = (I &minus; &mu;R) m<sub>&delta;</sub>[n], &nbsp; m<sub>&delta;</sub>[n]\u225cE[&delta;[n]]</code></li>
            <li><span><strong>6. Modal solution</strong> (Q<sup>T</sup>RQ=&Lambda;):</span><code class="eq-line">m<sub>&delta;,i</sub>&prime;[n] = (1 &minus; &mu;&lambda;<sub>i</sub>)<sup>n</sup> m<sub>&delta;,i</sub>&prime;[0]</code></li>
            <li><span><strong>7. Decay condition:</strong></span><code class="eq-line">|1 &minus; &mu;&lambda;<sub>i</sub>| &lt; 1 &nbsp;&forall;i &nbsp;&rArr;&nbsp; 0 &lt; &mu; &lt; 2/&lambda;<sub>max</sub></code></li>
          </ol></div>
          <div class="callout warn"><span class="co-ico">⚠️</span><span><strong>Independence caveat (write it):</strong> &delta;[n] and x[n] share p delayed samples, so never strictly independent. Small &mu; makes w a slow integrator (low-pass), decoupling time scales &mdash; approximation validated by simulation. Mean-square bound is stricter (next topic).</span></div>`
        }
      ],
      diagram: { id: 'lms-convergence', caption: 'Eigenmode decay rates (1\u2212\u03bc\u03bb_i)^n and EMSE trade-off', note: 'Slowest mode lambda_min sets settling time; lambda_max sets stability bound. Draw both exponentials.' },
      formula: { label: 'LMS mean convergence', expr: 'E[v[n+1]] = (I &minus; &mu;R) E[v[n]]   ·   mode factor = 1 &minus; &mu;&lambda;<sub>i</sub>   ·   0 &lt; &mu; &lt; 2/&lambda;<sub>max</sub>', note: 'Conservative practical bound without eigenvalues: <strong>&mu; &lt; 2/Tr(R)</strong>. Mean-square stability needs even smaller &mu; (distribution-dependent).' },
      sim: 'sim-lms',
      example: {
        title: 'Mean-mode check for eigenvalues {2, 0.5, 0.1}',
        q: 'R eigenvalues 2, 0.5, 0.1. Find mean bound and mode factors at mu=0.2. Time constants?',
        steps: [
          'Bound: <code>&mu; &lt; 2/2 = 1.0</code>. mu=0.2 passes.',
          'Factors: <code>1&minus;0.4=0.6</code>, <code>1&minus;0.1=0.9</code>, <code>1&minus;0.02=0.98</code>.',
          'Time constants &tau;&asymp;1/(&mu;&lambda;): <code>2.5, 10, 50 samples</code> &mdash; slowest mode dominates settling.'
        ],
        ans: 'mu<1.0; factors 0.6/0.9/0.98; slowest tau~50 samples'
      },
      revision: [
        'Mean proof: delta dynamics -> E -> independence factors -> (I-muR) -> modes (1-mu lambda_i)^n.',
        'Bound 0<mu<2/lambda_max (mean only); orthogononality E[e0x]=0 kills driving term.',
        'Small mu justifies independence (weights = slow integrator).'
      ],
      video: { id: 'i_B7Eh9ntX4', t: '0:30', label: 'LMS convergence in mean: step-size bound derivation' },
      pyqs: [
        { q: 'Derive mean-convergence condition for LMS. State independence assumption used.', year: '2022-24', marks: 8, ans: '<p>With &delta;[n]=w[n]&minus;w<sub>opt</sub>, e=e<sub>0</sub>&minus;x<sup>T</sup>&delta;, LMS gives &delta;[n+1]=(I&minus;&mu;xx<sup>T</sup>)&delta;[n]+\u03bc e<sub>0</sub>x. Expectation: E[e<sub>0</sub>x]=0 by orthogonality. <strong>Independence assumption:</strong> &delta;[n] independent of current x[n],d[n], so E[(I&minus;\u03bcxx<sup>T</sup>)&delta;]=(I&minus;\u03bcR)E[&delta;]. Modal factors (1&minus;\u03bc&lambda;<sub>i</sub>)<sup>n</sup> decay iff |1&minus;\u03bc&lambda;<sub>i</sub>|&lt;1 &forall;i &rArr; <strong>0&lt;\u03bc&lt;2/&lambda;<sub>max</sub></strong>. Justify by small-&mu; slow-weight (low-pass) decoupling.</p>' },
        { q: 'Necessary conditions for LMS convergence. Why is mean-square condition stricter?', year: 'Question Bank', marks: 5, ans: '<p>Mean: 0&lt;&mu;&lt;2/&lambda;<sub>max</sub> (or conservative 2/Tr(R)), finite input power, well-defined R. Mean-square concerns E[||w&minus;w<sub>opt</sub>||<sup>2</sup>] boundedness and fourth-order input statistics; gradient-noise variance can diverge even when mean decays, so bound depends on distribution/length, typically \u03bc &lt; 2/Tr(R) or smaller.</p>' }
      ]
    },
    {
      id: 'm3-2', title: 'Mean-Square Convergence, Excess MSE & Misadjustment', minutes: 14,
      oneLiner: 'Total MSE splits as J=J<sub>min</sub>+Tr(RK[n]) (excess MSE); steady-state misadjustment M=J<sub>ex</sub>/J<sub>min</sub> \u2248 \u03bcTr(R)/2 for small \u03bc \u2014 the fundamental speed-vs-accuracy trade-off.',
      sections: [
        {
          h: 'Explanation: Why Weights Keep "Dancing" at Steady State',
          html: `<p>Mean convergence centres weights on w<sub>opt</sub>, but each noisy LMS step kicks them off вновь. Steady-state total MSE = Wiener floor J<sub>min</sub> plus <strong>excess MSE J<sub>ex</sub></strong> from gradient noise. <strong>Misadjustment M=J<sub>ex</sub>/J<sub>min</sub></strong> is the fractional penalty (M=0.1 \u2192 10% above optimum). Small &mu; \u2192 small M but slow; large &mu; \u2192 fast but noisy/unstable.</p>`
        },
        {
          h: 'Derivations: J = J_min + Tr(RK) and M \u2248 \u03bcTr(R)/2',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation steps (mean-square analysis, Gaussian modal route condensed)</div><ol class="deriv-steps">
            <li><span><strong>1. Weight-error correlation matrix:</strong> K[n]\u225cE[&delta;[n]&delta;[n]<sup>T</sup>], &delta;=w&minus;w<sub>opt</sub>.</span><code class="eq-line">J[n] = E[e<sup>2</sup>] = J<sub>min</sub> &minus; 2E[e<sub>0</sub>&delta;<sup>T</sup>x] + E[(&delta;<sup>T</sup>x)<sup>2</sup>]</code></li>
            <li><span><strong>2. Middle term vanishes</strong> (independence + orthogonality E[e<sub>0</sub>x]=0). Last term via trace cyclic property a<sup>T</sup>Ba=Tr(Baa<sup>T</sup>):</span><code class="eq-line">E[&delta;<sup>T</sup>xx<sup>T</sup>&delta;] = Tr(R E[&delta;&delta;<sup>T</sup>]) = Tr(RK[n])</code><code class="eq-line">J[n] = J<sub>min</sub> + J<sub>ex</sub>[n], &nbsp; J<sub>ex</sub>[n] = Tr(RK[n]) = &Sigma; &lambda;<sub>i</sub>k<sub>i</sub>&prime;[n]</code></li>
            <li><span><strong>3. Modal variance recursion:</strong> transforming K by Q (K&prime;=Q<sup>T</sup>KQ) and using Gaussian fourth moments (Isserlis) gives diagonal variances k<sub>i</sub>&prime; driven by gradient noise term &mu;<sup>2</sup>J<sub>min</sub>&lambda;<sub>i</sub>. Steady state (small &mu;):</span><code class="eq-line">k<sub>i</sub>&prime;[\u221e] &asymp; (&mu;/2) J<sub>min</sub> &nbsp;&rArr;&nbsp; J<sub>ex</sub>[\u221e] = &Sigma;&lambda;<sub>i</sub>k<sub>i</sub>&prime; \u2248 (&mu;/2) J<sub>min</sub> &Sigma;&lambda;<sub>i</sub></code></li>
            <li><span><strong>4. Misadjustment + EMSE (small-&mu; formulas to memorise):</strong></span><code class="eq-line">M \u2248 (&mu;/2) Tr(R)</code><code class="eq-line">EMSE = J<sub>ex</sub> \u2248 (&mu;/2) Tr(R) &sigma;<sub>&eta;</sub><sup>2</sup>, &nbsp; J[\u221e] \u2248 J<sub>min</sub>(1+M)</code><code class="eq-line">Exact (Gaussian): M = [&Sigma; &mu;&lambda;<sub>i</sub>/(2(1&minus;&mu;&lambda;<sub>i</sub>))] / [1 &minus; &Sigma; &mu;&lambda;<sub>i</sub>/(2(1&minus;&mu;&lambda;<sub>i</sub>))]</code></li>
            <li><span><strong>5. Mean-square stability:</strong> variance recursion stable iff spectral radius &lt;1 \u2192 stricter than mean:</span><code class="eq-line">0 &lt; &mu; &lt; 2/Tr(R) &nbsp;and&nbsp; &Sigma; &mu;&lambda;<sub>i</sub>/(2&minus;&mu;&lambda;<sub>i</sub>) &lt; 1</code></li>
          </ol></div>`
        }
      ],
      formula: { label: 'EMSE & misadjustment (small mu)', expr: 'J = J<sub>min</sub> + Tr(RK)   ·   M \u2248 &mu;Tr(R)/2   ·   EMSE \u2248 (&mu;/2)Tr(R)&sigma;<sub>&eta;</sub><sup>2</sup>   ·   J[\u221e] \u2248 J<sub>min</sub>(1+M)', note: 'Rule of thumb: 10% misadjustment (M=0.1) \u2192 <strong>&mu; \u2248 0.2/Tr(R)</strong>. White input Tr(R)=M<sub>taps</sub>&sigma;<sub>x</sub><sup>2</sup>.' },
      example: {
        title: 'Choose mu for 10% misadjustment',
        q: '8-tap filter, white input sigma_x^2=0.5, Jmin=0.1. Find Tr(R), mu for M=0.1, EMSE, and mean bound check if lambda_max=0.5 (white => all lambda=0.5).',
        steps: [
          '<code>Tr(R)=8&times;0.5=4.0</code>.',
          'M=&mu;&times;4/2=0.1 \u2192 <code>&mu;=0.05</code>.',
          '<code>EMSE=M&times;J<sub>min</sub>=0.01</code>; <code>J[\u221e]\u22480.11</code>.',
          'Mean bound <code>&mu;&lt;2/0.5=4</code> satisfied easily; ms bound <code>&mu;&lt;2/4=0.5</code> also satisfied.'
        ],
        ans: 'Tr=4, mu=0.05 for M=10%, EMSE=0.01, Jinf=0.11'
      },
      revision: [
        'J=Jmin+Tr(RK); Jex=sum lambda_i k_i prime.',
        'Small-mu: M~mu Tr(R)/2, EMSE~(mu/2)Tr(R)sigma^2, Jinf=Jmin(1+M).',
        'Ms bound stricter: mu<2/Tr(R) (+ sum condition). Small mu = accurate/slow.'
      ],
      video: { id: 'F-VmAaNvLvk', t: '0:30', label: 'LMS excess MSE and misadjustment analysis' },
      pyqs: [
        { q: 'Derive mean-square convergence of LMS and steady-state excess MSE/misadjustment (small step-size).', year: '2022-24', marks: 15, ans: '<p>Define &delta;=w&minus;w<sub>opt</sub>, K=E[&delta;&delta;<sup>T</sup>]. Expand J=E[e<sup>2</sup>]: cross term vanishes (orthogonality+independence), remaining E[&delta;<sup>T</sup>xx<sup>T</sup>&delta;]=Tr(RK). Hence <strong>J=J<sub>min</sub>+J<sub>ex</sub>, J<sub>ex</sub>=Tr(RK)=&Sigma;&lambda;<sub>i</sub>k<sub>i</sub>&prime;</strong>. Modal variance recursion (Gaussian 4th moments) has steady state giving exact M=[&Sigma;\u03bc&lambda;<sub>i</sub>/(2(1&minus;\u03bc&lambda;<sub>i</sub>))]/[1&minus;&Sigma;\u03bc&lambda;<sub>i</sub>/(2(1&minus;\u03bc&lambda;<sub>i</sub>))]. For \u03bc&lambda;<sub>i</sub>&lt;&lt;1: <strong>M\u2248\u03bcTr(R)/2, EMSE\u2248(\u03bc/2)Tr(R)&sigma;<sub>&eta;</sub><sup>2</sup>, J[\u221e]\u2248J<sub>min</sub>(1+M)</strong>. Stability stricter: \u03bc&lt;2/Tr(R).</p>' },
        { q: 'Explain stability and rate of convergence trade-off for LMS step-size.', year: 'Question Bank', marks: 5, ans: '<p>Stability = bounded coefficients/output; rate = speed E[w]\u2192w<sub>opt</sub>. Small &mu;: stable, smooth, low EMSE/misadjustment but slow modes &tau;&asymp;1/(\u03bc&lambda;<sub>i</sub>) crawl. Large &mu;: fast initial convergence/tracking but oscillation, high gradient noise, possible mean-square divergence beyond 2/Tr(R). Eigenvalue spread worsens slow mode.</p>' },
        { q: 'For white input, state EMSE for M-tap LMS (small mu).', year: 'Question Bank', marks: 3, ans: '<p>R=&sigma;<sub>x</sub><sup>2</sup>I, Tr(R)=M&sigma;<sub>x</sub><sup>2</sup>: <strong>EMSE\u2248(\u03bc/2)M&sigma;<sub>x</sub><sup>2</sup>&sigma;<sub>v</sub><sup>2</sup></strong>, misadjustment M\u2248(\u03bc/2)M&sigma;<sub>x</sub><sup>2</sup>.</p>' }
      ]
    },
    {
      id: 'm3-3', title: 'Small-Step LMS Low-Pass Filtering Behaviour (Repeated Long Answer)', minutes: 13,
      oneLiner: 'For white input the scalar LMS weight error obeys \u03bc\u2192 pole (1\u2212\u03bc\u03c3<sub>x</sub><sup>2</sup>); small \u03bc puts the pole near 1, so weights act as a low-pass smoother/averager of gradient noise with cutoff \u2248 \u03bc\u03c3<sub>x</sub><sup>2</sup>/2&pi;.',
      sections: [
        {
          h: 'Explanation: LMS Weights Are a Smoothed (Low-Pass) Estimate',
          html: `<p>Think of LMS update as <strong>exponential averaging</strong>: w[n+1]=(1&minus;small)w[n]+small&times;noisy-correction. Rapid gradient fluctuations are averaged out; only persistent error direction moves weights. That is low-pass filtering <em>of the coefficient trajectory</em> (not of the signal itself). Larger &mu; widens adaptation bandwidth (tracks faster, noisier weights) \u2014 same pole picture.</p>`
        },
        {
          h: 'Derivation: Scalar White-Noise Case & Pole/ Cutoff',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation steps (2022/2024 repeated 7+8 mark proof)</div><ol class="deriv-steps">
            <li><span><strong>1. Scalar system-identification setup:</strong> 1-tap LMS, white input x[n] variance &sigma;<sub>x</sub><sup>2</sup>, desired d[n]=w<sub>0</sub>x[n]+v[n] (v measurement noise, variance &sigma;<sub>v</sub><sup>2</sup>).</span><code class="eq-line">w[n+1] = w[n] + &mu;x[n](d[n] &minus; w[n]x[n])</code></li>
            <li><span><strong>2. Weight error</strong> &delta;[n]\u225cw[n]&minus;w<sub>0</sub> (sign per convention):</span><code class="eq-line">&delta;[n+1] = (1 &minus; &mu;x<sup>2</sup>[n])&delta;[n] + &mu;x[n]v[n]</code></li>
            <li><span><strong>3. Mean dynamics</strong> (E[x<sup>2</sup>]=&sigma;<sub>x</sub><sup>2</sup>, independence):</span><code class="eq-line">E[&delta;[n+1]] = (1 &minus; &mu;&sigma;<sub>x</sub><sup>2</sup>) E[&delta;[n]]</code></li>
            <li><span><strong>4. Read as first-order low-pass:</strong> pole p = 1&minus;&mu;&sigma;<sub>x</sub><sup>2</sup>. Transfer (mean) H(z)=1/[z&minus;(1&minus;&mu;&sigma;<sub>x</sub><sup>2</sup>)]-type smoothing (up to scale).</span><code class="eq-line">Small &mu; &rArr; pole \u2192 1 &rArr; long memory, narrow adaptation bandwidth \u2248 &mu;&sigma;<sub>x</sub><sup>2</sup> rad/sample</code></li>
            <li><span><strong>5. Mean-square (Gaussian scalar):</strong> E[&delta;<sup>2</sup>] recursion involves E[x<sup>4</sup>]=3&sigma;<sub>x</sub><sup>4</sup>:</span><code class="eq-line">0 &lt; &mu; &lt; 2/(3&sigma;<sub>x</sub><sup>2</sup>) &nbsp;(1-tap Gaussian), EMSE \u2248 (&mu;/2)&sigma;<sub>x</sub><sup>2</sup>&sigma;<sub>v</sub><sup>2</sup></code></li>
            <li><span><strong>6. M-tap white extension:</strong> Tr(R)=M&sigma;<sub>x</sub><sup>2</sup>:</span><code class="eq-line">M<sub>mis</sub> \u2248 (&mu;/2)M&sigma;<sub>x</sub><sup>2</sup>, &nbsp; conservative ms bound \u03bc &lt; 2/((M+2)&sigma;<sub>x</sub><sup>2</sup>) (Gaussian sufficient)</code></li>
          </ol></div>`
        }
      ],
      formula: { label: 'Scalar LMS smoothing pole', expr: 'E[&delta;[n+1]] = (1 &minus; &mu;&sigma;<sub>x</sub><sup>2</sup>) E[&delta;[n]]   ·   pole p = 1&minus;&mu;&sigma;<sub>x</sub><sup>2</sup>   ·   EMSE \u2248 (&mu;/2)&sigma;<sub>x</sub><sup>2</sup>&sigma;<sub>v</sub><sup>2</sup>', note: 'Cutoff intuition: adaptation bandwidth \u2248 <strong>&mu;&sigma;<sub>x</sub><sup>2</sup></strong> rad/sample. Halve &mu; \u2192 half bandwidth, double settling time, half EMSE.' },
      example: {
        title: 'Pole, bandwidth and EMSE for mu=0.01, sigma_x^2=1, sigma_v^2=0.04 (1-tap)',
        q: 'Compute pole, approx time constant, EMSE and ms stability check.',
        steps: [
          'Pole: <code>p=1&minus;0.01&times;1=0.99</code> (close to 1 \u2192 strong smoothing).',
          'Time constant: <code>&tau;\u22481/(&mu;&sigma;<sub>x</sub><sup>2</sup>)=100 samples</code>.',
          'EMSE: <code>(0.01/2)&times;1&times;0.04=0.0002</code>; total MSE \u2248 0.0402.',
          'Scalar Gaussian ms bound: <code>&mu;&lt;2/(3&times;1)=0.667</code> \u2014 satisfied.'
        ],
        ans: 'pole 0.99, tau~100 samples, EMSE=0.0002'
      },
      revision: [
        'Scalar mean error pole (1-mu sigma_x^2): small mu => pole near 1 => low-pass weight smoothing.',
        'Adaptation BW ~ mu sigma_x^2; larger mu = wider BW, faster tracking, larger EMSE.',
        '1-tap Gaussian ms bound mu<2/(3 sigma_x^2); EMSE~(mu/2)sigma_x^2 sigma_v^2.'
      ],
      video: { id: 'mBXmOMr1EEI', t: '0:30', label: 'LMS filtering capability: small step-size low-pass behaviour' },
      pyqs: [
        { q: 'Demonstrate that LMS acts as a low-pass filter for white-noise input when mu is small. Find mean-square condition and excess MSE.', year: '2022-24', marks: 7, ans: '<p>1-tap identification d=w<sub>0</sub>x+v, white x var &sigma;<sub>x</sub><sup>2</sup>: &delta;[n+1]=(1&minus;\u03bcx<sup>2</sup>[n])&delta;[n]+\u03bcx[n]v[n]. Mean: E[&delta;[n+1]]=(1&minus;\u03bc&sigma;<sub>x</sub><sup>2</sup>)E[&delta;[n]] &mdash; first-order smoothing with pole 1&minus;\u03bc&sigma;<sub>x</sub><sup>2</sup>. Small \u03bc \u2192 pole\u21921, rapid gradient fluctuations suppressed (low adaptation bandwidth \u2248\u03bc&sigma;<sub>x</sub><sup>2</sup>). Gaussian scalar ms stability 0&lt;\u03bc&lt;2/(3&sigma;<sub>x</sub><sup>2</sup>); EMSE\u2248(\u03bc/2)&sigma;<sub>x</sub><sup>2</sup>&sigma;<sub>v</sub><sup>2</sup> (M-tap: (\u03bc/2)Tr(R)&sigma;<sub>v</sub><sup>2</sup>).</p>' },
        { q: 'How do we account for filtering capability of LMS algorithm?', year: 'Question Bank', marks: 5, ans: '<p>Weights update gradually: w[n+1]=w[n]+small correction. Small &mu; averages many samples before weights move appreciably (long integrator/low-pass on coefficient trajectory), rejecting rapid gradient noise. Larger &mu; increases adaptation bandwidth/tracking but also coefficient fluctuation and steady-state error. Quantified by pole (1&minus;\u03bc&sigma;<sub>x</sub><sup>2</sup>) scalar / modes (1&minus;\u03bc&lambda;<sub>i</sub>) vector.</p>' }
      ]
    },
    {
      id: 'm3-4', title: 'NLMS, Sign LMS Family, Complex & Block LMS', minutes: 13,
      oneLiner: 'NLMS normalises by \u03b5+\u2016x[n]\u2016\u00b2 (derived from minimum perturbation, stable for 0&lt;\u03bc\u0303&lt;2 regardless of power); sign variants trade accuracy for zero multipliers; block/FFT/subband variants trade delay for speed.',
      sections: [
        {
          h: 'Explanation: Fixing LMS Power Sensitivity & Hardware Cost',
          html: `<p><strong>NLMS idea:</strong> LMS step &mu;e x grows with input power \u2014 loud burst \u2192 violent jump/divergence; silence \u2192 freeze. NLMS divides by instantaneous regressor energy \u2016x[n]\u2016<sup>2</sup> so effective step self-adjusts. <strong>Sign LMS:</strong> replace e or x by sgn(\u00b7) (\u00b11/0) \u2192 multiplications become conditional add/subtract (zero multipliers if &mu;=2<sup>&minus;k</sup> bit-shift). <strong>Block LMS:</strong> freeze w over block of L samples, update from averaged block gradient (vector/FFT friendly, adds L-sample delay). <strong>Complex LMS:</strong> conjugate error for complex baseband.</p>`
        },
        {
          h: 'Derivations: NLMS from Minimum Perturbation (Lagrange) + Stability',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation steps: minimum-perturbation \u2192 NLMS</div><ol class="deriv-steps">
            <li><span><strong>1. Two requirements for w[n+1]:</strong> (a) zero a-posteriori error on current sample, (b) minimum change from w[n]:</span><code class="eq-line">d[n] &minus; w<sup>T</sup>[n+1]x[n] = 0, &nbsp; min &frac12;||w[n+1]&minus;w[n]||<sup>2</sup></code></li>
            <li><span><strong>2. Lagrangian</strong> with multiplier &lambda;:</span><code class="eq-line">L = &frac12;||w[n+1]&minus;w[n]||<sup>2</sup> + &lambda;(d[n] &minus; w<sup>T</sup>[n+1]x[n])</code></li>
            <li><span><strong>3. Differentiate wrt w[n+1], set zero:</strong></span><code class="eq-line">(w[n+1]&minus;w[n]) &minus; &lambda;x[n] = 0 &nbsp;&rArr;&nbsp; w[n+1] = w[n] + &lambda;x[n]</code></li>
            <li><span><strong>4. Impose zero-error constraint:</strong></span><code class="eq-line">d &minus; w<sup>T</sup>[n]x &minus; &lambda;x<sup>T</sup>x = e[n] &minus; &lambda;||x[n]||<sup>2</sup> = 0 &nbsp;&rArr;&nbsp; &lambda; = e[n]/||x[n]||<sup>2</sup></code></li>
            <li><span><strong>5. Relax exact fit + regularise</strong> (&mu;&tilde; relaxation, &epsilon;&gt;0 avoids divide-by-zero):</span><code class="eq-line">w[n+1] = w[n] + [&mu;&tilde;/(&epsilon;+||x[n]||<sup>2</sup>)] e[n] x[n]</code></li>
            <li><span><strong>6. A-posteriori error:</strong> e<sub>post</sub>=(1&minus;&mu;&tilde;)e (noise-free, &epsilon;&asymp;0) &rArr; contraction iff:</span><code class="eq-line">0 &lt; &mu;&tilde; &lt; 2 &nbsp; (independent of signal power / filter length!)</code></li>
            <li><span><strong>7. Efficient energy:</strong> sliding window ||x[n+1]||<sup>2</sup>=||x[n]||<sup>2</sup>+x<sup>2</sup>[n+1]&minus;x<sup>2</sup>[n&minus;M+1] (periodic recompute/leaky fix in fixed point).</span></li>
          </ol></div>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Variant</th><th>Update (key change)</th><th>Benefit</th><th>Penalty</th></tr></thead><tbody>
          <tr><td><strong>NLMS</strong></td><td>divide by &epsilon;+||x||<sup>2</sup></td><td>power-robust, 0&lt;&mu;&lt;2</td><td>division + energy cost; still slow if correlated</td></tr>
          <tr><td><strong>Sign-error LMS</strong></td><td>&mu; x sgn(e)</td><td>cheap feedback, ADPCM use</td><td>slower, larger misadjustment</td></tr>
          <tr><td><strong>Sign-sign LMS</strong></td><td>&mu; sgn(x)sgn(e)</td><td>zero multipliers (&mu;=2<sup>&minus;k</sup> shift)</td><td>constant-size steps, jitter</td></tr>
          <tr><td><strong>Block LMS</strong></td><td>w+=(&mu;/L)&Sigma;<sub>block</sub> e x</td><td>vector/FFT hardware, long filters</td><td>L-sample delay, update rate</td></tr>
          <tr><td><strong>Complex LMS</strong></td><td>w+=\u03bc e* x</td><td>QAM/radar baseband</td><td>convention errors if conj. missed</td></tr>
          </tbody></table></div>`
        }
      ],
      diagram: { id: 'nlms-sign', caption: 'NLMS, sign-LMS, block and complex LMS at a glance', note: 'Draw update equation under each variant name; add complexity (multipliers/sample) column in exam table.' },
      formula: { label: 'NLMS & sign updates', expr: 'NLMS: w[n+1]=w[n]+[&mu;&tilde;/(&epsilon;+||x[n]||<sup>2</sup>)]e[n]x[n]   ·   Sign-error: w+&mu;x[n]sgn(e[n])   ·   0&lt;&mu;&tilde;&lt;2', note: 'Practical NLMS &mu;&tilde; often 0.1&ndash;1.0 for smoother steady state; &mu;&tilde;=1 extinguishes a-posteriori error in one step (noise-free).' },
      example: {
        title: 'NLMS effective step under power surge',
        q: 'mu_tilde=0.5, eps negligible. Input energy ||x||^2 jumps 1 \u2192 100 (20 dB surge). Compare NLMS effective mu vs LMS with mu=0.5/Tr-style fixed scaling conceptual: compute NLMS coefficient.',
        steps: [
          'NLMS factor: <code>\u03bc<sub>eff</sub>=0.5/||x||<sup>2</sup></code>.',
          'At energy 1: <code>\u03bc<sub>eff</sub>=0.5</code>; at energy 100: <code>\u03bc<sub>eff</sub>=0.005</code> (update shrinks automatically).',
          'LMS fixed \u03bc would multiply surge energy directly into &Delta;w \u2014 divergence risk. NLMS a-posteriori factor (1&minus;0.5)=0.5 contraction both cases.'
        ],
        ans: 'mu_eff drops 0.5 -> 0.005 with energy; contraction 0.5 each step'
      },
      revision: [
        'NLMS derivation: min perturbation + zero a-posteriori error (Lagrange) => mu/(eps+||x||^2), 0<mu<2.',
        'Sign variants: sgn(e) or sgn(x)sgn(e); cheap hardware, slower + more jitter.',
        'Block LMS: block-averaged gradient, L delay; complex LMS uses e*.'
      ],
      video: { id: 'kXJ_WQlweiI', t: '2:00', label: 'Normalized LMS, sign LMS and complex LMS updates' },
      pyqs: [
        { q: 'Derive NLMS from principle of minimal perturbation. State stability range.', year: 'Question Bank', marks: 8, ans: '<p>Require w[n+1] minimise &frac12;||w[n+1]&minus;w[n]||<sup>2</sup> s.t. d[n]&minus;w<sup>T</sup>[n+1]x[n]=0. Lagrangian derivative gives w[n+1]=w[n]+\u03bbx[n]; constraint gives \u03bb=e[n]/||x[n]||<sup>2</sup>. Relax/regularise: <strong>w[n+1]=w[n]+[\u03bc&tilde;/(\u03b5+||x[n]||<sup>2</sup>)]e[n]x[n]</strong>. A-posteriori error (1&minus;\u03bc&tilde;)e contracts iff <strong>0&lt;\u03bc&tilde;&lt;2</strong>, independent of input power.</p>' },
        { q: 'Compare LMS vs NLMS. What if NLMS step-size too high?', year: 'Question Bank', marks: 5, ans: '<p>LMS: fixed &mu;, w+=\u03bc ex, bound depends on \u03bb<sub>max</sub>/Tr(R) (power-sensitive). NLMS: normalised by &eps;+||x||<sup>2</sup>, robust to amplitude swings, common range 0&lt;&mu;&lt;2. Too-high \u03bc&tilde; (&ge;2): oscillation/divergence, large residual; division by near-zero energy needs \u03b5 regularisation.</p>' },
        { q: 'Explain Sign LMS principle/operation and its trade-off.', year: 'Question Bank', marks: 5, ans: '<p>Replace e by sgn(e): w+=\u03bcx[n]sgn(e[n]) (sign-error), or both signs (sign-sign \u03bc sgn(x)sgn(e), zero multipliers with &mu;=2<sup>&minus;k</sup> shift/XNOR). Benefit: low hardware cost/complexity. Penalty: discards error magnitude \u2192 constant-size steps, slower convergence, larger steady-state misadjustment/jitter.</p>' },
        { q: 'Difference between LMS and Block LMS; effect of block size B/L.', year: 'Question Bank', marks: 5, ans: '<p>LMS updates every sample; Block LMS holds w over block L, updates w[k+1]=w[k]+(\u03bc<sub>B</sub>/L)&Sigma;<sub>r=0..L-1</sub>e[kL+r]x[kL+r]. Larger block: better vector/FFT efficiency, less frequent updates, more delay (L samples); mean recursion (I&minus;\u03bc<sub>B</sub>R) per block, bound \u03bc<sub>B</sub>&lt;2/\u03bb<sub>max</sub>.</p>' }
      ]
    }
  ]
});
