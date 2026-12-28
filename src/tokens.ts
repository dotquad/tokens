/**
 * Signal, Dotquad's design tokens, for Dotquad's browser, VS Code and Raycast extensions:
 * colors, type, motion and radii. Light first; `dark` redefines only what changes.
 * `tokens.css` (built from these) sets them as CSS custom properties.
 */

/** Colors as CSS values, by custom-property name without the leading `--`. */
export const colors = {
  light: {
    ink: "#14213a",
    paper: "#e8f0ec",
    surface: "#f3f8f5",
    /** Dividers and card edges. Too faint to be a control's only edge: use --control-border. */
    border: "#b9cbc4",
    /** The edge of a text field, choice pill or other control: 3:1 on every plain ground. */
    "control-border": "#6d837c",
    "muted-bg": "#dbe7e1",
    "hover-bg": "#dbe7e1",
    text: "#14213a",
    quiet: "#465561",
    signal: "#0b5e57",
    "signal-hover": "#084842",
    "signal-tint": "#d3e5de",
    "signal-tint-text": "#084842",
    flag: "#a1520b",
    /** Amber fill for flagged results; follows --flag in dark mode. Text on it uses --flag-tint-text. */
    "flag-tint": "color-mix(in srgb, var(--flag) 14%, transparent)",
    "flag-tint-text": "#8a3f0a",
    focus: "#0b5e57",
    button: "#14213a",
    "button-text": "#ffffff",
    panel: "#14213a",
    "panel-code": "#101b2d",
    "panel-border": "#344560",
    /** The focus ring on the code panel, which is dark in both themes. */
    "panel-focus": "#86cdbb",
    shadow: "rgba(20, 33, 58, 0.35)",
    /** The icons' signal node. */
    "ipm-node": "var(--signal)",
  },
  dark: {
    paper: "#17243a",
    surface: "#1d2c45",
    border: "#344560",
    "control-border": "#7387a3",
    "muted-bg": "#22334f",
    "hover-bg": "#22334f",
    text: "#eef3f1",
    quiet: "#adbac8",
    signal: "#86cdbb",
    "signal-hover": "#a9dfd0",
    "signal-tint": "#24414c",
    "signal-tint-text": "#a9dfd0",
    flag: "#e5a550",
    "flag-tint-text": "#e5a550",
    focus: "#86cdbb",
    button: "#eef3f1",
    "button-text": "#14213a",
    panel: "#101b2d",
    "panel-code": "#14213a",
    shadow: "rgba(0, 0, 0, 0.5)",
  },
} as const;

export type ColorName = keyof typeof colors.light;

/**
 * Text on the dark code panel (`--panel`), the same in both themes: body, comments and
 * prompts, emphasis, and strings.
 */
export const panelText = {
  body: "#cbd5e1",
  muted: "#94a3b8",
  strong: "#ffffff",
  string: "#a9dfd0",
} as const;

/** Type families. Load the fonts yourself (they're open source); these name them with fallbacks. */
export const fonts = {
  /** Space Grotesk 600 for display. */
  display: '"Space Grotesk Variable", "Space Grotesk", system-ui, sans-serif',
  /** Inter for text. */
  text: '"Inter Variable", Inter, system-ui, sans-serif',
  /** JetBrains Mono, with tabular numbers, for all data. */
  mono: '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace',
} as const;

export const easing = {
  /** Standard: 240 ms. */
  standard: "cubic-bezier(0.2, 0.8, 0.2, 1)",
  /** Slight overshoot, for pin drops and toggles. */
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
} as const;

/** The motion language's named durations, in milliseconds. Every motion means something. */
export const motion = {
  /** A button press: scale 0.96. */
  press: 120,
  standard: 240,
  /** Reveal stagger between items (they rise 14 px). */
  revealStagger: 60,
  /** The live pulse, an ease-out loop. */
  pulse: 2400,
  /** A new IP decodes, locking left to right. */
  decode: 900,
  /** How long "Copied" shows. */
  copied: 1600,
} as const;

/** Corner radii in pixels. */
export const radius = {
  pill: 999,
  card: 20,
  search: 16,
  table: 14,
  button: 12,
  badge: 6,
} as const;
