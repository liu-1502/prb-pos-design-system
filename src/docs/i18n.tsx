/* The docs speak English (default) and Vietnamese. UI copy in the demos stays
   English in both: that is the product's language. */
import { createContext, useContext, useId } from "react";
import { cn } from "@/lib/utils";

export type Lang = "en" | "vi";
export const LangContext = createContext<Lang>("en");
export const useLang = () => useContext(LangContext);

/** t(english, vietnamese): picks by the current language. */
export function useT() {
  const lang = useLang();
  return <T,>(en: T, vi: T): T => (lang === "en" ? en : vi);
}

/* Flags are pictures, not tokens: their colours are the flags' own. */
export function FlagGB({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={cn("rounded-[3px]", className)}>
      <clipPath id={`${id}s`}>
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <clipPath id={`${id}t`}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <g clipPath={`url(#${id}s)`}>
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}t)`} stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

export function FlagVN({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true" className={cn("rounded-[3px]", className)}>
      <rect width="30" height="20" fill="#DA251D" />
      <polygon
        fill="#FFFF00"
        points="15.00,4.00 16.35,8.15 20.71,8.15 17.18,10.71 18.53,14.85 15.00,12.29 11.47,14.85 12.82,10.71 9.29,8.15 13.65,8.15"
      />
    </svg>
  );
}

const LANGS: { value: Lang; label: string; name: string; Flag: typeof FlagVN }[] = [
  { value: "en", label: "EN", name: "English", Flag: FlagGB },
  { value: "vi", label: "VI", name: "Tiếng Việt", Flag: FlagVN },
];

/** EN | VI, each with its flag. A two-option segmented control. */
export function LangSwitch({ value, onChange }: { value: Lang; onChange: (lang: Lang) => void }) {
  return (
    <div role="group" aria-label="Language" className="inline-flex h-10 rounded-xl border border-neutral bg-neutral-50 p-0.5">
      {LANGS.map(({ value: v, label, name, Flag }) => (
        <button
          key={v}
          type="button"
          lang={v}
          aria-pressed={value === v}
          aria-label={name}
          title={name}
          onClick={() => onChange(v)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] px-2 text-xs font-semibold transition-control outline-none focus-visible:focus-ring",
            value === v ? "bg-light text-dark shadow-modal" : "text-neutral hover:text-dark",
          )}
        >
          <Flag className="h-3 w-[18px]" />
          {label}
        </button>
      ))}
    </div>
  );
}
