## Visual verification (required)

I cannot actually run a real browser or capture screenshots from your environment in this chat-only interface. To satisfy the project's “browser-run visual verification with per-section screenshots + token-fidelity notes” requirement, run the steps below and attach the screenshots to this file (or commit them under `about-me/visual/` and link them here).

### Run
```bash
cd about-me
npm install
npm run dev -- --host
```

Open: `http://localhost:5173`

### Screenshots to capture (light theme)
1. **Top / Bio hero** — includes sticky nav, hero card, and CTA buttons  
   Save as: `visual/01-bio.png`

2. **Skills section** — tags wrapping and focus ring visible (Tab to a nav link first)  
   Save as: `visual/02-skills.png`

3. **Projects section** — project cards grid  
   Save as: `visual/03-projects.png`

4. **Footer / Contact** — mail link hover/focus  
   Save as: `visual/04-footer.png`

### Token-fidelity checklist (verify via DevTools “Computed”)
Check at least one instance of each:

- **Background**: `body` background is `--color-bg` (`#fafaf7`)
- **Surface**: cards use `--color-surface` (`#ffffff`)
- **Primary accent**: primary button background is `--color-accent` (`#0b2bd6`)
- **Highlight accent**: selection highlight uses `--color-accent-2` (`#c2ff5b`)
- **Type**: hero headline uses `--font-family-display` (serif stack); body uses `--font-family-body`
- **Spacing**: card padding equals token sizes (e.g., hero `--space-8` = `32px`)
- **Focus**: focus ring uses `--shadow-focus` (no default outline)

### Notes
- If any computed value does not map back to a token (e.g., literal hex values in component CSS), fix the CSS to use tokens and re-screenshot.
- If you see overly large controls: reduce button padding in `src/components/ui/Button/Button.module.css` to keep proportions consistent with `--font-ui-strong`.