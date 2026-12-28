import { describe, expect, it } from "vitest";
import { colors, ICONS, tokensCss } from "../src";

describe("colors", () => {
  it("only redefines, for dark, colors that light defines", () => {
    for (const name of Object.keys(colors.dark)) expect(Object.keys(colors.light)).toContain(name);
  });

  it("keeps the one accent at Signal green", () => {
    expect(colors.light.signal).toBe("#0b5e57");
    expect(colors.dark.signal).toBe("#86cdbb");
  });
});

type Rgb = [number, number, number];
const rgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
/** `top` at `alpha` over `under`. */
const over = (top: Rgb, alpha: number, under: Rgb): Rgb =>
  top.map((c, i) => c * alpha + (under[i] ?? 0) * (1 - alpha)) as Rgb;
const luminance = (c: Rgb) => {
  const [r, g, b] = c.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  }) as Rgb;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: Rgb, b: Rgb) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m) as [number, number];
  return (x + 0.05) / (y + 0.05);
};

describe.each(["light", "dark"] as const)("contrast in %s", (theme) => {
  const c = { ...colors.light, ...colors[theme] };
  const grounds = (["paper", "surface", "muted-bg", "hover-bg"] as const).map((n) => rgb(c[n]));

  it("reads text at 4.5:1 or better on every plain ground", () => {
    for (const ground of grounds)
      for (const name of ["text", "quiet", "signal", "flag-tint-text"] as const)
        expect(contrast(rgb(c[name]), ground), name).toBeGreaterThanOrEqual(4.5);
  });

  it("reads --flag-tint-text at 4.5:1 or better on the amber tint", () => {
    for (const ground of grounds)
      expect(
        contrast(rgb(c["flag-tint-text"]), over(rgb(c.flag), 0.14, ground)),
      ).toBeGreaterThanOrEqual(4.5);
  });

  it("shows focus rings and control edges at 3:1 or better", () => {
    for (const ground of grounds)
      for (const name of ["focus", "control-border"] as const)
        expect(contrast(rgb(c[name]), ground), name).toBeGreaterThanOrEqual(3);
    expect(contrast(rgb(c["panel-focus"]), rgb(c.panel))).toBeGreaterThanOrEqual(3);
  });
});

describe("tokensCss", () => {
  const css = tokensCss();

  it("sets every light color on :root and every dark one under both dark selectors", () => {
    for (const [name, value] of Object.entries(colors.light))
      expect(css).toContain(`  --${name}: ${value};`);
    expect(css.match(/--paper: #17243a;/g)).toHaveLength(2);
    expect(css).toContain(':root[data-theme="dark"] {');
    expect(css).toContain(
      '@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {',
    );
  });

  it("names the fonts and easings", () => {
    expect(css).toContain('--font-mono: "JetBrains Mono Variable"');
    expect(css).toContain("--ease: cubic-bezier(0.2, 0.8, 0.2, 1);");
  });
});

describe("ICONS", () => {
  it("has at most one signal node per icon", () => {
    for (const [name, svg] of Object.entries(ICONS))
      expect(svg.match(/class="node"/g)?.length ?? 0, name).toBeLessThanOrEqual(1);
  });

  it("holds only the extensions' icons, not the website's", () => {
    for (const name of ["trace", "rss", "github", "light", "frame"])
      expect(ICONS).not.toHaveProperty(name);
  });
});
