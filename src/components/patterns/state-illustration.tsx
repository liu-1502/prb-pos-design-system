import { cn } from "@/lib/utils";

/*
 * The till's three state illustrations (prototypes/img/state-*.png), shown as
 * it shows them: 120px, pulled in at the top and bottom, over a centred
 * result — never in a toast or an inline alert. Decorative: the words beside
 * them carry the meaning.
 */
// Served from the app's public folder: copy public/img/state-*.png from the
// design system into your app's public/img.
const SRC = {
  success: `${import.meta.env.BASE_URL}img/state-success.png`,
  fail: `${import.meta.env.BASE_URL}img/state-fail.png`,
  warning: `${import.meta.env.BASE_URL}img/state-warning.png`,
} as const;

export type StateKind = keyof typeof SRC;

export function StateIllustration({
  kind,
  className,
}: {
  kind: StateKind;
  className?: string;
}) {
  return (
    <img
      src={SRC[kind]}
      alt=""
      aria-hidden="true"
      width={120}
      height={120}
      className={cn("-mt-3 -mb-2.5 block size-30 object-contain", className)}
    />
  );
}

/** A centred result: the illustration, a heading if any, the words, then actions. */
export function StateResult({
  kind,
  title = null,
  role = "status",
  children,
  actions = null,
}: {
  kind: StateKind;
  title?: React.ReactNode;
  role?: "status" | "alert";
  children: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <StateIllustration kind={kind} />
      <div role={role} className="flex flex-col items-center gap-1">
        {title !== null && (
          <p className="text-lg font-semibold text-dark">{title}</p>
        )}
        <div className="max-w-[48ch] text-sm text-neutral">{children}</div>
      </div>
      {actions !== null && (
        <div className="mt-2 flex flex-wrap justify-center gap-2">{actions}</div>
      )}
    </div>
  );
}
