# UX writing

PRB POS speaks **English**. Its readers are HQ managers and outlet staff in Malaysia: busy, scanning, many of them not native English speakers. Write short, specific, everyday words.

## Five principles

1. **Sentence case everywhere.** `New dish`, `Archive category`, `Could not load the menu.` Not `New Dish`. Proper names keep their capitals: `PappaRich`, `GrabFood`.
2. **A button is a verb + object** saying exactly what will happen: `Save`, `Archive`, `Import CSV`, `Load counts`. Never `OK`, `Yes`, `Submit` or `Confirm` alone.
3. **Name what the user sees.** Toasts and dialogs name the record: `Nasi Lemak archived`, `Archive Nasi Lemak?`.
4. **Errors say how to fix, without blame.** `Enter a price above RM 0.` rather than `Invalid price`.
5. **One idea per sentence.** A second sentence only gives the consequence or what to do next.

## By place

| Place | Pattern | Example |
|---|---|---|
| Page title | Noun, plural for a list | `Menu`, `Staff`, `Audit log` |
| Create button | `New {thing}` | `New dish`, `New stock item` |
| Create / edit dialog title | `New {thing}` / `Edit {thing}` | `Edit modifier group` |
| Main dialog button | The verb of the action | `Save`, `Create`, `Archive` |
| Secondary dialog button | `Cancel` | |
| Field label | Noun, no colon | `Name`, `Price (dine-in)` |
| Placeholder | An example starting `e.g.`, or what search covers | `e.g. +60 12 345 6789`, `Search name or code` |
| Hint under a field | A full sentence with a full stop | `Optional. Shown on the till.` |
| Empty field error | `Enter a {thing}.` / `Choose a {thing}.` | `Enter a name.`, `Choose a category.` |
| Wrong value error | Say the right value | `Enter a whole number from 1 to 20.`, `Enter a valid email.` |
| Success toast | `{Name} {past participle}` | `Outlet saved`, `Nasi Lemak archived`, `Change undone` |
| Error toast | `Could not {verb} {thing}.` + what next | `Could not save the dish. Try again.` |
| Load error | `Could not load {thing}.` | `Could not load staff.` |
| Empty list (nothing yet) | Title `No {things} yet` + how to add | `No outlets yet` / `Add the first dish, or import a CSV.` |
| Filtered to nothing | `No {things} found` + how to widen | `No events found` / `Try another filter or outlet.` |
| Confirmation | Title is a question repeating the button; description says the consequence and whether it can be undone | `Archive Kopi O?` / `Cashiers can no longer pick it. Orders that already have it keep it. This cannot be undone from the console.` |
| In progress | -ing verb + `…` | `Loading outlets…`, `Adding…`, `Applying…` |

## Numbers, money, dates

- Money: `RM 4.50` (with a space, always 2 decimals). Use `formatMoney`.
- Date: `3 Dec 2026`; date and time: `3 Dec 2026, 2:05 pm` (Malaysia time). Today only needs the time: `formatTimeOrDateTime`. Use `formatDate`, `formatDateTime`.
- Counts: `1 dish`, `12 dishes`. Use `formatCount(n, ["dish", "dishes"])`. Zero gets a sentence of its own (`No dishes yet`), never `0 dishes`.
- Percent: `10%` with no space. Use `formatPercent(0.1)` (it takes a ratio, not 10).
- Curly quotes: `“New staff”`, `can’t`. The ellipsis is one character: `…`.

## One word for one thing

| Use | Not | Why |
|---|---|---|
| Archive / Restore | Delete / Remove (for records with history) | The record stays in old reports; Archive says so. |
| Outlet | Store, Branch, Shop | The PRD's word. |
| Till | POS, Register (for the device) | Register only in “register close”. |
| Dish | Item, Product (on the menu) | `Stock item` is an ingredient in stock. |
| Modifier group | Add-on, Option set | `Option` is one choice in a group. |
| Staff member | User, Employee | |
| Sign in / Sign out | Log in / Log out | |
| Could not | Failed to, Error: | Talk like a person, not a log. |

## Assistant (AI)

- Says `I`, calls the user `you`. Short sentences, no exclamations, no emoji.
- Every data change it proposes goes through a confirmation card whose button counts the changes: `Confirm 1 change`, `Confirm 3 changes`. `Undo` follows once applied. Never say “Done” before the user confirms.
- State the scope: `Price of Nasi Lemak at 12 outlets: RM 9.90 → RM 10.50.`
