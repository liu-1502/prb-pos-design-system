---
name: prb-pos-ds
description: PRB POS Design System (React 19, Tailwind v4, Base UI, mặc định light, có dark mode; nguồn Figma 02_Whitelabel Base, màu thương hiệu xanh Leaf) và quy tắc UX writing tiếng Anh của PRB POS. Dùng skill này khi dựng, gen, sửa hay review UI cho PRB POS (console HQ admin, màn till), chọn component (Button, Field, Input, Select, DatePicker, Checkbox, Switch, Tabs, Badge, Dialog, ConfirmDialog, Menu, Tooltip, Toast, Table, FilterBar, PageHeader, EmptyState, Setup page), chọn token màu, cỡ chữ, bo góc, và khi viết chữ trên giao diện (nút, nhãn, lỗi, toast, empty state, xác nhận). Dùng cả khi người dùng chỉ nói "làm màn", "gen UI", "dựng trang", "prototype", "viết copy", "thông báo lỗi", "PRB DS", "POS DS".
---

# PRB POS Design System

Hai phần: **Design System** (token, component, mẫu, cây chọn component) và **UX writing** (chữ trên UI bằng tiếng Anh).

## Quy trình

1. **Đọc `references/rules.md` trước tiên**: tám điều không thương lượng và cây chọn component theo tình huống. Áp dụng nguyên văn; không đổi sang component khác vì tiện hơn.
2. Lấy màu, cỡ chữ, bo góc, bóng từ `references/tokens.md`. Chỉ dùng class ngữ nghĩa có trong file đó.
3. Tra `references/components.md` để biết import, props và ví dụ của từng component, mẫu.
4. Mọi chữ trên UI theo `references/ux-writing.md`.
5. Gặp chỗ DS khác Figma hoặc câu hỏi còn mở: `references/decisions.md`. Không tự quyết thay chủ DS; nêu ra.
6. Cài vào dự án mới: `references/install.md`.
7. Dựng xong, tự kiểm:
   - Không có mã màu, `text-[#…]`, `gray-*`, `text-2xl`, `dark:` trong code mới. Dark mode do token lo.
   - Mỗi vùng tối đa một `Button` primary; nút là động từ.
   - Ô nhập nằm trong `Field` (nhãn, hint, lỗi); lỗi nói cách sửa; ô không bắt buộc có hint “Optional. …”.
   - Tiền, ngày, số đi qua `@/lib/format`.
   - Danh sách có đủ ba trạng thái: `LoadingRows`, `ErrorState`, `EmptyState`.
   - Mọi phần tử bấm được có `focus-visible:focus-ring`, vùng chạm ≥ 40px.

## Không thương lượng

- Token, không hardcode màu. Thiếu token thì nói rõ, không bịa.
- Dùng component của DS; không dựng lại `<button>`, `<select>`, `<input type="date">` trần.
- Mặc định light; dark là class `.dark` trên `<html>`, mọi token đã có giá trị dark. Không viết `dark:` trong component; thiếu màu thì thêm token.
- Chữ UI tiếng Anh, sentence case.
- Lỗi của ô ở dưới ô (`Field error`), không vào toast.
- Không `shadcn add --overwrite` đè component dự án đã chỉnh mà không hỏi.

## Cài component

```bash
npx shadcn@latest add @prb/all        # registry: https://liu-1502.github.io/prb-pos-design-system/r/{name}.json, khai báo trong components.json
npx shadcn@latest add @prb/prb-rules  # rule cho Claude Code → .claude/rules/prb-ds.md
```

## Bảo trì (cho chủ DS)

`references/tokens.md` và `references/components.md` được sinh bằng `npm run skill` từ `src/styles/theme.css` và mã nguồn component; `rules.md`, `ux-writing.md`, `decisions.md`, `install.md` chép từ `content/vi/` và `HUONG-DAN-CAI-DAT.md`. Không sửa tay trong skill; sửa nguồn rồi chạy lại `npm run skill` (cũng chạy trong `npm run build`).
