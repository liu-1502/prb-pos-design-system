import { cn } from "@/lib/utils";

export function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "w-full min-w-0 resize-y rounded-xl border border-neutral bg-light px-3 py-2 font-sans text-sm leading-6 font-normal text-dark transition-control outline-none placeholder:text-neutral hover:border-neutral-hover focus-visible:border-brand disabled:cursor-not-allowed disabled:resize-none disabled:border-disable disabled:bg-neutral-50 disabled:text-disable aria-invalid:border-error",
        className,
      )}
      {...props}
    />
  );
}
