---
description: PRB POS Design System — dùng khi viết hoặc sửa UI (React, Tailwind) trong dự án này
globs: ["**/*.tsx", "**/*.css"]
---

# PRB POS Design System

UI của dự án dùng PRB POS Design System (Tailwind v4 + Base UI, mặc định light, có dark). Tài liệu đầy đủ: trang docs của DS; skill `prb-pos-ds` nếu đã cài.

- **Màu chỉ qua class ngữ nghĩa**: `text-dark`, `text-neutral`, `text-brand`, `bg-light`, `bg-neutral-50`, `bg-brand`, `bg-brand-hover`, `bg-surface-error`, `border-neutral`, `border-brand`, `text-icon-neutral`… Không mã màu, không `text-[#…]`, không palette Tailwind (`gray-*` đã tắt). Giá trị chỉ nằm trong `styles/prb/theme.css`.
- **Cỡ chữ**: `text-xs` 12/16, `text-sm` 14/24 (mặc định), `text-md` 16/24, `text-lg` 18/32, `text-xl`, `text-display-xs…2xl`. Không có `text-2xl`.
- **Dùng component có sẵn** (`@/components/ui/*`, `@/components/patterns/*`): Button, Field + Input/Textarea, Select, DatePicker, Checkbox, Switch, Tabs, Badge/StatusBadge, Dialog, ConfirmDialog, Menu, Tooltip, toast; PageHeader, Table, FilterBar, SearchInput, TablePagination, RowAction, RowMenuTrigger, EmptyState, ErrorState, LoadingRows, Setup*, Panel, StatTile. Không dựng lại bằng `<button>`, `<select>`, `type="date"`.
- **Button**: một `primary` mỗi vùng; `plain` cho Cancel; `outline` cho Import/Export; `destructive` chỉ trong ConfirmDialog. Nhãn là động từ.
- **Form**: nhãn luôn hiện; ô không bắt buộc ghi `hint="Optional. …"`; lỗi dưới ô qua `Field error`, nói cách sửa (`Enter a name.`); không disable Save để báo lỗi.
- **Tiền/ngày/số** qua `@/lib/format`: `formatMoney` → `RM 4.50`, `formatDate` → `3 Dec 2026`, `formatCount(n, ["dish", "dishes"])`.
- **Chữ UI tiếng Anh, sentence case**. Toast `{Name} saved` / `{Name} archived`; tải lỗi `Could not load {thing}.`; rỗng `No {things} yet` + cách tạo.
- **Focus**: mọi phần tử bấm được có `outline-none focus-visible:focus-ring`. Vùng chạm ≥ 40px (32px chỉ cho nút trong hàng bảng). Nút chỉ có icon thì vuông: `size="icon"` 40×40, `size="icon-compact"` 32×32.
- **Icon chỉ dùng Lucide** (`lucide-react`, nét 2px): cỡ 16 trong nút và bảng, 18 cho nút chỉ có icon và sidebar; icon đi kèm chữ thì `aria-hidden`. Không dùng bộ khác, không tự vẽ SVG.
- **Bo góc**: nút/ô/popup/bảng `rounded-xl`; khối cài đặt, dialog `rounded-2xl`. Bóng chỉ cho lớp nổi (`shadow-modal`, `shadow-toast`).
- **Dark mode = class `.dark` trên `<html>`**: mọi token đã có giá trị dark, nên không viết class `dark:` trong component; thiếu màu thì thêm token trong `theme.css`.
- Thấy DS thiếu thứ cần dùng: dừng lại hỏi, đừng tự chế token hay component mới.
