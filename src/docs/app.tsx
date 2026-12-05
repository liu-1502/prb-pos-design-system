import { MenuIcon, MoonIcon, SunIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toast";
import { Tooltip, TooltipProvider } from "@/components/ui/tooltip";
import { DocSearch, SearchButton, SearchField, revealAnchor } from "./search";
import { RouterProvider } from "@/lib/router";
import { cn } from "@/lib/utils";
import { LangContext, LangSwitch, type Lang } from "./i18n";
import { ALL_ITEMS, NAV } from "./nav";
import { PAGES } from "./pages";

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
          "flex h-9 items-center gap-3 rounded-lg px-3 text-sm transition-control outline-none focus-visible:focus-ring",
          active ? "bg-brand-pressed font-medium text-brand" : "text-nav hover:bg-neutral-100 hover:text-dark",
        )}
      >
        <Icon size={18} aria-hidden="true" className="shrink-0" />
        <span className="truncate">{i.label[lang]}</span>
      </a>
    );
  };

  return (
    <LangContext.Provider value={lang}>
      <RouterProvider value={router}>
        <TooltipProvider>
          <div className="min-h-dvh bg-light text-dark">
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
              <main className="min-w-0 flex-1">
                <Page />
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
