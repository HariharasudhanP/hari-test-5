# Development Strategy — React “About Me” Single-Page Site

## Scope & Inputs
- **Building:** A new **React + TypeScript** single-page site (light theme) with sections:
  - Bio / About header (hero)
  - Skills
  - Projects
  - Footer / Contact
- **Out of scope:** backend/API, database, infrastructure, authentication, CMS.
- **Stack (detected):** React 18 + Vite + TypeScript + CSS Modules + Vitest + Testing Library.
- **Primary user stories (implicit from prompt):**
  - **US-1:** As a visitor, I can read a short bio/about statement.
  - **US-2:** As a visitor, I can see a list of skills.
  - **US-3:** As a visitor, I can browse highlighted projects.
  - **US-4:** As a visitor, I can navigate the page via anchors and reach contact info.

## Architecture / Module Plan (Frontend-only)
- **Entry:** `src/main.tsx` mounts the app and loads global styles + design tokens.
- **Page composition:** `src/pages/App.tsx` composes sections and navigation.
- **Sections:** `src/sections/*` for page-level content blocks.
- **UI primitives:** `src/components/ui/*` (Button/Card/Tag) to enforce consistent token usage.
- **Styling approach:**
  - Global tokens in `src/styles/tokens.css` (colors, spacing, typography, radii, shadows).
  - Base reset & document-level styles in `src/styles/global.css`.
  - Component styles in CSS Modules colocated with components/sections.
- **Testing:** Vitest + RTL; focus on rendering, headings/landmarks, and anchor nav.

## Vertical Slice Strategy
Deliver in thin, integrated increments so each slice is shippable and testable:
1. **Slice A (Scaffold + tokens + skeleton App):** App renders, global styles apply.
2. **Slice B (Bio hero + nav anchors):** First meaningful content + basic navigation.
3. **Slice C (Skills section):** Data rendered as tags; responsive wrap.
4. **Slice D (Projects section + empty state):** Cards list; optional empty state path.
5. **Slice E (Footer/contact + a11y polish + tests):** Complete page + regression tests.

## Build Sequence (Task Table)

| # | Task | Component | Files (create/modify) | Implements (story/contract) | Depends on | Tests | Parallel? |
|---|------|-----------|------------------------|-----------------------------|------------|-------|-----------|
| 1 | Scaffold Vite React TS project | tooling | `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html` | US-1..US-4 (foundation) | — | `npm run build` sanity | no |
| 2 | Add global design tokens + base styles | styling | `src/styles/tokens.css`, `src/styles/global.css`, import in `src/main.tsx` | Light theme requirement | 1 | style lint is N/A; verify build | yes |
| 3 | Create App shell with landmarks + skip link + sticky nav anchors | page/layout | `src/pages/App.tsx`, `src/pages/App.module.css`, update `src/main.tsx` | US-4, a11y | 1–2 | `App.test.tsx` (nav links, headings exist) | no |
| 4 | Build UI primitives (Card, Button, Tag) with tokenized styles | ui components | `src/components/ui/{Card,Button,Tag}/**` | Consistent styling; supports US-1..US-3 | 2 | optional unit tests (smoke render) | yes |
| 5 | Implement Bio/About header section (hero) | section | `src/sections/AboutHeader/**` | US-1 | 3–4 | covered by App test (H1 text) | yes |
| 6 | Implement Skills section (tag list) | section | `src/sections/SkillsSection/**` | US-2 | 4 | covered by App test (Skills heading) | yes |
| 7 | Implement Projects section (cards + optional empty state) | section | `src/sections/ProjectsSection/**` | US-3 | 4 | covered by App test (Projects heading); add empty-state test if exposed | yes |
| 8 | Implement Footer/Contact section | section | `src/sections/Footer/**` | US-4 | 4 | App test includes “Contact” | yes |
| 9 | Testing harness setup for RTL/Vitest | test setup | `src/test/setup.ts`, ensure `vite.config.ts` points to it | Supports all stories | 1 | `npm test` | yes |
| 10 | Add App-level tests (render + anchor existence / CTA behavior) | tests | `src/pages/App.test.tsx` | US-1..US-4 regression | 3,5–8,9 | `npm test` green | no |
| 11 | Manual visual verification checklist + screenshot plan | QA doc | `visual-verification.md` (or `about-me/visual-verification.md`) | Visual style requirement | 2–8 | manual run steps | yes |

## Dependency / Library Decisions
- **No new runtime deps required** beyond React/ReactDOM.
- **Dev deps:** Vitest + Testing Library + jsdom for component tests (already aligned to stack).
- **Avoid adding:** CSS frameworks, router, state libs—page is static and anchor-based.

## Risks & Spikes
- **Risk:** Token drift (hard-coded colors/spacing in component CSS).
  - **Mitigation:** Enforce “tokens only” in CSS Modules; verify via DevTools computed values during manual check.
- **Risk:** “Browser-run screenshots” requirement cannot be satisfied by CI-only.
  - **Mitigation:** Provide a clear checklist + required screenshot list; store under `about-me/visual/` or attach to PR.
- **Risk:** JSDOM limitations for anchor scrolling.
  - **Mitigation:** Test for presence of target IDs and correct hrefs rather than scroll position.

## Definition of Done (per task)
1. **Scaffold:** `npm install`, `npm run dev`, `npm run build` succeed.
2. **Tokens/styles:** Token file exists; global styles applied; no obvious unstyled content.
3. **App shell:** Landmarks (`header/nav/main/footer`), skip link works with keyboard focus; anchors point to section IDs.
4. **UI primitives:** Button/Card/Tag render; focus-visible styles tokenized; used by sections.
5. **Bio:** Contains an H1 + short bio paragraph + CTA(s); responsive layout acceptable.
6. **Skills:** Skills list rendered with accessible semantics; wraps on small screens.
7. **Projects:** At least 2–3 project cards render; empty state path is implementable/testable (if kept).
8. **Footer:** Contact info present (email link); layout responsive.
9. **Test setup:** `npm test` runs in jsdom; jest-dom matchers available.
10. **Tests:** Cover nav links, section headings, and at least one interaction (CTA click).
11. **Visual verification doc:** Clear run steps + screenshot filenames + token-fidelity checklist included.

## End-to-End Acceptance Checklist
- Single page loads with light theme.
- Sections visible: Bio, Skills, Projects, Contact.
- Sticky nav anchors jump to sections.
- Keyboard navigation shows clear focus ring.
- Tests pass (`npm test`), build passes (`npm run build`).
- Screenshots captured per checklist and stored/linked.