import { cn } from "@/lib/utils";
import { formatPercent } from "@/lib/format";

export function StatTile({
  label,
  value,
  delta = null,
  hint = null,
  tone = "default",
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  delta?: number | null;
  hint?: React.ReactNode;
  tone?: "default" | "error";
}) {
  return (
    <div className="rounded-2xl border border-neutral bg-light p-4">
      <p className="text-sm text-neutral">{label}</p>
      <p
        className={cn(
          "mt-1.5 font-mono text-display-xs leading-8 font-semibold tracking-tight tabular-nums",
          tone === "error" ? "text-error" : "text-dark",
        )}
      >
        {value}
      </p>
      <div className="mt-1 flex items-center gap-2 text-xs">
        {delta !== null && (
          <span
            className={cn(
              "font-medium tabular-nums",
              delta > 0 && "text-success",
              delta < 0 && "text-error",
              delta === 0 && "text-neutral",
            )}
          >
            {formatPercent(delta, { signed: true })}
          </span>
        )}
        {hint !== null && (
          <span className={tone === "error" ? "text-error" : "text-neutral"}>
            {hint}
          </span>
        )}
      </div>
    </div>
  );
}
