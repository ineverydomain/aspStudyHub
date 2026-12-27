window.ASP = window.ASP || { modules: [], addModule(m) { this.modules.push(m); } };
window.ASP.addModule({
  id: 'm4', num: '04', title: 'Vector Spaces, Projection & QR', short: 'Vector Spaces',
  color: '#0f766e', grad: 'linear-gradient(135deg,#042f2e,#0f766e)', soft: '#dff4f1',
  blurb: 'Vector-space axioms to span/basis/dimension, rank\u2013nullity, inner product & Cauchy\u2013Schwarz proof, Gram\u2013Schmidt and QR numericals.',
  description: 'Geometric foundation module: estimation = orthogonal projection. Includes basis/dimension numericals, rank-nullity, projection theorem, Gram-Schmidt steps and A=QR worked method.',
  topics: [
    {
      id: 'm4-1', title: 'Vector Spaces, Span, Independence, Basis & Dimension', minutes: 13,
      oneLiner: 'A vector space is a set closed under addition/scaling; span is all linear combinations, independent sets have no redundancy, a basis is a minimal spanning independent set, and dimension (its size) is invariant for a given space.',
      sections: [
        {
          h: 'Explanation: From Axioms to Signal Spaces',
          html: `<p><strong>Vector space V over field F (R or C):</strong> set with addition (u+v\u2208V) and scalar multiplication (cv\u2208V) satisfying 8 axioms (commutativity/associativity of +, zero/inverse, 1\u00b7v=v, associativity/distributivity of scaling). Derived facts (0\u00b7v=0, cv=0\u21d2c=0 or v=0) follow from axioms &mdash; exam may ask one short proof.</p>
          <ul>
          <li><strong>Subspace:</strong> nonempty subset closed under + and scaling (only need check 0\u2208W + closure).</li>
          <li><strong>Span:</strong> all linear combinations &Sigma;c<sub>i</sub>v<sub>i</sub> \u2014 smallest subspace containing the vectors.</li>
          <li><strong>Linear independence:</strong> &Sigma;c<sub>i</sub>v<sub>i</sub>=0 \u21d2 all c<sub>i</sub>=0 (no redundant tap can be synthesised from others; dependent regressors \u2192 singular R).</li>
          <li><strong>Basis/dimension:</strong> independent spanning set; its size n=dim(V) is unique/invariant.</li>
          <li><strong>Signal examples:</strong> R<sup>N</sup>/C<sup>N</sup> sequences (canonical impulse basis vs DFT basis \u2014 coordinates change, space same), zero-mean random variables with inner product E[xy*].</li></ul>`
        },
        {
          h: 'Derivations: Uniqueness of Coordinates & Dimension Invariance',
          html: `<div class="deriv-box"><div class="deriv-title">Proof steps (short-answer derivations)</div><ol class="deriv-steps">
            <li><span><strong>1. Unique representation:</strong> if y=&Sigma;c<sub>i</sub>v<sub>i</sub>=&Sigma;d<sub>i</sub>v<sub>i</sub> for independent {v<sub>i</sub>}, subtract:</span><code class="eq-line">&Sigma;(c<sub>i</sub>&minus;d<sub>i</sub>)v<sub>i</sub> = 0 &nbsp;&rArr;&nbsp; c<sub>i</sub>&minus;d<sub>i</sub>=0 &nbsp;&forall;i</code></li>
            <li><span><strong>2. Dimension invariance (contradiction):</strong> suppose basis B<sub>1</sub> has n vectors, B<sub>2</sub> has m&gt;n. Express each B<sub>2</sub> vector in B<sub>1</sub>: &beta;<sub>j</sub>=&Sigma;a<sub>ij</sub>&alpha;<sub>i</sub>. A combination &Sigma;c<sub>j</sub>&beta;<sub>j</sub>=0 becomes n equations &Sigma;<sub>j</sub>a<sub>ij</sub>c<sub>j</sub>=0 in m unknowns.</span><code class="eq-line">m &gt; n &nbsp;&rArr;&nbsp; underdetermined &rArr; nonzero c exists &mdash; contradicts B<sub>2</sub> independence</code><code class="eq-line">&rArr; m &le; n; symmetrically n &le; m &nbsp;&rArr;&nbsp; m = n = dim(V)</code></li>
            <li><span><strong>3. Rank&ndash;nullity (operator T:V&rarr;V&prime;):</strong> extend null-space basis (size r) to full basis of V (size n=rank+nullity), images of extra vectors form basis of range:</span><code class="eq-line">rank(T) + nullity(T) = dim(V)</code></li>
          </ol></div>`
        }
      ],
      formula: { label: 'Span, independence, dimension, rank-nullity', expr: 'span{v<sub>i</sub>} = {&Sigma;c<sub>i</sub>v<sub>i</sub>}   ·   &Sigma;c<sub>i</sub>v<sub>i</sub>=0 \u21d2 c<sub>i</sub>=0 (indep.)   ·   rank + nullity = dim(V)', note: 'Numerical checklist: row-reduce, count pivots = rank, free vars = nullity, pivot cols = basis. Matrix invertible \u21d4 nullity 0 \u21d4 rank=n.' },
      example: {
        title: 'Basis/dimension of a 2\u00d73 span question (pattern)',
        q: 'Find dimension of span{(1,0,1),(0,1,1),(1,1,2)} in R^3 and decide independence.',
        steps: [
          'Matrix rows as vectors; row-reduce: third row = first+second \u2192 dependent.',
          'Independent subset {(1,0,1),(0,1,1)} spans same set; no single vector spans both (not collinear).',
          '<code>dim span = 2</code>; full set linearly dependent (one redundant vector).'
        ],
        ans: 'dim=2, dependent (v3=v1+v2)'
      },
      revision: [
        'Subspace = closed under +/scaling. Span = all combos. Independent = only trivial combo = 0.',
        'Basis size = dimension invariant (proof by underdetermined system contradiction).',
        'rank+nullity=dim(V); pivot count = rank.'
      ],
      video: { id: 'ZssQxwiWp2U', t: '0:30', label: 'Vector spaces, basis, linear independence and dimension' },
      pyqs: [
        { q: 'Define vector space, subspace, span and linear independence. Give signal-processing examples.', year: 'Question Bank', marks: 5, ans: '<p><strong>Vector space:</strong> set closed under addition/scalar multiplication satisfying 8 axioms over R/C. <strong>Subspace:</strong> subset itself a vector space (0 in W + closure). <strong>Span:</strong> all linear combinations &Sigma;c<sub>i</sub>v<sub>i</sub>. <strong>Independent:</strong> &Sigma;c<sub>i</sub>v<sub>i</sub>=0 only for all c<sub>i</sub>=0. Examples: C<sup>N</sup> sequence space (impulse basis vs DFT basis), regressor subspace span{x[n],&hellip;,x[n&minus;p]} in Hilbert space of random variables.</p>' },
        { q: 'Prove dimension of a finite-dimensional vector space is invariant (all bases same size).', year: 'Question Bank', marks: 5, ans: '<p>Suppose bases sizes n<m. Express m basis vectors in n-basis; combination =0 gives n homogeneous equations in m unknowns, which has nonzero solution (underdetermined), contradicting independence of m-set. Hence m&le;n; symmetric n&le;m; so m=n=:dim(V).</p>' },
        { q: 'State/prove rank-nullity theorem for a linear operator/matrix.', year: 'Question Bank', marks: 5, ans: '<p>Extend null-space basis {&alpha;<sub>1</sub>..&alpha;<sub>r</sub>} to basis of V by adding n&minus;r vectors; their images under T form basis of range (spanning + independent by nullspace argument). Hence rank=n&minus;r, i.e. <strong>rank(T)+nullity(T)=dim(V)</strong>. Invertible square matrix \u21d4 nullity 0 \u21d4 rank=n.</p>' },
        { q: 'Find basis and dimension for two given vector sets (method).', year: 'Question Bank', marks: 5, ans: '<p>Form matrix of vectors, row-reduce to echelon form: pivot columns give independent basis subset, number of pivots = dimension/rank. Example pattern: {(1,0,1),(0,1,1),(1,1,2)} reduces to 2 pivots \u2192 dim span=2, third vector redundant (=sum of first two).</p>' }
      ]
    },
    {
      id: 'm4-2', title: 'Inner Product, Norm, Cauchy\u2013Schwarz & Orthogonality', minutes: 12,
      oneLiner: 'Inner product <u,v>=E[uv*] turns random variables into geometry: norm\u00b2=variance, orthogonal=uncorrelated, and Cauchy\u2013Schwarz |<u,v>|\u2264\u2016u\u2016\u2016v\u2016 bounds every correlation (including |K<sub>p</sub>|&lt;1 later).',
      sections: [
        {
          h: 'Explanation: Geometry Without Angles',
          html: `<p><strong>Inner product axioms</strong> (complex): conjugate symmetry, linearity in first slot, conjugate-linearity in second, positive-definiteness (&lt;u,u&gt;&ge;0, =0 iff u=0). <strong>Induced norm</strong> \u2016u\u2016=&radic;&lt;u,u&gt;, distance \u2016u&minus;v\u2016. For random variables: &lt;x,y&gt;=E[xy*] (correlation), \u2016x\u2016<sup>2</sup>=E[|x|<sup>2</sup>] (power/variance), orthogonal &hArr; uncorrelated.</p>
          <p><strong>Orthonormal set:</strong> &lt;q<sub>i</sub>,q<sub>j</sub>&gt;=&delta;<sub>ij</sub>. Theorem: nonzero mutually orthogonal vectors are linearly independent (one-line inner-product proof below).</p>`
        },
        {
          h: 'Derivation: Cauchy\u2013Schwarz via Projection Residual',
          html: `<div class="deriv-box"><div class="deriv-title">Proof steps (projection \u2192 residual norm \u2265 0)</div><ol class="deriv-steps">
            <li><span><strong>1. Decompose u</strong> into projection on v plus orthogonal residual (if v&ne;0):</span><code class="eq-line">&ucirc; = (&lt;u,v&gt;/||v||<sup>2</sup>)v, &nbsp; e = u &minus; &ucirc;</code></li>
            <li><span><strong>2. Residual is orthogonal:</strong></span><code class="eq-line">&lt;e,v&gt; = &lt;u,v&gt; &minus; &lt;u,v&gt;&lt;v,v&gt;/||v||<sup>2</sup> = 0</code></li>
            <li><span><strong>3. Norm squared non-negative</strong> (expand, cross terms vanish by orthogonality):</span><code class="eq-line">||e||<sup>2</sup> = ||u||<sup>2</sup> &minus; |&lt;u,v&gt;|<sup>2</sup>/||v||<sup>2</sup> &ge; 0</code></li>
            <li><span><strong>4. Rearrange &amp; square-root:</strong></span><code class="eq-line">|&lt;u,v&gt;|<sup>2</sup> &le; ||u||<sup>2</sup> ||v||<sup>2</sup> &nbsp;&rArr;&nbsp; |&lt;u,v&gt;| &le; ||u||\u00b7||v||</code></li>
            <li><span><strong>5. Equality iff dependent</strong> (e=0, u=cv). <strong>Orthogonal \u2192 independent:</strong> if &Sigma;c<sub>i</sub>&alpha;<sub>i</sub>=0, inner-product with &alpha;<sub>k</sub> kills all but k term: c<sub>k</sub>||&alpha;<sub>k</sub>||<sup>2</sup>=0 \u2192 c<sub>k</sub>=0.</span></li>
          </ol></div>`
        }
      ],
      formula: { label: 'Inner product geometry', expr: '&lang;u,v&rang; = E[uv*]   ·   ||u||<sup>2</sup> = &lang;u,u&rang;   ·   u\u22a5v \u21d4 &lt;u,v&gt;=0   ·   |&lt;u,v&gt;| &le; ||u||\u00b7||v||', note: 'Applications: |r<sub>x</sub>[k]|&le;r<sub>x</sub>[0] (Module 1), reflection-coefficient bound |K<sub>p</sub>|&lt;1 (Module 5), PSD bounds.' },
      example: {
        title: 'Cauchy\u2013Schwarz bound applied to autocorrelation',
        q: 'Zero-mean WSS x[n], power r_x[0]=4. Bound |r_x[3]| and state when bound is attained.',
        steps: [
          '<code>|E[x[n]x*[n&minus;3]]| &le; ||x[n]||\u00b7||x[n&minus;3]|| = \u221a4\u00b7\u221a4 = 4</code>.',
          'Attained iff x[n] and x[n&minus;3] linearly dependent (perfectly correlated, deterministic relation).'
        ],
        ans: '|r_x[3]| <= 4; equality iff linearly dependent'
      },
      revision: [
        'Inner product axioms + induced norm/distance; orthogonal = uncorrelated.',
        'Cauchy-Schwarz proof: project, residual orthogonal, ||e||^2>=0.',
        'Orthonormal sets are independent; equality in C-S iff collinear.'
      ],
      video: { id: 'NnyWEcSI9eg', t: '0:30', label: 'Inner product, orthogonality and Cauchy-Schwarz inequality' },
      pyqs: [
        { q: 'Define inner product space, induced norm and orthogonality. Prove orthogonal nonzero vectors are linearly independent.', year: 'Question Bank', marks: 5, ans: '<p>Inner product satisfies conjugate symmetry, linearity/conjugate-linearity, positive-definiteness; norm ||u||=&radic;&lt;u,u&gt;. Orthogonal: &lt;u,v&gt;=0. If &Sigma;c<sub>i</sub>&alpha;<sub>i</sub>=0 for mutually orthogonal nonzero &alpha;<sub>i</sub>, inner-product with &alpha;<sub>k</sub> gives c<sub>k</sub>||&alpha;<sub>k</sub>||<sup>2</sup>=0 \u2192 c<sub>k</sub>=0 all k: independent.</p>' },
        { q: 'Prove Cauchy-Schwarz inequality |<u,v>| \u2264 ||u|| ||v|| using orthogonal projection.', year: 'Question Bank', marks: 5, ans: '<p>Set &ucirc;=(<u,v>/||v||<sup>2</sup>)v, e=u&minus;&ucirc;. Then <e,v>=0 and ||e||<sup>2</sup>=||u||<sup>2</sup>&minus;|<u,v>|<sup>2</sup>/||v||<sup>2</sup>&ge;0. Rearranged: |<u,v>|<sup>2</sup>&le;||u||<sup>2</sup>||v||<sup>2</sup>. Equality iff e=0 (u,v dependent).</p>' }
      ]
    },
    {
      id: 'm4-3', title: 'Orthogonal Projection Theorem & Gram\u2013Schmidt Derivation', minutes: 13,
      oneLiner: 'Best approximation in a subspace is the orthogonal projection: error perpendicular to subspace, unique, Pythagoras-optimal \u2014 Gram\u2013Schmidt builds it by successively subtracting projections.',
      sections: [
        {
          h: 'Explanation: Estimation = Projection (Unifying Idea)',
          html: `<p><strong>Best approximation:</strong> given v&isin;V and subspace W, find &circ;w&isin;W minimising ||v&minus;w||<sup>2</sup>. <strong>Theorem answer:</strong> &circ;w=P<sub>W</sub>(v), characterised by (v&minus;&circ;w)\u22a5W. For adaptive filtering: v=d[n], W=span{x[n],&hellip;,x[n&minus;p]}, &circ;w=&circ;d[n]=w<sub>opt</sub><sup>T</sup>x[n] \u2014 Wiener-Hopf again, geometrically.</p>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Projection property</th><th>Statement</th></tr></thead><tbody>
          <tr><td><strong>Existence + formula</strong></td><td>&circ;w=&Sigma;(&lt;v,&alpha;<sub>k</sub>&gt;/||&alpha;<sub>k</sub>||<sup>2</sup>)&alpha;<sub>k</sub> (orthogonal basis); = &Sigma;&lt;v,q<sub>k</sub>&gt;q<sub>k</sub> if orthonormal</td></tr>
          <tr><td><strong>Uniqueness</strong></td><td>difference of two projections has zero norm (proof in derivation)</td></tr>
          <tr><td><strong>Pythagoras / optimality</strong></td><td>||v&minus;w<sub>0</sub>||<sup>2</sup>=||v&minus;&circ;w||<sup>2</sup>+||&circ;w&minus;w<sub>0</sub>||<sup>2</sup> &gt; ||v&minus;&circ;w||<sup>2</sup></td></tr>
          <tr><td><strong>Operators</strong></td><td>P<sub>W</sub> linear, idempotent P<sup>2</sup>=P, self-adjoint; error operator P<sup>\u22a5</sup>=I&minus;P<sub>W</sub></td></tr>
          </tbody></table></div>`
        },
        {
          h: 'Derivations: Projection Formula Verification & Gram\u2013Schmidt Steps',
          html: `<div class="deriv-box"><div class="deriv-title">Proof steps compact (existence by construction + Gram-Schmidt algorithm)</div><ol class="deriv-steps">
            <li><span><strong>1. Candidate from orthogonal basis</strong> {&alpha;<sub>k</sub>} of W:</span><code class="eq-line">&circ;w = &Sigma;<sub>k</sub> (&lt;v,&alpha;<sub>k</sub>&gt;/||&alpha;<sub>k</sub>||<sup>2</sup>) &alpha;<sub>k</sub></code></li>
            <li><span><strong>2. Verify orthogonality</strong> vs basis &alpha;<sub>j</sub> (only k=j survives):</span><code class="eq-line">&lt;v&minus;&circ;w, &alpha;<sub>j</sub>&gt; = &lt;v,&alpha;<sub>j</sub>&gt; &minus; &lt;v,&alpha;<sub>j</sub>&gt; = 0 &nbsp;&rArr;&nbsp; (v&minus;&circ;w)\u22a5W</code></li>
            <li><span><strong>3. Optimality (Pythagoras):</strong> v&minus;w<sub>0</sub>=(v&minus;&circ;w)+(&circ;w&minus;w<sub>0</sub>), terms orthogonal &rArr; norms add.</span></li>
            <li><span><strong>4. Gram&ndash;Schmidt algorithm</strong> (independent x<sub>1</sub>..x<sub>p</sub> \u2192 orthonormal q<sub>1</sub>..q<sub>p</sub>, same spans):</span><code class="eq-line">q<sub>1</sub> = x<sub>1</sub>/||x<sub>1</sub>||</code><code class="eq-line">&tilde;q<sub>2</sub> = x<sub>2</sub> &minus; &lt;x<sub>2</sub>,q<sub>1</sub>&gt;q<sub>1</sub>, &nbsp; q<sub>2</sub>=&tilde;q<sub>2</sub>/||&tilde;q<sub>2</sub>||</code><code class="eq-line">&tilde;q<sub>k</sub> = x<sub>k</sub> &minus; &Sigma;<sub>j&lt;k</sub> &lt;x<sub>k</sub>,q<sub>j</sub>&gt;q<sub>j</sub>, &nbsp; q<sub>k</sub>=&tilde;q<sub>k</sub>/||&tilde;q<sub>k</sub>||</code></li>
            <li><span><strong>5. Why it matters:</strong> backward lattice errors perform Gram&ndash;Schmidt automatically on delayed taps (Module 5); QR algorithm is Gram&ndash;Schmidt on matrix columns (next topic).</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'projection', caption: 'Vector d split into projection in W plus perpendicular error; Gram-Schmidt steps', note: 'Draw right angle between error e and subspace W line. Label P_W(d) and P_perp(d).' },
      formula: { label: 'Projection formula', expr: 'P<sub>W</sub>(v) = &Sigma; (&lt;v,&alpha;<sub>k</sub>&gt;/||&alpha;<sub>k</sub>||<sup>2</sup>)&alpha;<sub>k</sub>   ·   (v&minus;P<sub>W</sub>v) \u22a5 W   ·   &tilde;q<sub>k</sub>=x<sub>k</sub>&minus;&Sigma;&lt;x<sub>k</sub>,q<sub>j</sub>&gt;q<sub>j</sub>', note: 'Orthonormal basis simplifies denominators to 1. <strong>Modified Gram-Schmidt</strong> (subtract one by one, re-normalise) is numerically stabler than classical form.' },
      example: {
        title: 'Gram-Schmidt on two vectors in R\u00b2',
        q: 'Orthogonalise x1=[1,1]^T, x2=[1,0]^T. Give orthonormal q1,q2 and verify span preserved.',
        steps: [
          '<code>q<sub>1</sub> = [1,1]/\u221a2 = [0.707,0.707]</code>.',
          '<code>&tilde;q<sub>2</sub> = [1,0] &minus; &lt;x<sub>2</sub>,q<sub>1</sub>&gt;q<sub>1</sub> = [1,0]&minus;0.707[0.707,0.707] = [0.5,&minus;0.5]</code>.',
          '<code>||&tilde;q<sub>2</sub>||=0.707 &rArr; q<sub>2</sub>=[0.707,&minus;0.707]</code>. Check <code>q<sub>1</sub>\u00b7q<sub>2</sub>=0.5&minus;0.5=0</code> \u2713.'
        ],
        ans: 'q1=[.707,.707], q2=[.707,-.707]'
      },
      revision: [
        'Projection = unique best approx; error perp W; Pythagoras optimality; P_W linear/idempotent/self-adjoint.',
        'Gram-Schmidt: subtract projections on previous q_j, normalise residual; spans preserved, QR triangular connection.',
        'Wiener filter = projection of d onto regressor span (Wiener-Hopf geometric form).'
      ],
      video: { id: 'kY-KIjHJRpg', t: '0:30', label: 'Orthogonal projection and Gram-Schmidt orthogonalisation' },
      pyqs: [
        { q: 'State and prove (key steps) the Orthogonal Projection Theorem.', year: 'Question Bank', marks: 8, ans: '<p>For subspace W with orthogonal basis {&alpha;<sub>k</sub>}, candidate &circ;w=&Sigma;(<v,&alpha;<sub>k</sub>>/||&alpha;<sub>k</sub>||<sup>2</sup>)&alpha;<sub>k</sub> lies in W and <v&minus;&circ;w,&alpha;<sub>j</sub>>=0 \u2200j (only k=j term survives), so error \u22a5W. Any other w<sub>0</sub>: v&minus;w<sub>0</sub>=(v&minus;&circ;w)+(&circ;w&minus;w<sub>0</sub>) orthogonal split &rArr; Pythagoras ||v&minus;w<sub>0</sub>||<sup>2</sup>=||error||<sup>2</sup>+||&circ;w&minus;w<sub>0</sub>||<sup>2</sup> \u2265 error norm, equality iff w<sub>0</sub>=&circ;w (existence+uniqueness+optimality).</p>' },
        { q: 'Describe Gram-Schmidt orthogonalisation algorithm step-by-step.', year: 'Question Bank', marks: 5, ans: '<p>q<sub>1</sub>=x<sub>1</sub>/||x<sub>1</sub>||. For k\u22652: residual &tilde;q<sub>k</sub>=x<sub>k</sub>&minus;&Sigma;<sub>j&lt;k</sub><x<sub>k</sub>,q<sub>j</sub>>q<sub>j</sub> (subtract projections), then q<sub>k</sub>=&tilde;q<sub>k</sub>/||&tilde;q<sub>k</sub>||. Spans preserved span{x<sub>1</sub>..x<sub>k</sub>}=span{q<sub>1</sub>..q<sub>k</sub>}; residuals nonzero iff independent. Matrix form X=QR.</p>' },
        { q: 'Complete one Gram-Schmidt numerical (method).', year: 'Question Bank', marks: 5, ans: '<p>Example x<sub>1</sub>=[1,1], x<sub>2</sub>=[1,0]: q<sub>1</sub>=[.707,.707]; &tilde;q<sub>2</sub>=[.5,&minus;.5], q<sub>2</sub>=[.707,&minus;.707]; q<sub>1</sub>\u00b7q<sub>2</sub>=0 verifies orthonormality and span preserved.</p>' }
      ]
    },
    {
      id: 'm4-4', title: 'QR Decomposition Numerical (A = QR via Gram\u2013Schmidt)', minutes: 11,
      oneLiner: 'QR factorises columns of A into orthonormal Q times upper-triangular R (R<sub>jk</sub>=<x<sub>k</sub>,q<sub>j</sub>>); verify Q<sup>T</sup>Q=I and QR=A \u2014 the numerical engine behind QR-RLS.',
      sections: [
        {
          h: 'Explanation: Gram\u2013Schmidt on Matrix Columns',
          html: `<p><strong>QR decomposition:</strong> for full-column-rank A=[x<sub>1</sub> &hellip; x<sub>n</sub>], Gram&ndash;Schmidt on columns gives orthonormal q<sub>j</sub> (columns of Q) and coefficients R<sub>jk</sub>=&lt;x<sub>k</sub>,q<sub>j</sub>&gt; for j&le;k (0 below diagonal) with A=QR. Uses: least-squares solving (back-substitution Rw=Q<sup>T</sup>d), eigenvalue QR algorithm, numerically stable QR-RLS (Module 6).</p>`
        },
        {
          h: 'Derivation/Worked Method: Build Q, R and Verify',
          html: `<div class="deriv-box"><div class="deriv-title">Worked pattern (2 columns, verify every step)</div><ol class="deriv-steps">
            <li><span><strong>Given columns</strong> x<sub>1</sub>=[1,1]<sup>T</sup>, x<sub>2</sub>=[1,0]<sup>T</sup>, so A=[[1,1],[1,0]].</span></li>
            <li><span><strong>Strong 1:</strong> r<sub>11</sub>=||x<sub>1</sub>||=&radic;2; q<sub>1</sub>=x<sub>1</sub>/r<sub>11</sub>=[.707,.707]<sup>T</sup>.</span></li>
            <li><span><strong>Strong 2:</strong> r<sub>12</sub>=&lt;x<sub>2</sub>,q<sub>1</sub>&gt;=.707; residual &tilde;q<sub>2</sub>=x<sub>2</sub>&minus;r<sub>12</sub>q<sub>1</sub>=[.5,&minus;.5]; r<sub>22</sub>=||residual||=.707; q<sub>2</sub>=[.707,&minus;.707].</span><code class="eq-line">R = [[&radic;2, 1/&radic;2],[0, 1/&radic;2]], &nbsp; Q = [[1/&radic;2, 1/&radic;2],[1/&radic;2, &minus;1/&radic;2]]</code></li>
            <li><span><strong>Verify:</strong> Q<sup>T</sup>Q=I (orthonormal cols) and QR: col1=&radic;2·q<sub>1</sub>=[1,1]=x<sub>1</sub> \u2713; col2=.707q<sub>1</sub>+.707q<sub>2</sub>=[1,0]=x<sub>2</sub> \u2713.</span></li>
          </ol></div>`
        }
      ],
      formula: { label: 'QR factorisation', expr: 'x<sub>k</sub> = &Sigma;<sub>j=1..k</sub> R<sub>jk</sub> q<sub>j</sub>   ·   R<sub>jk</sub>=&lt;x<sub>k</sub>,q<sub>j</sub>&gt; (j&le;k)   ·   A = QR, Q<sup>T</sup>Q=I', note: 'Classical Gram&ndash;Schmidt loses orthogonality in floating point for ill-conditioned A; <strong>modified Gram&ndash;Schmidt / Householder</strong> preferred in QR-RLS hardware.' },
      example: {
        title: 'Solve least squares Ax\u2248d via QR (pattern)',
        q: 'Using A,Q,R above and d=[2,1]^T, solve min||Ax-d|| via QR normal step.',
        steps: [
          'Compute <code>Q<sup>T</sup>d = [(.707&times;2+.707&times;1), (.707&times;2&minus;.707&times;1)] = [2.121, 0.707]</code>.',
          'Back-substitute R x = Q<sup>T</sup>d: <code>(1/&radic;2)x<sub>2</sub>=0.707 &rArr; x<sub>2</sub>=1</code>; <code>&radic;2 x<sub>1</sub>+(1/&radic;2)(1)=2.121 &rArr; x<sub>1</sub>=1.0</code> (check: &radic;2&times;1+0.707=2.121 \u2713).',
          'Solution x=[1,1]<sup>T</sup> (exact here since d in col space).'
        ],
        ans: 'x=[1,1] via back-substitution; residual 0 in this case'
      },
      revision: [
        'Columns -> GS residuals normalised = Q; inner products = upper-triangular R.',
        'Verify Q^T Q=I and QR=A column by column.',
        'Use: least squares back-substitution, QR-RLS stability (condition sqrt).'
      ],
      video: { id: 'NJaW95lh8Mg', t: '0:30', label: 'QR decomposition worked example via Gram-Schmidt' },
      pyqs: [
        { q: 'Explain QR decomposition via Gram-Schmidt and verify with a 2\u00d72 example.', year: 'Question Bank', marks: 8, ans: '<p>For A=[x<sub>1</sub> x<sub>2</sub>]: r<sub>11</sub>=||x<sub>1</sub>||, q<sub>1</sub>=x<sub>1</sub>/r<sub>11</sub>; r<sub>12</sub>=<x<sub>2</sub>,q<sub>1</sub>>, residual x<sub>2</sub>&minus;r<sub>12</sub>q<sub>1</sub> normalised r<sub>22</sub>,q<sub>2</sub>. Then A=QR with Q orthonormal, R upper triangular. Example x<sub>1</sub>=[1,1],x<sub>2</sub>=[1,0] gives Q=[[1/&radic;2,1/&radic;2],[1/&radic;2,&minus;1/&radic;2]], R=[[&radic;2,1/&radic;2],[0,1/&radic;2]]; verify Q<sup>T</sup>Q=I, QR=A.</p>' },
        { q: 'Why is QR preferred over normal equations for least squares / RLS?', year: 'Question Bank', marks: 5, ans: '<p>Normal equations form X<sup>T</sup>X squares condition number &chi;(X<sup>T</sup>X)=&chi;(X)<sup>2</sup>; QR works with X directly (&chi;(R)=&radic;&chi;(\u03a6)), triangular solve by back-substitution without inversion, far better finite-precision stability (key for QR-RLS/systolic).</p>' }
      ]
    }
  ]
});
