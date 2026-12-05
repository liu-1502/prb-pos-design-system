import { MenuIcon, MoonIcon, PanelLeftCloseIcon, PanelLeftOpenIcon, SunIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toast";
import { Tooltip, TooltipProvider } from "@/components/ui/tooltip";
import { RouterProvider } from "@/lib/router";
import { cn } from "@/lib/utils";
import { LangContext, LangSwitch, type Lang } from "./i18n";
import { ALL_ITEMS, NAV } from "./nav";
import { PAGES } from "./pages";

/** Hash routing, so the site works from any static host and as a file. */
function usePath() {
  const read = () => window.location.hash.replace(/^#/, "").split("#")[0] || "/";
  const [path, setPath] = useState(read);
  useEffect(() => {
    const on = () => {
      setPath(read());
      window.scrollTo(0, 0);
    };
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
  const [lang, setLang] = useStored<Lang>("prb-ds-lang", "en");
  const [theme, setTheme] = useStored<"light" | "dark">("prb-ds-theme", "light");
  const [rail, setRail] = useStored<"expanded" | "collapsed">("prb-ds-nav", "expanded");
  const collapsed = rail === "collapsed";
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

  const navLink = (i: (typeof ALL_ITEMS)[number], iconOnly: boolean) => {
    const active = i.path === path;
    const Icon = i.icon;
    const link = (
      <a
        href={`#${i.path}`}
        aria-current={active ? "page" : undefined}
        aria-label={iconOnly ? i.label[lang] : undefined}
        className={cn(
          "flex h-9 items-center gap-3 rounded-lg text-sm transition-control outline-none focus-visible:focus-ring",
          iconOnly ? "w-10 justify-center" : "px-3",
          active ? "bg-brand-pressed font-medium text-brand" : "text-nav hover:bg-neutral-100 hover:text-dark",
        )}
      >
        <Icon size={18} aria-hidden="true" className="shrink-0" />
        {!iconOnly && <span className="truncate">{i.label[lang]}</span>}
      </a>
    );
    return iconOnly ? (
      <Tooltip content={i.label[lang]} side="right">
        {link}
      </Tooltip>
    ) : (
      link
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
                size="compact"
                className="lg:hidden"
                aria-label={open ? t("Close navigation", "Đóng menu") : t("Open navigation", "Mở menu")}
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
              >
                {open ? <XIcon size={18} /> : <MenuIcon size={18} />}
              </Button>
              <a href="#/" className="flex min-w-0 items-center gap-2 rounded-lg outline-none focus-visible:focus-ring">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand text-sm font-semibold text-light">P</span>
                <span className="truncate text-md font-semibold text-dark max-sm:hidden">PRB POS Design System</span>
              </a>
              <Badge size="sm" variant="neutral" className="max-sm:hidden">v0.2.0</Badge>
              <div className="ml-auto flex items-center gap-2">
                <LangSwitch value={lang} onChange={setLang} />
                <Tooltip content={theme === "dark" ? t("Light mode", "Chế độ sáng") : t("Dark mode", "Chế độ tối")}>
                  <Button
                    variant="plain"
                    size="compact"
                    aria-label={theme === "dark" ? t("Switch to light mode", "Chuyển sang chế độ sáng") : t("Switch to dark mode", "Chuyển sang chế độ tối")}
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  >
                    {theme === "dark" ? <SunIcon size={16} /> : <MoonIcon size={16} />}
                  </Button>
                </Tooltip>
              </div>
            </header>
            <div className="flex">
              {/* Phone/tablet: a drawer. Desktop: a sidebar that folds to an icon rail. */}
              {open && (
                <div aria-hidden="true" className="fixed inset-0 top-14 z-10 bg-overlay-dark lg:hidden" onClick={() => setOpen(false)} />
              )}
              <nav
                aria-label="Docs"
                className={cn(
                  "no-scrollbar fixed top-14 bottom-0 z-20 flex shrink-0 flex-col border-r border-neutral bg-light transition-[width] duration-200 ease-out lg:sticky lg:flex lg:h-[calc(100dvh-56px)]",
                  open ? "flex w-64" : "hidden",
                  collapsed ? "lg:w-16" : "lg:w-64",
                )}
              >
                <div className={cn("no-scrollbar flex-1 overflow-y-auto py-4", collapsed ? "px-3 lg:px-3" : "px-3")}>
                  {NAV.map((group, gi) => (
                    <div key={group.label.en} className="mb-5">
                      {/* Group names show when expanded; a hairline divides groups on the rail. */}
                      <p className={cn("px-3 pb-1 text-xs font-semibold tracking-wide text-neutral uppercase", collapsed && "lg:hidden")}>
                        {group.label[lang]}
                      </p>
                      {collapsed && gi > 0 && <div className="mx-2 mb-3 hidden h-px bg-line lg:block" />}
                      <ul className="flex flex-col gap-0.5">
                        {group.items.map((i) => (
                          <li key={i.path}>
                            <span className={cn(collapsed && "lg:hidden")}>{navLink(i, false)}</span>
                            {collapsed && <span className="hidden lg:block">{navLink(i, true)}</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="hidden border-t border-neutral p-3 lg:block">
                  <Tooltip content={collapsed ? t("Expand menu", "Mở rộng menu") : t("Collapse menu", "Thu gọn menu")} side="right">
                    <Button
                      variant="plain"
                      size="compact"
                      aria-expanded={!collapsed}
                      aria-label={collapsed ? t("Expand menu", "Mở rộng menu") : t("Collapse menu", "Thu gọn menu")}
                      className={cn(collapsed ? "w-10 px-0" : "w-full justify-start")}
                      onClick={() => setRail(collapsed ? "expanded" : "collapsed")}
                    >
                      {collapsed ? <PanelLeftOpenIcon size={16} /> : <PanelLeftCloseIcon size={16} />}
                      {!collapsed && t("Collapse", "Thu gọn")}
                    </Button>
                  </Tooltip>
                </div>
              </nav>
              <main className="min-w-0 flex-1">
                <Page />
              </main>
            </div>
            <Toaster />
          </div>
        </TooltipProvider>
      </RouterProvider>
    </LangContext.Provider>
  );
}
