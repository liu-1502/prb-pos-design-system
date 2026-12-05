# PRB POS Design System

Design system for PRB POS (HQ console and till): React 19, Tailwind CSS v4, Base UI, light theme. Source of truth: Figma **02_Whitelabel Base**, with the POS brand green (Leaf) in place of the DS blue. Built from the running HQ admin console.

- `src/styles/theme.css` — every token; the only place a colour, size or shadow value is written.
- `src/components/ui`, `src/components/patterns` — components.
- `content/` — rules, UX writing, decisions (read by the docs site and the Claude skill).
- `scripts/` — registry and skill builders.
- `src/docs/` — the docs site, built with the design system itself.

```bash
npm install
npm run dev     # docs at http://localhost:5173
npm run build   # public/r/*.json (shadcn registry) + public/prb-pos-ds.skill + dist/
```

Hướng dẫn cài cho dev (tiếng Việt): [HUONG-DAN-CAI-DAT.md](HUONG-DAN-CAI-DAT.md).
