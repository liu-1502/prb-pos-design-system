# Decisions and deviations

This DS comes from the Figma file **02_Whitelabel Base**. Most tokens take that file's values as they are. The places below differ or add something; each is marked in `theme.css` with `(decision)` or `(derived)`.

## Settled

| Where | Original DS | PRB POS | Why |
|---|---|---|---|
| Brand colour | Blue (`#2570eb`, Blue/800, /950…) | Leaf: `#0b5144` / `#083e34`, tints `#eef4f0` / `#dcebe3` | The POS brand is green; Blue stays only for the informative state. |
| Input and button text | 16/24 | 14 | The console is dense; 16 is too big beside 14px tables. |
| Buttons | Flat | The console's raised bevel in light, flat in dark; the DS's 12 radius | HQ design decision. Flat in dark asked for by design on 05/12: the bevel read as a cartoon outline. |
| Text link | Blue/700, hover Blue/900 | Leaf 800, hover Leaf 950 | Follows the brand. |
| Dark mode | None | Yes, the `.dark` class (derived values, below) | Asked for by design on 05/12. Values await the DS owner's review. |
| Dropdown menu | No component in the DS | `Menu` on the DS popup surface (radius 12, `shadow-modal`) | |
| Assistant | None | A Leaf → gold `#d9a441` gradient, only on the assistant's own surfaces | Asked for by design on 02/12. |

## Derived: not in the DS, the console's value

| Token | Value | Used for |
|---|---|---|
| `bg-brand-pressed` (`leaf-100`) | `#e4f1ec` | Pressed / lightly selected |
| `border-neutral-hover` | `#d4d4d4` | Input border on hover |
| `text-nav` | `#525252` | Sidebar items |
| `shadow-toast` | 2 layers | Toast |
| `bg-switch-off`, `bg-knob` | overlay / white | Switch track off, knob (so dark can change them) |
| `text-calendar-title` | `#414651` | Month name in the calendar (the DS's own value, no token) |

## Dark mode (all derived)

The original DS has no dark values. Every value in the `.dark` block of `theme.css` is derived; how they were chosen and their contrast are on [Dark mode](#/dark-mode).

## Open: for the DS owner to decide

| Where | The DS says | The console uses | Effect |
|---|---|---|---|
| Number font | Space Grotesk | IBM Plex Mono | Dish codes, money in tables. Changing it changes column widths. |
| `text-sm` line height | 20 | 24 | Tables ~15% looser. This DS uses 24. |
| Grey hover | `bg_neutral_50` `#fafafa` | Menus use `#f5f5f5` | `#fafafa` is barely visible on white. |
| Disabled day in the calendar | Solid grey circle | As the DS | Looks heavier than a normal day. |
| Days outside the month | Same colour as the month's days | As the DS | Months are hard to tell apart. |
| Warning text on its fill | `text-warning` on `bg-surface-warning` 2.01:1 | As the DS | Below AA (4.5:1) for body text: warning text is hard to read. |
| Success text on its fill | `text-success` on `bg-surface-success` 3.25:1 | As the DS | Below AA. |
| Informative text on its fill | `text-informative` on `bg-surface-informative` 4.17:1 | As the DS | Just below AA. |
| Error text on its fill | `text-error` on `bg-surface-error` 4.22:1 | As the DS | Just below AA. The dark values all pass (see Dark mode › Contrast). |
| All dark values | None | Derived (see Dark mode) | Needs the DS owner's review before customers see it. |
