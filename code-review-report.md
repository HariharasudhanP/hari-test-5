# Code Review — React “About Me” SPA (about-me)

## Verdict: Changes requested

## Findings
| ID | Severity | Category | Location | Issue | Recommendation |
|----|----------|----------|----------|-------|----------------|
| F-01 | **blocker** | UI | `about-me/visual-verification.md` + repo tree | Required “browser-run visual verification with per-section screenshots” is **not satisfied**: the doc is a checklist, but no committed screenshots/evidence are provided. Per process, absence of visual-verification evidence is a release gate failure. | Run the app and commit screenshots under `about-me/visual/` (e.g., `01-bio.png` … `04-footer.png`) and link them from `visual-verification.md`. Include token-fidelity notes from DevTools (computed values) as requested. |
| F-02 | **major** | correctness/a11y | `about-me/src/sections/AboutHeader/AboutHeader.tsx` | Invalid interactive nesting: `<a>` wraps a `<button>` (`<a ...><Button .../></a>`). This is invalid HTML and can cause inconsistent keyboard/screen reader behavior. | Make the CTA either (a) a styled `<a>` component (preferred for in-page navigation), or (b) render `Button` as an anchor via an `asChild`/`as="a"` pattern, or (c) remove the `<button>` and style the `<a>` directly. |
| F-03 | **major** | correctness/a11y | `about-me/src/sections/ProjectsSection/ProjectsSection.tsx` | Uses `window.alert(...)` for “Demo/Source” actions. This is disruptive UX and problematic for accessibility; also makes tests noisier if expanded later. | Replace with real links (`<a href=...>`), or stub with disabled buttons and explanatory text, or open a non-blocking modal/toast. At minimum, avoid `alert` in production UI. |
| F-04 | **major** | tests | `about-me/src/pages/App.test.tsx` | The “CTA jumps to projects anchor” test clicks the **button**, but does not actually assert that navigation intent is correct (i.e., that the click target is an anchor with `href="#projects"`). Given current invalid nesting, this test can’t catch the bug. | Update the test after fixing F-02 to assert the link exists with correct `href` and that the CTA is a link (role `link`, accessible name). Optionally assert `location.hash` changes (may work in JSDOM when clicking an `<a>`). |
| F-05 | **minor** | dependency-management | `about-me/package.json` | Uses caret (`^`) ranges for all deps/devDeps; this reduces reproducibility and can pull breaking changes over time (especially in tooling). | Consider pinning exact versions (or narrower ranges) and commit the lockfile (`package-lock.json`) to ensure deterministic installs for reviewers/CI. |
| F-06 | **nit** | quality/a11y | `about-me/src/sections/SkillsSection/SkillsSection.tsx` | Skills list uses `<div role="list">` / `<span role="listitem">` instead of semantic `<ul><li>`. While valid ARIA, native elements are simpler and more robust. | Prefer `<ul className=...>` and `<li>` for tags; keep `Tag` as a span inside the list item if needed. |

## Strengths
- Clean componentization: UI primitives (`Button`, `Card`, `Tag`) + section-level components are well separated.
- Token-first styling is consistent: CSS Modules largely reference `--color-*`, `--space-*`, radii, and focus shadow tokens.
- Solid baseline a11y: skip link, landmarks, sensible heading structure, `focus-visible` styling.
- Projects section includes an empty state branch (good pattern even for static data).

## Security Notes — about-me (frontend-only)
- Input validation: N/A (no external input/forms).
- Injection defense: N/A (no dangerouslySetInnerHTML, no templating of untrusted HTML).
- AuthZ: N/A (no protected operations).
- Secrets: none in code.
- Sensitive data: none handled.
- Residual concerns: avoid `window.alert` (F-03) mostly for UX/a11y rather than security.

## Dependency Summary
- **Added/updated:** No new dependencies beyond standard React/Vite/Testing Library set for this SPA.
- **Lockfile:** not shown in scope; ensure lockfile is committed.
- **Audit:** not run in this review context (recommend `npm audit` in CI or locally).
- **Residual risk:** caret ranges may introduce unexpected toolchain changes (F-05).

## Summary
- Blockers: 1 | Majors: 3 | Tests adequate: no
- Primary required fixes before approval:
  1) Provide actual visual verification screenshots/evidence (F-01).
  2) Fix invalid `<a><button/></a>` nesting and adjust tests accordingly (F-02, F-04).
  3) Remove/replace `window.alert` placeholders for project actions (F-03).