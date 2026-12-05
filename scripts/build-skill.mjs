// Builds the Claude skill: build/skill/prb-pos-ds/ and public/prb-pos-ds.skill (zip).
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const read = (p) => readFileSync(join(root, p), "utf8");
const stage = join(root, "build/skill");
const dir = join(stage, "prb-pos-ds");
rmSync(stage, { recursive: true, force: true });
mkdirSync(join(dir, "references"), { recursive: true });

cpSync(join(root, "skill/SKILL.md"), join(dir, "SKILL.md"));
// Docs links (#/page) point at the live docs, so they still work inside the skill.
const DOCS = "https://liu-1502.github.io/prb-pos-design-system/";
for (const f of ["rules.md", "ux-writing.md", "decisions.md"])
  writeFileSync(join(dir, "references", f), read(join("content/vi", f)).replaceAll("](#/", `](${DOCS}#/`));
cpSync(join(root, "HUONG-DAN-CAI-DAT.md"), join(dir, "references/install.md"));

// tokens.md, from theme.css
const theme = read("src/styles/theme.css");
const block = (open) => {
  const s = theme.indexOf(open);
  return theme.slice(s, theme.indexOf("\n}", s));
};
const prim = Object.fromEntries([...block("@theme {").matchAll(/--color-([a-z0-9-]+):\s*([^;]+);/g)].map(([, n, v]) => [n, v.trim()]));
const cls = new Map();
for (const [, ns, name, ds] of block("@theme inline {").matchAll(/--(text-color|background-color|border-color)-([a-z0-9-]+):\s*var\(--(ds-[a-z0-9-]+)\)/g)) {
  const p = ns === "text-color" ? "text" : ns === "background-color" ? "bg" : "border";
  if (!cls.has(ds)) cls.set(ds, `${p}-${name}`);
}
const groups = { Text: [], BG: [], Surface: [], Border: [], Icon: [], Khác: [] };
const dark = Object.fromEntries([...block("\n.dark {").matchAll(/--(ds-[a-z0-9-]+):\s*([^;]+);/g)].map(([, n, v]) => [n, v.trim()]));
for (const [, v, val, rest] of block(":root,\n.light {").matchAll(/--(ds-[a-z0-9-]+):\s*([^;]+);([^\n]*)/g)) {
  const g = v.startsWith("ds-text") ? "Text" : v.startsWith("ds-bg") ? "BG" : v.startsWith("ds-surface") ? "Surface" : v.startsWith("ds-border") ? "Border" : v.startsWith("ds-icon") ? "Icon" : "Khác";
  const ref = val.trim().match(/^var\(--color-([a-z0-9-]+)\)$/)?.[1];
  const value = ref ? `${prim[ref]} (${ref})` : val.trim();
  const note = /\(derived\)/.test(rest) ? "derived" : /\(decision\)/.test(rest) ? "decision" : "";
  groups[g].push(`| ${cls.has(v) ? `\`${cls.get(v)}\`` : "—"} | \`--${v}\` | ${value.replace(/\|/g, "\\|")} | ${(dark[v] ?? "").replace(/\|/g, "\\|")} | ${note} |`);
}
const typeRows = [...block("@theme inline {").matchAll(/--text-([a-z0-9-]+):\s*(\d+)px;/g)].map(([, n, s]) => {
  const lh = theme.match(new RegExp(`--text-${n}--line-height:\\s*(\\d+)px`))?.[1];
  return `| \`text-${n}\` | ${s}/${lh} |`;
});
const radiusRows = [...block("@theme inline {").matchAll(/--radius(-[a-z0-9]+)?:\s*(\d+)px;/g)].map(([, n, px]) => `| \`rounded${n ?? ""}\` | ${px}px |`);
let tokens = `# Token

Sinh từ \`src/styles/theme.css\`; không sửa tay. Class trong cột đầu là thứ duy nhất được dùng trong code. \`derived\`: DS chưa có, dùng giá trị của console. \`decision\`: khác DS có chủ ý (xem decisions.md).

Màu chữ dùng \`text-*\`, nền \`bg-*\`, viền \`border-*\`, icon \`text-icon-*\`. Vạch kẻ 1px dạng khối: \`bg-line\`. Chia dòng: \`divide-neutral\`.
`;
for (const [g, rows] of Object.entries(groups)) {
  if (!rows.length) continue;
  tokens += `\n## ${g}\n\n| Class | Biến | Light | Dark | Ghi chú |\n|---|---|---|---|---|\n${rows.join("\n")}\n`;
}
tokens += `\n## Cỡ chữ (cỡ/dòng, px)\n\nĐã kèm line height; không thêm \`leading-*\` trừ khi có lý do. Không có \`text-2xl\`, \`text-3xl\`.\n\n| Class | Cỡ |\n|---|---|\n${typeRows.join("\n")}\n`;
tokens += `\nFont: \`font-sans\` Inter (mặc định), \`font-mono\` IBM Plex Mono cho mã và số thẳng cột. Độ đậm 400 / 500 / 600.\n`;
tokens += `\n## Bo góc\n\n| Class | Giá trị |\n|---|---|\n${radiusRows.join("\n")}\n\nNút, ô nhập, popup, bảng: \`rounded-xl\`. Khối cài đặt, dialog: \`rounded-2xl\`. Mục menu, badge: \`rounded-lg\`.\n`;
tokens += `\n## Bóng và tiện ích\n\n| Class | Dùng cho |\n|---|---|\n| \`shadow-modal\` | Popup, menu, dialog, tooltip |\n| \`shadow-toast\` | Toast |\n| \`focus-ring\` / \`focus-ring-error\` | Viền focus (dùng với \`focus-visible:\`) |\n| \`control\` | Kích thước ô nhập DS (cao 40, bo 12, đệm 8/12, chữ 14) |\n| \`popup\` | Bề mặt popup DS |\n| \`transition-control\` | Chuyển màu 120ms của điều khiển |\n| \`bevel-*\` | Bóng nổi của nút (đã có trong Button) |\n| \`ai-text\`, \`ai-wash\`, \`.ai-launch\` | Chỉ trên bề mặt assistant |\n`;
writeFileSync(join(dir, "references/tokens.md"), tokens);

// components.md, from the component sources
const props = (src, name) => {
  const m = src.match(new RegExp(`export function ${name}(?:<[^>]*>)?\\(\\{[\\s\\S]*?\\}:\\s*([\\s\\S]*?)\\)\\s*\\{\\n`));
  if (!m) return "";
  return m[1].replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "").replace(/\s+/g, " ").trim();
};
const docOf = (src, name) => {
  const i = src.indexOf(`export function ${name}`);
  const before = src.slice(0, i);
  const start = before.lastIndexOf("/**");
  if (start < 0) return "";
  const end = before.indexOf("*/", start);
  if (end < 0 || before.slice(end + 2).trim() !== "") return "";
  return before.slice(start + 3, end).replace(/^\s*\* ?/gm, " ").replace(/\s+/g, " ").trim();
};
const types = (src) =>
  [...src.matchAll(/^export type (\w+)(?:<[^>]*>)? =([\s\S]*?);\n(?![ \t}])/gm)]
    .map(([, n, body]) => `\`${n} =${body.replace(/\s+/g, " ")}\``)
    .filter((t) => t.length < 300);
let comps = `# Component và mẫu

Sinh từ mã nguồn; không sửa tay. Import từ \`@/components/ui/<file>\` hoặc \`@/components/patterns/<file>\`. Ví dụ chạy được và cây chọn: rules.md và trang tài liệu.
`;
for (const [d, title] of [["ui", "Component (ui)"], ["patterns", "Mẫu (patterns)"]]) {
  comps += `\n## ${title}\n`;
  for (const file of readdirSync(join(root, "src/components", d)).filter((f) => f.endsWith(".tsx")).sort()) {
    const src = read(`src/components/${d}/${file}`);
    const names = [...src.matchAll(/^export (?:function|const) (\w+)/gm)].map((m) => m[1]);
    comps += `\n### ${basename(file, ".tsx")}\n\n\`import { ${names.join(", ")} } from "@/components/${d}/${basename(file, ".tsx")}";\`\n\n`;
    const t = types(src);
    if (t.length) comps += `Kiểu: ${t.join("; ")}\n\n`;
    for (const n of names) {
      const p = props(src, n);
      const doc = docOf(src, n);
      if (!p && !doc) continue;
      comps += `- **${n}**${doc ? `: ${doc}` : ""}${p ? `\n  Props: \`${p.slice(0, 400)}\`` : ""}\n`;
    }
  }
}
comps += `\n## Helper (\`@/lib\`)\n\n- \`cn(...)\`: gộp class (clsx + tailwind-merge).\n- \`formatMoney(v)\` → \`RM 4.50\`; \`formatDate(iso)\` → \`3 Dec 2026\`; \`formatDateTime\` → \`3 Dec 2026, 2:05 pm\`; \`formatTimeOrDateTime\`; \`formatCount(n, ["dish", "dishes"])\`; \`formatPercent(0.1)\` → \`10%\`; \`parseDecimal\`, \`toCents\`, \`fromCents\`. Múi giờ Asia/Kuala_Lumpur.\n- \`RouterProvider\` (\`@/lib/router\`): nối router của app cho PageHeader và useRowLink; mặc định dùng \`<a href>\`.\n- \`HeaderSlot\`: đưa PageHeader lên thanh trên cùng của app.\n`;
writeFileSync(join(dir, "references/components.md"), comps);

// Zip: a .skill is a zip whose top folder is the skill.
mkdirSync(join(root, "public"), { recursive: true });
rmSync(join(root, "public/prb-pos-ds.skill"), { force: true });
execFileSync("zip", ["-qr", join(root, "public/prb-pos-ds.skill"), "prb-pos-ds"], { cwd: stage });
console.log("skill: build/skill/prb-pos-ds → public/prb-pos-ds.skill");
