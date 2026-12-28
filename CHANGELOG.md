# Changelog

## [Unreleased]

## [0.3.0] - 2026-12-28

### Changed

- New colors in light and dark, the ones dotquad.app uses: pale green paper with navy ink, or navy with a softer green, in place of teal and near-black. The names are the same. The contrast tests pass.

## [0.2.0] - 2026-12-28

### Added

- `--flag-tint-text`: amber text on `--flag-tint`, at 4.5:1 or better in both themes. `--flag` on the tint was about 4:1 in light.
- `--control-border`: the edge of a text field or choice pill, at 3:1 or better. `--border` stays for dividers and cards.
- `--panel-focus`: the focus ring on the always-dark code panel.
- Tests for the contrast of text, focus rings and control edges.

### Changed

- `--focus` is `#0f766e` in light, where the bright teal was about 1.8:1. Dark is the same as before.

## [0.1.0] - 2026-11-23

### Added

- Signal's colors for light and dark (`colors`), the code panel's text colors (`panelText`), type families (`fonts`), easings, named motion durations and corner radii.
- `@dotquad/tokens/tokens.css`: the tokens as CSS custom properties, dark by `data-theme="dark"` or the system setting.
- `ICONS`: Dotquad's icons for the extensions (24 × 24, 1.75 stroke) as inner SVG markup. Brand artwork, not MIT licensed: see `TRADEMARKS.md`.
- The package holds what Dotquad's browser, VS Code and Raycast extensions use; the website's map, navigation and other icons stay in the website.
