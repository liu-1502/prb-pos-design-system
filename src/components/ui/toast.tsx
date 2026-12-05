import {
  CircleCheckIcon,
  CircleXIcon,
  InfoIcon,
  TriangleAlertIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react";
import { Toaster as SonnerToaster, toast as sonner } from "sonner";
import { cn } from "@/lib/utils";

type ToastType = "success" | "error" | "warning" | "info";

const icons: Record<ToastType, { className: string; Icon: LucideIcon }> = {
  success: { className: "text-success", Icon: CircleCheckIcon },
  error: { className: "text-error", Icon: CircleXIcon },
  warning: { className: "text-warning", Icon: TriangleAlertIcon },
  info: { className: "text-informative", Icon: InfoIcon },
};

const SURFACE: Record<ToastType, string> = {
  success: "border-success bg-surface-success",
  error: "border-error bg-surface-error",
  warning: "border-warning bg-surface-warning",
  info: "border-informative bg-surface-informative",
};

function ToastIcon({ type }: { type: ToastType }) {
  const { className, Icon } = icons[type];
  return (
    <Icon
      data-slot="toast-icon"
      data-type={type}
      size={20}
      aria-hidden="true"
      // Filled, as the DS alert's icons are: the shape in the state's colour,
      // its mark knocked out in white. Level with the 24px title line.
      fill="currentColor"
      stroke="white"
      className={cn("mt-0.5 shrink-0", className)}
    />
  );
}

function ToastCard({
  type,
  title,
  description,
  closeLabel,
  onClose,
}: {
  type: ToastType;
  title: React.ReactNode;
  description: React.ReactNode;
  closeLabel: string;
  onClose: () => void;
}) {
  return (
    <div
      data-slot="toast"
      data-type={type}
      // 02_Whitelabel Base › alert, Size=md, Border=Yes: the state's surface
      // with a 1px rule in its colour, r12, padding 8, a 20px icon, 14/24
      // semibold title, 12/16 grey description, and no shadow, as the DS
      // alert has none. A white card sank into the page; the tinted one with
      // its coloured rule reads at a glance.
      className={cn(
        "flex w-(--width) max-w-full items-start gap-2 rounded-xl border p-2",
        SURFACE[type],
      )}
    >
      <ToastIcon type={type} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div
          data-slot="toast-title"
          className="font-sans text-sm leading-6 font-semibold text-dark"
        >
          {title}
        </div>
        {description == null ? null : (
          <div
            data-slot="toast-description"
            className="font-sans text-xs leading-4 text-neutral"
          >
            {description}
          </div>
        )}
      </div>
      <button
        type="button"
        data-slot="toast-close"
        aria-label={closeLabel}
        onClick={onClose}
        className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-xs text-neutral transition-control outline-none hover:bg-neutral-100 hover:text-dark focus-visible:focus-ring"
      >
        <XIcon size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

type ToastOptions = {
  description?: React.ReactNode;
  closeLabel?: string;
  duration?: number;
};

function show(type: ToastType, title: React.ReactNode, options?: ToastOptions) {
  return sonner.custom(
    (id) => (
      <ToastCard
        type={type}
        title={title}
        description={options?.description ?? null}
        closeLabel={options?.closeLabel ?? "Close"}
        onClose={() => sonner.dismiss(id)}
      />
    ),
    options?.duration == null ? {} : { duration: options.duration },
  );
}

export const toast = {
  success: (title: React.ReactNode, options?: ToastOptions) =>
    show("success", title, options),
  error: (title: React.ReactNode, options?: ToastOptions) =>
    show("error", title, options),
  warning: (title: React.ReactNode, options?: ToastOptions) =>
    show("warning", title, options),
  info: (title: React.ReactNode, options?: ToastOptions) =>
    show("info", title, options),
  dismiss: (id?: string | number) => sonner.dismiss(id),
};

export function Toaster({
  style,
  rightOffset = 24,
  ...props
}: React.ComponentProps<typeof SonnerToaster> & {
  /** Px from the right edge. Pass 12 + 380 + 16 while a 380px side panel
   * (the assistant) floats at the right, so toasts sit beside it. */
  rightOffset?: number;
}) {
  return (
    <SonnerToaster
      position="bottom-right"
      offset={{ bottom: 24, right: rightOffset }}
      gap={8}
      duration={4000}
      expand
      style={{ "--width": "380px", ...style } as React.CSSProperties}
      {...props}
    />
  );
}
