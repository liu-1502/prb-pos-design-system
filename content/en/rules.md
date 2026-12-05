# Rules and component picker

Read this before building a screen. Every rule has a reason; when one doesn't fit the screen you're building, ask the DS owner rather than working around it.

## Seven non-negotiables

1. **Semantic classes only.** `text-dark`, `bg-brand`, `border-neutral`, `bg-surface-error`. No colour codes (`#0b5144`, `text-[#262626]`), no Tailwind palette (`text-gray-500` doesn't exist: the palette is off).
2. **Use the DS components** for everything the DS has: buttons, inputs, selects, date picking, checkboxes, switches, tabs, badges, dialogs, menus, tooltips, toasts, tables. Don't rebuild them from a bare `<button>` or `<select>`.
3. **Light is the default; dark is the `.dark` class on `<html>`.** Every token has a dark value, so components need no `dark:` classes. Don't write `dark:bg-…` in a component; if a colour is missing, add a token in `theme.css`.
4. **UI copy is English**, written by [UX writing](#/ux-writing): sentence case, buttons are verbs, errors say how to fix.
5. **Everything clickable has a focus ring** (`focus-visible:focus-ring`) and a 40px target at the default size (32px only for buttons in a table row, `size="compact"`).
6. **Money, dates and numbers go through `@/lib/format`.** `formatMoney("4.5")` → `RM 4.50`; `formatDate` → `3 Dec 2026`; time zone Asia/Kuala_Lumpur. Never build the string yourself.
7. **One object, one hue.** A warning state colours the whole object in warning; don't mix the brand with a status colour on one card.

## Picking a component

### Doing something

| Situation | Use | Notes |
|---|---|---|
| The main action of a screen or dialog (one) | `Button variant="primary"` | At most one primary per area. |
| A secondary action beside it (Cancel, Back) | `Button variant="plain"` | |
| A visible secondary action (Import CSV, Export) | `Button variant="outline"` | |
| An action in a filter bar, on grey | `Button variant="secondary"` | |
| A light command inside text or a card | `Button variant="ghost"` | |
| Delete, archive, revoke: can't be taken back | `Button variant="destructive"` inside `ConfirmDialog destructive` | The row button stays `RowAction kind="archive"`; only the confirm button in the dialog is red. |
| An action on a table row | `RowAction kind="…"` | Edit, Archive, Restore become a 32px icon square; the label is still read by screen readers. |
| Three or more actions on a row | `Menu` > `RowMenuTrigger` (⋯) > `MenuItem` | In a card the ⋯ sits top right. |
| Opening a whole page from a row | `useRowLink()` + `RowChevron` + a `ROW_LINK` link in the name cell | The row is clickable for the mouse; the real link serves keyboards. |

### Entering and choosing

| Situation | Use | Don't use |
|---|---|---|
| One line of text, a number, an email | `Field` + `Input` | a bare `<input>` |
| Money (RM) | `InputGroup` + `InputPrefix` RM + `Input inputMode="decimal"` | a number input with spinner arrows |
| A paragraph | `Field` + `Textarea` | |
| One value out of 2–7 that should all be visible | `SetupSegmented` (on a settings page), or `Tabs` if it swaps the content | |
| One value from a long list, or in a filter bar | `Select` | a page-long radio list |
| On/off that takes effect at once | `Switch` | Checkbox |
| Choosing before Save, or choosing several | `Checkbox` | Switch |
| A day, or a From/To range | `DatePicker` (a From/To pair passes `rangeStart`/`rangeEnd`) | the browser's `type="date"` |
| Searching a list | `SearchInput` in a `FilterBar` | |

### Telling the user

| Situation | Use |
|---|---|
| The result of an action that just finished (saved, archived) | `toast.success("{name} saved")` |
| An action failed but the user stays on the screen | `toast.error(…)` with what to do next |
| An error in one field | `Field error="…"` right under the field, never a toast |
| The state of a record (Active, Archived, Offline) | `StatusBadge tone="…"`, or `StatusDot` on a settings page |
| An empty list | `EmptyState` with a title and how to add the first one |
| Loading failed | `ErrorState title="Could not load …" onRetry` |
| A table is loading | `LoadingRows` |
| Explaining an icon without words | `Tooltip` |
| Asking before something irreversible | `ConfirmDialog` |

### Laying out

| Situation | Use |
|---|---|
| Page title, parent page, page actions | `PageHeader` |
| A list of records | `Table` (turns into cards when narrow) + `TablePagination` |
| Filtering a list | `FilterBar` > `SearchInput`, `Select`, `DatePicker` |
| A settings page with several groups | `SetupPage` > `SetupSection` > `SetupBlock` > `SetupRow` / `SetupField` |
| A titled block on an overview page | `Panel` |
| One summary figure | `StatTile` |
| Splitting one page into parts | `Tabs` (`variant="underline"` at page level, `segmented` inside a block) |
| A short create/edit form (≤ 6 fields) | `Dialog` > `DialogHeader` / `DialogBody` / `DialogFooter` |
| A long form, or one with several parts | A page of its own, not a dialog |

## Forms

- The label sits above the field and always shows; a placeholder only gives an example (`e.g. +60 12 345 6789`), never replaces the label.
- An optional field's hint starts with `Optional.` (`hint="Optional. Shown on the till."`); required fields have no asterisk.
- Validate on Save, then re-check each field as the user edits it. Focus the first field in error.
- Don't disable Save to say the form isn't valid: let the user press it and see the errors.
- The main button goes last, on the right: `[Cancel] [Save]`.

## Tables

- Money and number columns: right-aligned, `mono`. Date and time columns: `time`. Name cell: a `ROW_LINK` link.
- The action column has no visible header (give it screen-reader text).
- No horizontal scrolling: when the table doesn't fit, `Table` turns into cards; keep few columns so that happens rarely.
- 20 rows per page; counts use `formatCount(n, ["dish", "dishes"])`.

## Spacing and grid

- 4px steps. Inside a block: 8, 12, 16. Between blocks: 24. Page margin: 24 (tablet), 16 (phone).
- Radius: inputs, buttons, popups, tables 12 (`rounded-xl`); settings blocks 16 (`rounded-2xl`); badges, menu items 8 (`rounded-lg`).
- Shadow: only popups, dialogs, tooltips (`shadow-modal`) and toasts (`shadow-toast`). Cards and tables use a border, not a shadow.
