# ASP Study Hub · MAKAUT PE-EC702A

**Adaptive Signal Processing** revision site for MAKAUT 7th Semester ECE (PE-EC702A) — built explanation-first, unlike the companion Embedded/Satellite hubs:

- **Simulations kept deliberately few: only 4 calculators** (below). Everything else is explanation + derivation practice.
- Every topic: plain-language intuition → **step-by-step derivation with one equation below another** (serif math style, sub/superscripts rendered) → redrawable block diagram → formula card → worked numerical → timed lecture link → PYQs with hidden answers.
- PYQ Vault (module/year filter, search, reveal-all), global search (`/`), light/dark theme, mark-as-studied progress (`asp.progress.v1`).

## Content map (6 modules, 27 topics, 121 PYQs)

| Module | Topics | Derivation core |
|---|---|---|
| 01 Foundations & Correlation | 4 | adaptive loop/FIR stability+convexity, WSS/ergodicity, ACF→PSD≥0 proof, R Toeplitz/PSD/eigen/MSE bowl |
| 02 Wiener, Steepest Descent & LMS | 5 | J=σ_d²−2wᵀp+wᵀRw expansion, Rw=p + J_min, 2-tap numerical, modal (1−μλᵢ)ⁿ, LMS instantaneous gradient |
| 03 Convergence & Variants | 4 | mean proof (independence), EMSE Tr(RK) & M≈μTr(R)/2, small-μ low-pass pole proof, NLMS Lagrange derivation + sign/block/complex |
| 04 Vector Spaces, Projection & QR | 4 | span/basis/dimension invariance proof, rank–nullity, Cauchy–Schwarz proof, projection theorem, Gram–Schmidt, QR numerical |
| 05 Prediction, AR/MA/ARMA & Lattice | 4 | forward/backward Wiener-Hopf, AR/MA/ARMA PSDs, lattice recursions + GAL, |K|<1 & minimum-phase stability |
| 06 RLS & Advanced | 4 | weighted LS normal equations, matrix-inversion-lemma → k/w/P recursions, LMS-vs-RLS/APA, pseudoinverse/QR/systolic/partial-update |

## The only 4 simulators (by design)

1. `sim-wiener` — 2×2 Wiener solver (w_opt, J_min, eigenvalues, det checks)
2. `sim-lms` — step-size vs mean bound 2/λ_max & mean-square bound 2/Tr(R), modal factors, misadjustment/EMSE
3. `sim-eigen` — 2×2 symmetric eigen-decomposition (λ₁,λ₂, q₁,q₂, χ, trace/det checks)
4. `sim-rls` — forgetting factor λ → N_eff≈1/(1−λ), half-life, sample-age weights

## Run locally

```powershell
cd web/asp_study_hub
python -m http.server 8767 --bind 127.0.0.1
# http://127.0.0.1:8767/
```

No build step/npm. Static HTML/CSS/JS, Vercel-ready.

## Deploy on Vercel

Import repo / drag this folder → Framework *Other*, no build command. Analytics snippet already in `index.html` — enable **Web Analytics** in the Vercel dashboard for the project and redeploy to see Visitors/Pages (hash routes reported from `app.js`).

## Project structure

```
index.html      shell (analytics snippet, search, theme)
styles.css      violet theme + stacked-equation math styles (.eq-line serif, .eq-row)
app.js          window.ASP router/views/vault/search/progress (humanMath() stacks formulas)
diagrams.js     window.Diagrams — 12 original SVGs
sims.js         window.Sims — exactly 4 calculators
data/m1..m6.js  modules (sections with .deriv-box steps, diagram(s), formula, sim?, example, revision, video, pyqs)
vercel.json     static headers
```

To add content: append topic object; derivations as `<div class="deriv-box"><ol class="deriv-steps"><li><code class="eq-line">…` — equations automatically stack and get sub/superscript rendering. Formula `expr` lines separated by ` · ` stack vertically.

## Caveats

- **Conventions matter (stated on site):** e=d−y (LMS plus sign), factor 2 absorbed into μ in some texts, real transpose vs complex conjugate-transpose (ᴴ/e*), predictor sign conventions (a_p,k) vary — define yours before deriving.
- **Bounds are approximation-labelled:** 0<μ<2/λ_max is mean convergence (independence approx.); mean-square is stricter/distribution-dependent (canonical small-μ EMSE M≈μTr(R)/2). Gaussian scalar bound μ<2/(3σ_x²) is the 1-tap special case.
- **PYQ years:** `Question Bank` = solved QB (116 Qs) + notes patterns; `2022-24` marks repeated-long-answer topics evidenced in the 5-day route (2022/2024 papers). Not every QB item is claimed as a verified past paper.
- **Videos:** per-topic YouTube links from `ASP_PLAYLIST.pdf` route (individual uploads/search-backed topics); timestamps are start approximations. Some route rows were YouTube <em>search</em> links with no verified exact upload — nearest topical lecture used; scrub to the heading.
- **Diagrams** simplified/not-to-scale exam schematics. Sources: MAKAUT syllabus/QB PDFs in workspace, NPTEL-based ASP Notes Modules 1–6.
- Progress/theme in browser localStorage only.
