/* Docs search (⌘K): pages, the sections inside them, Markdown headings,
   component names a page imports, and semantic token classes. Matches EN and
   VI, with or without Vietnamese accents ("mau" finds "Màu"). */
import { CornerDownLeftIcon, HashIcon, HistoryIcon, SearchIcon, SearchXIcon, type LucideIcon } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input, InputGroup, InputPrefix } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { slug } from "./kit";
import { NAV, type Text } from "./nav";
import { useLang, useT, type Lang } from "./i18n";
import { semantics } from "./tokens";

type Kind = "page" | "section" | "token";
type Entry = {
  key: string;
  kind: Kind;
  path: string;
  /** Section anchor per language (its id follows the shown title). */
  anchor?: Text;
  title: Text;
  /** Where it lives: the page for a section or token, the nav group for a page. */
  parent: Text;
  icon: LucideIcon;
  /** Other words that find it: component names, CSS variables. */
  keys: string[];
  /** For a token: its CSS variable, drawn as a swatch. */
  swatch?: string;
};

/* ---------- matching ---------- */

/** Lower case, accents off, đ → d; one output character per input character,
    so a match's position can be marked in the original title. */
function fold(s: string): string[] {
  return Array.from(s.toLowerCase(), (ch) => (ch === "đ" ? "d" : ch.normalize("NFD")[0] ?? ch));
}
const folded = (s: string) => fold(s).join("");

type Hit = { entry: Entry; score: number; mark: [number, number] | null; via: string | null };

function score(entry: Entry, q: string, terms: string[], lang: Lang): Hit | null {
  const other: Lang = lang === "en" ? "vi" : "en";
  const cur = folded(entry.title[lang]);
  const alt = folded(entry.title[other]);
  const fields = [cur, alt, folded(entry.parent.en), folded(entry.parent.vi), ...entry.keys.map(folded)];
  if (!terms.every((t) => fields.some((f) => f.includes(t)))) return null;
  // The parent only narrows ("button variants"); it never finds on its own,
  // or "mau" would list every page under "Mẫu".
  const own = [cur, alt, ...entry.keys.map(folded)];
  if (!terms.some((t) => own.some((f) => f.includes(t)))) return null;

  const wordStart = (f: string) => new RegExp(`(^|[^\\p{L}\\p{N}])${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "u").test(f);
  let s = 20;
  let via: string | null = null;
  if (cur.startsWith(q)) s = 100;
  else if (wordStart(cur)) s = 80;
  else if (cur.includes(q)) s = 60;
  else if (entry.keys.some((k) => folded(k) === q)) (s = 75), (via = entry.keys.find((k) => folded(k) === q) ?? null);
  else if (alt.startsWith(q) || wordStart(alt)) (s = 55), (via = entry.title[other]);
  else if (alt.includes(q)) (s = 45), (via = entry.title[other]);
  else if (entry.keys.some((k) => folded(k).includes(q))) (s = 40), (via = entry.keys.find((k) => folded(k).includes(q)) ?? null);
  s += entry.kind === "page" ? 12 : entry.kind === "token" ? -4 : 0;
  s -= cur.length * 0.05;

  const at = cur.indexOf(q);
  return { entry, score: s, mark: at >= 0 ? [at, at + q.length] : null, via };
}

/* ---------- the index ---------- */

const PAGE_ENTRIES: Entry[] = NAV.flatMap((g) =>
  g.items.map((i) => ({ key: `p:${i.path}`, kind: "page" as const, path: i.path, title: i.label, parent: g.label, icon: i.icon, keys: [] })),
);
const pageOf = (path: string) => PAGE_ENTRIES.find((p) => p.path === path);

const strip = (md: string) => md.replace(/`|\*\*/g, "").trim();
const TITLE_RE = /<Section\s+(?:id="([^"]+)"\s+)?title=(?:\{t\(\s*"([^"]*)",\s*"([^"]*)"\s*\)\}|"([^"]*)")/g;

let built: Promise<Entry[]> | null = null;
/** Read the page sources and Markdown once, the first time search opens. */
function buildIndex(): Promise<Entry[]> {
  built ??= (async () => {
    const [pages, docs] = await Promise.all([
      Promise.all(Object.entries(import.meta.glob("./pages/*.ts*", { query: "?raw", import: "default" })).map(async ([f, load]) => [f, (await load()) as string] as const)),
      Promise.all(Object.entries(import.meta.glob("../../content/*/*.md", { query: "?raw", import: "default" })).map(async ([f, load]) => [f, (await load()) as string] as const)),
    ]);
    const routes = pages.find(([f]) => f.endsWith("/index.ts"))?.[1] ?? "";
    const pathOf = new Map([...routes.matchAll(/"(\/[^"]*)":\s*(\w+)/g)].map(([, path, fn]) => [fn, path]));
    const out: Entry[] = PAGE_ENTRIES.map((p) => ({ ...p, keys: [...p.keys] }));

    // Sections, page by page (each page is an exported function).
    for (const [file, src] of pages) {
      if (file.endsWith("/index.ts")) continue;
      const parts = src.split(/export function (\w+)\(/);
      for (let i = 1; i < parts.length; i += 2) {
        const path = pathOf.get(parts[i]);
        const page = path ? out.find((p) => p.path === path) : undefined;
        if (!page) continue;
        const body = parts[i + 1];
        // Component names the page imports, so "StatusBadge" finds Badge.
        for (const [, names] of body.matchAll(/imp\("([^"]+)"/g)) page.keys.push(...names.split(/,\s*/));
        for (const [, id, en, vi, plain] of body.matchAll(TITLE_RE)) {
          const title = { en: en ?? plain, vi: vi ?? plain };
          out.push({
            key: `s:${path}:${title.en}`,
            kind: "section",
            path: page.path,
            anchor: id ? { en: id, vi: id } : { en: slug(title.en), vi: slug(title.vi) },
            title,
            parent: page.title,
            icon: HashIcon,
            keys: [],
          });
        }
      }
    }

    // Markdown headings (## and ###), EN paired with VI by position.
    const heads = (md: string) => [...md.matchAll(/^#{2,3} (.+)$/gm)].map((m) => m[1]);
    const mdPath: Record<string, string> = { rules: "/rules", "ux-writing": "/ux-writing", decisions: "/decisions" };
    for (const [name, path] of Object.entries(mdPath)) {
      const en = heads(docs.find(([f]) => f.endsWith(`/en/${name}.md`))?.[1] ?? "");
      const vi = heads(docs.find(([f]) => f.endsWith(`/vi/${name}.md`))?.[1] ?? "");
      const page = pageOf(path);
      if (!page) continue;
      en.forEach((raw, n) => {
        const rawVi = vi.length === en.length ? vi[n] : raw;
        out.push({
          key: `m:${path}:${raw}`,
          kind: "section",
          path,
          anchor: { en: slug(raw), vi: slug(rawVi) },
          title: { en: strip(raw), vi: strip(rawVi) },
          parent: page.title,
          icon: HashIcon,
          keys: [],
        });
      });
    }

    // Token classes → the colour table.
    const colours = pageOf("/colors");
    if (colours)
      for (const s of semantics)
        if (s.className)
          out.push({
            key: `t:${s.className}`,
            kind: "token",
            path: "/colors",
            anchor: { en: slug("Semantic tokens"), vi: slug("Token ngữ nghĩa") },
            title: { en: s.className, vi: s.className },
            parent: colours.title,
            icon: HashIcon,
            keys: [s.variable],
            swatch: s.variable,
          });
    return out;
  })();
  return built;
}

/* ---------- going there ---------- */

/** Scroll to an anchor on the current page and flash its heading, once it has rendered. */
export function revealAnchor(anchor: string) {
  let tries = 0;
  const step = () => {
    const el = document.getElementById(anchor);
    if (!el) {
      if (++tries < 60) requestAnimationFrame(step);
      return;
    }
    el.scrollIntoView({ block: "start" });
    const head = el.matches("h2, h3") ? el : el.querySelector("h2, h3");
    if (!head) return;
    head.classList.remove("search-hit");
    void (head as HTMLElement).offsetWidth; // restart the flash
    head.classList.add("search-hit");
    window.setTimeout(() => head.classList.remove("search-hit"), 1600);
  };
  requestAnimationFrame(step);
}

function go(entry: Entry, lang: Lang) {
  const anchor = entry.anchor?.[lang];
  const hash = anchor ? `#${entry.path}#${encodeURIComponent(anchor)}` : `#${entry.path}`;
  if (window.location.hash === hash) {
    if (anchor) revealAnchor(anchor);
    else window.scrollTo(0, 0);
  } else window.location.hash = hash;
}

const RECENT_KEY = "prb-ds-recent";
const readRecent = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
  } catch {
    return [];
  }
};
const pushRecent = (key: string) =>
  localStorage.setItem(RECENT_KEY, JSON.stringify([key, ...readRecent().filter((k) => k !== key)].slice(0, 5)));

const SUGGESTED = ["/install", "/rules", "/colors", "/button", "/table"];
const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

function Kbd({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <kbd className={cn("inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-neutral bg-light px-1 font-sans text-xs text-neutral", className)}>
      {children}
    </kbd>
  );
}

/* ---------- the UI ---------- */

/** The sidebar's search field: opens the dialog. */
export function SearchField({ onOpen }: { onOpen: () => void }) {
  const t = useT();
  return (
    <Button
      variant="plain"
      className="w-full justify-start gap-2 px-3 font-normal text-neutral"
      aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
      onClick={onOpen}
    >
      <SearchIcon size={16} aria-hidden="true" />
      <span className="flex-1 text-left">{t("Search docs", "Tìm trong tài liệu")}</span>
      <Kbd className="max-lg:hidden">{isMac ? "⌘K" : "Ctrl K"}</Kbd>
    </Button>
  );
}

/** Phone and tablet: search from the header, without opening the menu. */
export function SearchButton({ onOpen, className }: { onOpen: () => void; className?: string }) {
  const t = useT();
  return (
    <Button variant="plain" size="icon" className={className} aria-label={t("Search docs", "Tìm trong tài liệu")} onClick={onOpen}>
      <SearchIcon size={18} aria-hidden="true" />
    </Button>
  );
}

/** The search dialog and its shortcuts; render once. */
export function DocSearch({ open, onOpenChange: setOpen }: { open: boolean; onOpenChange: React.Dispatch<React.SetStateAction<boolean>> }) {
  const t = useT();
  const lang = useLang();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<Entry[]>(PAGE_ENTRIES);
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  // ⌘K / Ctrl K anywhere; "/" when not typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (!open) return;
    let live = true;
    void buildIndex().then((all) => live && setIndex(all));
    return () => {
      live = false;
    };
  }, [open]);

  const q = folded(query.trim().replace(/\s+/g, " "));
  const { groups, flat } = useMemo(() => {
    const byKey = new Map(index.map((e) => [e.key, e]));
    if (!q) {
      const recent = readRecent().map((k) => byKey.get(k)).filter((e): e is Entry => !!e);
      const suggested = SUGGESTED.map((p) => byKey.get(`p:${p}`)).filter((e): e is Entry => !!e && !recent.includes(e));
      const g = [
        { label: t("Recent", "Gần đây"), hits: recent.map((entry) => ({ entry, score: 0, mark: null, via: null })), recent: true },
        { label: t("Suggested", "Gợi ý"), hits: suggested.map((entry) => ({ entry, score: 0, mark: null, via: null })), recent: false },
      ].filter((x) => x.hits.length);
      return { groups: g, flat: g.flatMap((x) => x.hits) };
    }
    const terms = q.split(" ");
    const hits = index
      .map((e) => score(e, q, terms, lang))
      .filter((h): h is Hit => !!h)
      .sort((a, b) => b.score - a.score)
      .slice(0, 24);
    return { groups: [{ label: t("Results", "Kết quả"), hits, recent: false }], flat: hits };
  }, [index, q, lang, t]);

  useEffect(() => setActive(0), [q, open]);
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const choose = (hit: Hit | undefined) => {
    if (!hit) return;
    pushRecent(hit.entry.key);
    setOpen(false);
    setQuery("");
    go(hit.entry, lang);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!flat.length) return;
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + flat.length) % flat.length);
    } else if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      choose(flat[active]);
    }
  };

  let n = -1;

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={(o) => {
          setOpen(o);
          if (!o) setQuery("");
        }}
      >
        <DialogContent
          initialFocus={inputRef}
          className="top-3 w-[640px] max-w-[calc(100vw-24px)] translate-y-0 data-ending-style:translate-y-2 data-starting-style:translate-y-2 sm:top-[12vh] sm:max-h-[min(640px,76vh)]"
        >
          <BaseDialog.Title className="sr-only">{t("Search docs", "Tìm trong tài liệu")}</BaseDialog.Title>
          <div className="flex shrink-0 items-center gap-2 border-b border-neutral p-3">
            <InputGroup>
              <InputPrefix>
                <SearchIcon aria-hidden="true" />
              </InputPrefix>
              <Input
                ref={inputRef}
                type="search"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={flat[active] ? `${listId}-${active}` : undefined}
                autoComplete="off"
                spellCheck={false}
                placeholder={t("Pages, sections, components, classes…", "Trang, mục, component, class…")}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
              />
            </InputGroup>
            <BaseDialog.Close render={<Button variant="plain" className="shrink-0 sm:hidden" />}>{t("Cancel", "Hủy")}</BaseDialog.Close>
          </div>

          <div ref={listRef} id={listId} role="listbox" aria-label={t("Results", "Kết quả")} className="min-h-0 flex-1 overflow-y-auto p-2">
            {flat.length === 0 ? (
              <div className="flex flex-col items-center gap-1 px-6 py-10 text-center">
                <SearchXIcon size={20} className="mb-1 text-icon-neutral" aria-hidden="true" />
                <p className="text-sm font-medium text-dark">
                  {t("No results for", "Không có kết quả cho")} “{query.trim()}”
                </p>
                <p className="text-sm text-neutral">
                  {t(
                    "Try a component (Button), a class (text-brand), or Vietnamese without accents (mau).",
                    "Thử tên component (Button), class (text-brand), hoặc tiếng Việt không dấu (mau).",
                  )}
                </p>
              </div>
            ) : (
              groups.map((g) => (
                <div key={g.label} role="group" aria-label={g.label} className="mb-1 last:mb-0">
                  <p className="px-3 pt-2 pb-1 text-xs font-semibold tracking-wide text-neutral uppercase">{g.label}</p>
                  {g.hits.map((hit) => {
                    n += 1;
                    const i = n;
                    const e = hit.entry;
                    const Icon = g.recent ? HistoryIcon : e.icon;
                    const title = Array.from(e.title[lang]);
                    const sub = [e.parent[lang], hit.via].filter(Boolean).join(" · ");
                    return (
                      <div
                        key={e.key}
                        id={`${listId}-${i}`}
                        data-index={i}
                        role="option"
                        aria-selected={i === active}
                        onMouseMove={() => i !== active && setActive(i)}
                        onClick={() => choose(hit)}
                        className={cn(
                          "flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 py-1.5",
                          i === active ? "bg-neutral-100" : "",
                        )}
                      >
                        <span className="grid size-7 shrink-0 place-items-center rounded-md border border-neutral bg-light text-icon-neutral">
                          {e.swatch ? (
                            <span className="size-3.5 rounded-full border border-neutral" style={{ background: `var(${e.swatch})` }} />
                          ) : (
                            <Icon size={16} aria-hidden="true" />
                          )}
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span className={cn("truncate text-sm text-dark", e.kind === "token" && "font-mono")}>
                            {hit.mark ? (
                              <>
                                {title.slice(0, hit.mark[0]).join("")}
                                <mark className="bg-transparent font-semibold text-brand">{title.slice(hit.mark[0], hit.mark[1]).join("")}</mark>
                                {title.slice(hit.mark[1]).join("")}
                              </>
                            ) : (
                              e.title[lang]
                            )}
                          </span>
                          <span className="truncate text-xs text-neutral">{sub}</span>
                        </span>
                        {i === active && <CornerDownLeftIcon size={16} className="shrink-0 text-icon-neutral max-md:hidden" aria-hidden="true" />}
                      </div>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          <div className="flex shrink-0 items-center gap-4 border-t border-neutral px-4 py-2.5 text-xs text-neutral max-md:hidden">
            <span className="flex items-center gap-1.5">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd>
              {t("to move", "để di chuyển")}
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>↵</Kbd>
              {t("to open", "để mở")}
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>Esc</Kbd>
              {t("to close", "để đóng")}
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
