# Style guide

Written by design-research; applied by ui-coder in `site/src/styles/tokens.css`. Components use
tokens only: no raw hex values or pixel font sizes.

**Status:** placeholder tokens in `tokens.css` (neutral system font, blue accent). Replace from the brief.

## Tokens
| Token | Light | Dark | From |
|---|---|---|---|
| `--color-bg` | | | |
| `--color-surface` | | | |
| `--color-text` | | | |
| `--color-text-muted` | | | |
| `--color-border` | | | |
| `--color-accent` | | | |
| `--font-display` / `--font-body` | | | |
| type scale `--text-*` | | | |
| spacing `--space-*` | | | |
| `--radius`, `--ease`, `--duration` | | | |

Contrast (WCAG AA: 4.5:1 body, 3:1 large text), checked in both themes: <results>

## Fonts
<family, source (self-hosted via @fontsource or files in site/public/fonts), weights used>

## Components
- **Buttons and links:** <rules; one primary action per view>
- **Cards / project tiles:** <rules>
- **Navigation:** <rules, including phone menu>

## Rules that always apply
- Light and dark mode; 390px and up; no sideways scroll.
- Visible focus on everything interactive; motion off under `prefers-reduced-motion`.
- Images have alt text; decorative images use `alt=""`.
