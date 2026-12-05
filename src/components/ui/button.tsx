import { isValidElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import { Button as BaseButton } from "@base-ui/react/button";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "plain"
  | "destructive";
export type ButtonSize = "default" | "compact" | "icon" | "icon-compact";

/*
 * The button keeps the original console's look — borders, the raised bevel —
 * on the DS colours, with 14px text, by decision. Only its radius follows the
 * DS: 12px, the same as the input fields. Filled buttons (primary,
 * destructive) have a transparent border, so the fill runs to the edge: in
 * dark, border-brand and border-error are lighter than the fill and would
 * draw an outline round it.
 */
const base =
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 border font-sans font-medium whitespace-nowrap transition-control outline-none select-none focus-visible:focus-ring data-disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-brand text-light hover:bg-brand-dark active:bg-brand-dark data-disabled:border-disable data-disabled:bg-disable data-disabled:text-disable",
  secondary:
    "border-neutral bg-neutral-100 text-dark hover:bg-neutral-100 active:bg-neutral-100 data-disabled:border-disable data-disabled:bg-disable data-disabled:text-disable data-popup-open:bg-neutral-100",
  outline:
    "border-neutral bg-light text-brand hover:border-brand hover:bg-brand-hover active:border-brand-dark active:bg-brand-light active:text-brand-dark data-disabled:border-disable data-disabled:bg-light data-disabled:text-disable",
  ghost:
    "border-transparent bg-transparent text-brand hover:bg-brand-pressed active:bg-brand-light active:text-brand-dark data-disabled:bg-transparent data-disabled:text-disable",
  plain:
    "border-neutral bg-light text-dark hover:bg-neutral-50 active:bg-neutral-100 data-disabled:border-disable data-disabled:bg-light data-disabled:text-disable",
  destructive:
    "border-transparent bg-error text-light hover:bg-error-hover data-disabled:border-disable data-disabled:bg-disable data-disabled:text-disable",
};

const sizes: Record<ButtonSize, string> = {
  default:
    "h-10 rounded-xl px-4 py-2 text-sm leading-[1.25] has-[[data-slot=button-arrow]]:pr-2 has-[[data-slot=button-arrow]]:pl-3",
  compact: "h-8 rounded-xl px-3 text-sm leading-[1.25]",
  // An icon alone is a square at the same heights: 40 anywhere, 32 only in a
  // table row. Give it an aria-label.
  icon: "size-10 rounded-xl p-0 text-sm",
  "icon-compact": "size-8 rounded-xl p-0 text-sm",
};

/** The raised look only applies at the full (40px) sizes. */
const bevels: Partial<Record<ButtonVariant, string>> = {
  primary:
    "bevel-primary text-shadow-button hover:shadow-flat active:bevel-primary-active data-disabled:shadow-flat data-disabled:text-shadow-none",
  secondary:
    "bevel-secondary hover:shadow-flat active:shadow-flat data-disabled:shadow-flat data-popup-open:shadow-flat",
  outline:
    "bevel-outline hover:shadow-flat active:bevel-outline-active data-disabled:shadow-flat",
  destructive:
    "bevel-destructive text-shadow-destructive hover:shadow-flat data-disabled:shadow-flat data-disabled:text-shadow-none",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "default",
  className?: string,
) {
  return cn(
    base,
    variants[variant],
    sizes[size],
    (size === "default" || size === "icon") && bevels[variant],
    className,
  );
}

export type ButtonProps = React.ComponentProps<typeof BaseButton> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  className,
  variant = "primary",
  size = "default",
  render,
  nativeButton,
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      render={render}
      // A link styled as a button (render={<a href>}) is not a native button.
      nativeButton={
        nativeButton ??
        !(isValidElement(render) && typeof render.type === "string" && render.type !== "button")
      }
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={buttonClasses(
        variant,
        size,
        typeof className === "string" ? className : undefined,
      )}
      {...props}
    />
  );
}

export { useRender };
