// Builds the shadcn registry: public/r/{name}.json + public/r/registry.json.
// One item per component, plus prb-theme (CSS), prb-lib, prb-rules and all.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { basename, join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const out = join(root, "public/r");
mkdirSync(out, { recursive: true });

const read = (p) => readFileSync(join(root, p), "utf8");
const NPM = ["@base-ui/react", "lucide-react", "sonner", "clsx", "tailwind-merge"];
const LIB = { utils: "prb-lib", format: "prb-lib", router: "prb-lib", "header-slot": "prb-lib" };

function analyse(source) {
  const deps = new Set();
  const reg = new Set(["@prb/prb-theme"]);
  for (const [, spec] of source.matchAll(/from "([^"]+)"/g)) {
    const npm = NPM.find((n) => spec === n || spec.startsWith(`${n}/`));
    if (npm) deps.add(`${npm}@${pkg.dependencies[npm]}`);
    let m;
    if ((m = spec.match(/^@\/components\/(?:ui|patterns)\/(.+)$/))) reg.add(`@prb/${m[1]}`);
    if ((m = spec.match(/^@\/lib\/(.+)$/)) && LIB[m[1]]) reg.add(`@prb/${LIB[m[1]]}`);
  }
  return { dependencies: [...deps].sort(), registryDependencies: [...reg].sort() };
}

const describe = (source) =>
  (source.match(/\/\*\*?\s*\n?\s*\*?\s*([^\n*][^\n]*)/)?.[1] ?? "").trim().slice(0, 160);

const items = [];

// Theme: both CSS files, placed under styles/prb/.
items.push({
  name: "prb-theme",
  type: "registry:file",
  title: "PRB POS theme",
  description: "Tokens (theme.css) and component CSS (components.css). Import both from your app's CSS entry.",
  dependencies: ["tw-animate-css"],
  files: ["theme.css", "components.css"].map((f) => ({
    path: `src/styles/${f}`,
    type: "registry:file",
    target: `~/src/styles/prb/${f}`,
    content: read(`src/styles/${f}`),
  })),
});

items.push({
  name: "prb-lib",
  type: "registry:lib",
  title: "PRB POS helpers",
  description: "cn, money/date/number formatting (en-MY, Asia/Kuala_Lumpur), the router bridge, the header slot.",
  dependencies: ["clsx", "tailwind-merge"].map((n) => `${n}@${pkg.dependencies[n]}`),
  files: ["utils.ts", "format.ts", "router.tsx", "header-slot.ts"].map((f) => ({
    path: `src/lib/${f}`,
    type: "registry:lib",
    content: read(`src/lib/${f}`),
  })),
});

for (const [dir, type] of [["ui", "registry:ui"], ["patterns", "registry:component"]]) {
  for (const file of readdirSync(join(root, "src/components", dir)).filter((f) => f.endsWith(".tsx")).sort()) {
    const name = basename(file, ".tsx");
    const content = read(`src/components/${dir}/${file}`);
    items.push({
      name,
      type,
      title: name,
      description: describe(content),
      ...analyse(content),
      files: [
        {
          path: `src/components/${dir}/${file}`,
          type,
          ...(dir === "patterns" ? { target: `~/src/components/patterns/${file}` } : {}),
          content,
        },
      ],
    });
  }
}

items.push({
  name: "prb-rules",
  type: "registry:file",
  title: "PRB POS rules for Claude Code",
  description: "The design system's non-negotiables, as a Claude Code rule.",
  files: [{ path: "rules/prb-ds.md", type: "registry:file", target: "~/.claude/rules/prb-ds.md", content: read("rules/prb-ds.md") }],
});

items.push({
  name: "all",
  type: "registry:block",
  title: "Everything",
  description: "The theme, helpers, every component and pattern.",
  registryDependencies: items.filter((i) => i.name !== "prb-rules").map((i) => `@prb/${i.name}`),
  files: [],
});

for (const item of items) {
  writeFileSync(
    join(out, `${item.name}.json`),
    JSON.stringify({ $schema: "https://ui.shadcn.com/schema/registry-item.json", ...item }, null, 2),
  );
}
const index = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "prb",
  items: items.map(({ files, ...rest }) => ({ ...rest, files: files.map(({ content, ...f }) => f) })),
};
writeFileSync(join(out, "registry.json"), JSON.stringify(index, null, 2));
console.log(`registry: ${items.length} items → public/r/`);
