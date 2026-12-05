import { ArrowLeftIcon, ArrowRightIcon, MenuIcon, MoonIcon, SunIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toast";
import { Tooltip, TooltipProvider } from "@/components/ui/tooltip";
import { REPO_URL } from "./kit";
import { DocSearch, SearchButton, SearchField, revealAnchor } from "./search";
import { RouterProvider } from "@/lib/router";
import { cn } from "@/lib/utils";
import { LangContext, LangSwitch, type Lang } from "./i18n";
import { ALL_ITEMS, NAV } from "./nav";
import { PAGES } from "./pages";

/** GitHub's mark (Octicons, MIT): a brand logo, like the flags, not an icon. */
function GitHubMark() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" className="fill-current">
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}

/** Hash routing, so the site works from any static host and as a file. */
function usePath() {
  const read = () => window.location.hash.replace(/^#/, "").split("#")[0] || "/";
  // A second fragment is a section on the page: #/button#variants.
  const anchor = () => decodeURIComponent(window.location.hash.replace(/^#/, "").split("#")[1] ?? "");
  const [path, setPath] = useState(read);
  useEffect(() => {
    const on = () => {
      setPath(read());
      if (anchor()) revealAnchor(anchor());
      else window.scrollTo(0, 0);
    };
    if (anchor()) revealAnchor(anchor());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return path;
}

/** A preference kept in localStorage. */
function useStored<T extends string>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => (localStorage.getItem(key) as T | null) ?? initial);
  useEffect(() => localStorage.setItem(key, value), [key, value]);
  return [value, setValue] as const;
}

const router = {
  Link: (props: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a {...props} href={props.href.startsWith("#") ? props.href : `#${props.href}`} />
  ),
  useNavigate: () => (href: string) => {
    window.location.hash = href;
  },
};

export function App() {
  const path = usePath();
  const [open, setOpen] = useState(false); // phone/tablet drawer
  const [searching, setSearching] = useState(false);
  const openSearch = () => {
    setOpen(false);
    setSearching(true);
  };
  const [lang, setLang] = useStored<Lang>("prb-ds-lang", "en");
  const [theme, setTheme] = useStored<"light" | "dark">("prb-ds-theme", "light");
  const Page = PAGES[path] ?? PAGES["/"];
  const item = ALL_ITEMS.find((i) => i.path === path);
  const t = <T,>(en: T, vi: T) => (lang === "en" ? en : vi);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    document.title = item && path !== "/" ? `${item.label[lang]} · PRB POS Design System` : "PRB POS Design System";
    setOpen(false);
  }, [path, item, lang]);

  const navLink = (i: (typeof ALL_ITEMS)[number]) => {
    const active = i.path === path;
    const Icon = i.icon;
    return (
      <a
        href={`#${i.path}`}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group flex h-9 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-control outline-none focus-visible:focus-ring",
          active ? "bg-brand-pressed text-brand" : "text-nav hover:bg-neutral-100 hover:text-dark",
        )}
      >
        <Icon
          size={18}
          aria-hidden="true"
          className={cn("shrink-0 transition-control", active ? "text-icon-brand" : "text-icon-neutral group-hover:text-icon-dark")}
        />
        <span className="truncate">{i.label[lang]}</span>
      </a>
    );
  };

  return (
    <LangContext.Provider value={lang}>
      <RouterProvider value={router}>
        <TooltipProvider>
          <div className="min-h-dvh bg-light text-dark">
            {/* Keyboard users skip the header and the 30-odd menu links. A hash
                link would change the route, so it moves focus by hand. */}
            <a
              href="#content"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("content")?.focus();
              }}
              className={buttonClasses("outline", "default", "fixed top-2 left-2 z-50 -translate-y-[200%] focus-visible:translate-y-0")}
            >
              {t("Skip to content", "Đến nội dung chính")}
            </a>
            <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-neutral bg-light px-4">
              <Button
                variant="plain"
                size="icon"
                className="lg:hidden"
                aria-label={open ? t("Close navigation", "Đóng menu") : t("Open navigation", "Mở menu")}
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
              >
                {open ? <XIcon size={18} /> : <MenuIcon size={18} />}
              </Button>
              <a href="#/" aria-label="PRB POS Design System" className="min-w-0 truncate rounded-lg text-md font-semibold text-dark outline-none focus-visible:focus-ring">
                <span className="sm:hidden">PRB POS</span>
                <span className="max-sm:hidden">PRB POS Design System</span>
              </a>
              <Badge size="sm" variant="neutral" className="max-sm:hidden">v0.2.0</Badge>
              <div className="ml-auto flex items-center gap-2">
                <SearchButton onOpen={openSearch} className="lg:hidden" />
                <LangSwitch value={lang} onChange={setLang} />
                {/* A real link (not Button render={<a>}, which reads as a button). */}
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonClasses("plain", "default", "gap-2 px-3 max-sm:hidden")}
                >
                  <GitHubMark />
                  GitHub
                  <span className="sr-only">{t("(opens in a new tab)", "(mở tab mới)")}</span>
                </a>
                <Tooltip content={theme === "dark" ? t("Light mode", "Chế độ sáng") : t("Dark mode", "Chế độ tối")}>
                  <Button
                    variant="plain"
                    size="icon"
                    aria-label={theme === "dark" ? t("Switch to light mode", "Chuyển sang chế độ sáng") : t("Switch to dark mode", "Chuyển sang chế độ tối")}
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  >
                    {theme === "dark" ? <SunIcon size={18} aria-hidden="true" /> : <MoonIcon size={18} aria-hidden="true" />}
                  </Button>
                </Tooltip>
              </div>
            </header>
            <div className="flex">
              {/* Phone/tablet: a drawer. Desktop: a fixed sidebar. */}
              {open && (
                <div aria-hidden="true" className="fixed inset-0 top-14 z-10 bg-overlay-dark lg:hidden" onClick={() => setOpen(false)} />
              )}
              <nav
                aria-label="Docs"
                className={cn(
                  "no-scrollbar fixed top-14 bottom-0 z-20 w-64 shrink-0 overflow-y-auto border-r border-neutral bg-light px-3 pb-4 lg:sticky lg:block lg:h-[calc(100dvh-56px)]",
                  open ? "block" : "hidden",
                )}
              >
                <div className="sticky top-0 z-10 -mx-3 bg-light px-3 pt-4 pb-4">
                  <SearchField onOpen={openSearch} />
                </div>
                {NAV.map((group) => (
                  <div key={group.label.en} className="mb-5">
                    <p className="px-3 pb-1 text-xs font-semibold tracking-wide text-neutral uppercase">{group.label[lang]}</p>
                    <ul className="flex flex-col gap-0.5">
                      {group.items.map((i) => (
                        <li key={i.path}>{navLink(i)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
              <main id="content" tabIndex={-1} className="min-w-0 flex-1 outline-none">
                <Page />
                <Pager path={path} lang={lang} />
              </main>
            </div>
            <DocSearch open={searching} onOpenChange={setSearching} />
            <Toaster />
          </div>
        </TooltipProvider>
      </RouterProvider>
    </LangContext.Provider>
  );
}

/** Previous and next page in menu order, at the foot of every page but the
    home page, whose cards already lead on (a lone Next there sat off to one side). */
function Pager({ path, lang }: { path: string; lang: Lang }) {
  const n = ALL_ITEMS.findIndex((i) => i.path === path);
  if (n <= 0) return null;
  const prev = ALL_ITEMS[n - 1];
  const next = ALL_ITEMS[n + 1];
  const t = <T,>(en: T, vi: T) => (lang === "en" ? en : vi);
  const card = "group flex flex-col gap-1 rounded-xl border border-neutral p-4 transition-control outline-none hover:border-brand hover:bg-brand-hover focus-visible:focus-ring";
  return (
    <nav aria-label={t("Previous and next page", "Trang trước và trang sau")} className="mx-auto grid w-full max-w-[880px] grid-cols-2 gap-3 px-6 pb-24 max-sm:px-4">
      {prev ? (
        <a href={`#${prev.path}`} rel="prev" className={card}>
          <span className="flex items-center gap-1 text-xs text-neutral">
            <ArrowLeftIcon size={16} aria-hidden="true" className="text-icon-neutral transition-transform group-hover:-translate-x-0.5 group-hover:text-icon-brand" />
            {t("Previous", "Trang trước")}
          </span>
          <span className="truncate text-sm font-semibold text-dark">{prev.label[lang]}</span>
        </a>
      ) : (
        <span />
      )}
      {next && (
        <a href={`#${next.path}`} rel="next" className={cn(card, "items-end text-right")}>
          <span className="flex items-center gap-1 text-xs text-neutral">
            {t("Next", "Trang sau")}
            <ArrowRightIcon size={16} aria-hidden="true" className="text-icon-neutral transition-transform group-hover:translate-x-0.5 group-hover:text-icon-brand" />
          </span>
          <span className="max-w-full truncate text-sm font-semibold text-dark">{next.label[lang]}</span>
        </a>
      )}
    </nav>
  );
}
