import {
  ArchiveIcon,
  ArchiveRestoreIcon,
  ChefHatIcon,
  EllipsisIcon,
  EyeIcon,
  HistoryIcon,
  MessagesSquareIcon,
  PauseIcon,
  PencilIcon,
  PlayIcon,
  Undo2Icon,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MenuTrigger } from "@/components/ui/menu";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

/**
 * A row's action in a table: the DS's stroked button (02_Whitelabel Base ›
 * button › Style=Outline: white, 1px #e5e5e5, dark text, brand-tint hover)
 * with an icon, so actions read as buttons and tell themselves apart at a
 * glance. (The DS's "Secondary" is a dark filled button, not this.)
 * - review: the one thing to do on the row, filled (primary);
 * - archive: the error colour across the whole button, as it can't be
 *   undone from the console;
 * - the rest neutral, each with its own icon.
 * Edit, Archive and Restore are an icon alone in a table (with the DS
 * tooltip);
 * View is an eye alone in a tablet's card; on a phone, where the actions
 * share a row of their own, every action keeps its word.
 */
export type RowActionKind =
  | "review"
  | "view"
  | "edit"
  | "archive"
  | "restore"
  | "history"
  | "conversation"
  | "pause"
  | "resume"
  | "recipes"
  | "undo";

const ICON: Record<RowActionKind, LucideIcon | null> = {
  review: null,
  view: EyeIcon,
  edit: PencilIcon,
  archive: ArchiveIcon,
  restore: ArchiveRestoreIcon,
  history: HistoryIcon,
  conversation: MessagesSquareIcon,
  pause: PauseIcon,
  resume: PlayIcon,
  recipes: ChefHatIcon,
  undo: Undo2Icon,
};

const LABEL: Record<RowActionKind, string> = {
  review: "Review",
  view: "View",
  edit: "Edit",
  archive: "Archive",
  restore: "Restore",
  history: "History",
  conversation: "Conversation",
  pause: "Pause",
  resume: "Resume",
  recipes: "Recipes",
  undo: "Undo",
};

/** Shown as an icon alone in a table: the icon says it, the tooltip names it. */
const ICON_ONLY: ReadonlySet<RowActionKind> = new Set(["edit", "archive", "restore"]);

export function RowAction({
  kind,
  label = LABEL[kind],
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "variant" | "size" | "children"> & {
  kind: RowActionKind;
  label?: string;
}) {
  const Icon = ICON[kind];
  // Edit, Archive and Restore are a 32px square icon in a table and in a
  // tablet's card; View is the eye alone in a tablet's card. On a phone,
  // where the actions share a row of their own, each keeps its word.
  const iconOnly = ICON_ONLY.has(kind);
  const iconOnlyInCards = kind === "view";
  const button = (
    <Button
      variant={kind === "review" ? "primary" : "plain"}
      size="compact"
      className={cn(
        "gap-1.5 px-2.5",
        kind !== "review" &&
          "hover:bg-brand-hover active:bg-brand-pressed data-popup-open:bg-brand-hover",
        kind === "archive" &&
          "border-error text-error hover:bg-surface-error active:bg-surface-error",
        iconOnly &&
          "size-8 px-0 max-sm:in-data-[layout=cards]:w-auto max-sm:in-data-[layout=cards]:px-2.5",
        iconOnlyInCards && "sm:in-data-[layout=cards]:size-8 sm:in-data-[layout=cards]:px-0",
        className,
      )}
      aria-label={iconOnly || iconOnlyInCards ? (props["aria-label"] ?? label) : props["aria-label"]}
      {...props}
    >
      {Icon !== null && <Icon size={16} aria-hidden="true" />}
      <span
        className={
          iconOnly
            ? "hidden max-sm:in-data-[layout=cards]:inline"
            : iconOnlyInCards
              ? "sm:in-data-[layout=cards]:hidden"
              : undefined
        }
      >
        {label}
      </span>
    </Button>
  );
  // An icon alone gets the DS tooltip with its name on hover and focus.
  return iconOnly ? <Tooltip content={label}>{button}</Tooltip> : button;
}

/**
 * A row's "more" menu (⋯), for three actions or more. Put it inside <Menu>,
 * then <MenuContent align="end">. In a card it sits icon-only at the top
 * right (components.css, [data-row-menu]).
 *
 *   <Menu>
 *     <RowMenuTrigger label={`Actions for ${row.name}`} />
 *     <MenuContent align="end"><MenuItem>Edit details</MenuItem></MenuContent>
 *   </Menu>
 */
export function RowMenuTrigger({
  label,
  className,
  ...props
}: Omit<React.ComponentProps<typeof MenuTrigger>, "children"> & { label: string }) {
  return (
    <MenuTrigger
      data-row-menu="true"
      aria-label={label}
      className={cn(
        "-my-1.5 inline-flex size-8 cursor-pointer items-center justify-center rounded-xl border border-neutral bg-light text-dark transition-control outline-none hover:bg-brand-hover focus-visible:focus-ring data-popup-open:bg-brand-hover",
        className,
      )}
      {...props}
    >
      <EllipsisIcon size={18} aria-hidden="true" />
    </MenuTrigger>
  );
}
