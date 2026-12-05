/* Reads theme.css (the one token source) so the docs never restate a value. */
import theme from "@/styles/theme.css?raw";

export type Primitive = { name: string; value: string; family: string };
export type Semantic = {
  group: "Text" | "BG" | "Surface" | "Border" | "Icon" | "Other";
  variable: string; // --ds-text-dark
  primitive: string; // neutral-800 or a literal
  light: string; // the resolved value, e.g. #262626
  dark: string; // the value in the .dark block, resolved
  className: string | null; // text-dark
  note: string; // derived / decision
};

const block = (open: string) => {
  const start = theme.indexOf(open);
  return theme.slice(start, theme.indexOf("\n}", start));
};

export const primitives: Primitive[] = [...block("@theme {").matchAll(/--color-([a-z0-9-]+):\s*([^;]+);/g)]
  .map(([, name, value]) => ({ name, value: value.trim(), family: name.replace(/-?\d+$/, "").replace(/-alpha$/, " alpha") }));

const classes = new Map<string, string>();
for (const [, ns, name, ds] of block("@theme inline {").matchAll(
  /--(text-color|background-color|border-color)-([a-z0-9-]+):\s*var\(--(ds-[a-z0-9-]+)\)/g,
)) {
  const prefix = ns === "text-color" ? "text" : ns === "background-color" ? "bg" : "border";
  if (!classes.has(ds)) classes.set(ds, `${prefix}-${name}`);
}

const groupOf = (v: string): Semantic["group"] =>
  v.startsWith("ds-text") ? "Text" : v.startsWith("ds-bg") ? "BG" : v.startsWith("ds-surface") ? "Surface" : v.startsWith("ds-border") ? "Border" : v.startsWith("ds-icon") ? "Icon" : "Other";

const prim = Object.fromEntries(primitives.map((p) => [p.name, p.value]));
const values = (open: string) =>
  Object.fromEntries([...block(open).matchAll(/--(ds-[a-z0-9-]+):\s*([^;]+);/g)].map(([, n, v]) => [n, v.trim()]));
const lightRaw = values(":root,\n.light {");
const darkRaw = { ...lightRaw, ...values("\n.dark {") };
function resolveIn(raw: Record<string, string>, v: string, depth = 0): string {
  const m = v.match(/^var\(--(color|ds)-([a-z0-9-]+)\)$/);
  if (!m || depth > 4) return v;
  return m[1] === "color" ? (prim[m[2]] ?? v) : resolveIn(raw, raw[`ds-${m[2]}`] ?? v, depth + 1);
}

export const semantics: Semantic[] = [...block(":root,\n.light {").matchAll(/--(ds-[a-z0-9-]+):\s*([^;]+);([^\n]*)/g)]
  .map(([, variable, value, rest]) => ({
    group: groupOf(variable),
    variable: `--${variable}`,
    primitive: value.trim().replace(/^var\(--color-([a-z0-9-]+)\)$/, "$1"),
    light: resolveIn(lightRaw, value.trim()),
    dark: resolveIn(darkRaw, darkRaw[variable]),
    className: classes.get(variable) ?? null,
    note: /\(derived\)/.test(rest) ? "derived" : /\(decision\)/.test(rest) ? "decision" : "",
  }));

/** One theme's resolved value of a token, by its name without --ds- (e.g. "text-dark"). */
export const tokenValue = (theme: "light" | "dark", name: string) => {
  const s = semantics.find((x) => x.variable === `--ds-${name}`);
  return s ? s[theme] : "";
};

/** WCAG contrast ratio of two opaque hex colours. */
export function contrast(a: string, b: string) {
  const lum = (hex: string) => {
    const h = hex.replace("#", "").slice(0, 6);
    const [r, g, bl] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

export const typeScale = [...block("@theme inline {").matchAll(/--text-([a-z0-9-]+):\s*(\d+)px;/g)]
  .map(([, name, size]) => ({
    name,
    size: Number(size),
    lineHeight: Number(theme.match(new RegExp(`--text-${name}--line-height:\\s*(\\d+)px`))?.[1] ?? 0),
  }));

export const radii = [...block("@theme inline {").matchAll(/--radius(-[a-z0-9]+)?:\s*(\d+)px;/g)]
  .map(([, name, px]) => ({ className: `rounded${name ?? ""}`, px: Number(px) }));

export const resolve = (variable: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
