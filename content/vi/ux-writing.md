# UX writing

Giao diện PRB POS viết bằng **tiếng Anh**. Người đọc là quản lý HQ và nhân viên cửa hàng ở Malaysia: bận, đọc lướt, nhiều người không nói tiếng Anh như tiếng mẹ đẻ. Viết ngắn, cụ thể, bằng từ thường ngày.

## Năm nguyên tắc

1. **Sentence case ở mọi nơi.** `New dish`, `Archive category`, `Could not load the menu.` Không viết `New Dish`. Tên riêng giữ hoa: `PappaRich`, `GrabFood`.
2. **Nút là động từ + đối tượng**, nói đúng việc sẽ xảy ra: `Save`, `Archive`, `Import CSV`, `Load counts`. Không dùng `OK`, `Yes`, `Submit`, `Confirm` một mình.
3. **Gọi đúng tên thứ người dùng thấy.** Toast và dialog nhắc tên bản ghi: `Nasi Lemak archived`, `Archive Nasi Lemak?`.
4. **Lỗi nói cách sửa, không đổ lỗi.** `Enter a price above RM 0.` thay vì `Invalid price`.
5. **Một ý một câu.** Câu thứ hai chỉ để nói hệ quả hoặc cách làm tiếp.

## Theo từng chỗ

| Chỗ | Mẫu | Ví dụ |
|---|---|---|
| Tiêu đề trang | Danh từ, số nhiều nếu là danh sách | `Menu`, `Staff`, `Audit log` |
| Nút tạo | `New {thing}` | `New dish`, `New stock item` |
| Tiêu đề dialog tạo / sửa | `New {thing}` / `Edit {thing}` | `Edit modifier group` |
| Nút chính trong dialog | Động từ của việc đó | `Save`, `Create`, `Archive` |
| Nút phụ trong dialog | `Cancel` | |
| Nhãn ô | Danh từ, không dấu hai chấm | `Name`, `Price (dine-in)` |
| Placeholder | Ví dụ bắt đầu bằng `e.g.` hoặc phạm vi tìm | `e.g. +60 12 345 6789`, `Search name or code` |
| Gợi ý dưới ô | Câu đầy đủ, có dấu chấm | `Optional. Shown on the till.` |
| Lỗi ô trống | `Enter a {thing}.` / `Choose a {thing}.` | `Enter a name.`, `Choose a category.` |
| Lỗi giá trị sai | Nói giá trị đúng | `Enter a whole number from 1 to 20.`, `Enter a valid email.` |
| Toast thành công | `{Name} {past participle}` | `Outlet saved`, `Nasi Lemak archived`, `Change undone` |
| Toast lỗi | `Could not {verb} {thing}.` + cách làm tiếp | `Could not save the dish. Try again.` |
| Tải lỗi | `Could not load {thing}.` | `Could not load staff.` |
| Danh sách rỗng (chưa có gì) | Tiêu đề `No {things} yet` + cách tạo | `No outlets yet` / `Add the first dish, or import a CSV.` |
| Lọc ra rỗng | `No {things} found` + cách nới lọc | `No events found` / `Try another filter or outlet.` |
| Hỏi xác nhận | Tiêu đề là câu hỏi lặp lại nút; mô tả nói hệ quả và có lấy lại được không | `Archive Kopi O?` / `Cashiers can no longer pick it. Orders that already have it keep it. This cannot be undone from the console.` |
| Đang xử lý | Động từ -ing + `…` | `Loading outlets…`, `Adding…`, `Applying…` |

## Số, tiền, ngày

- Tiền: `RM 4.50` (có khoảng trắng, luôn 2 số lẻ). Dùng `formatMoney`.
- Ngày: `3 Dec 2026`; ngày giờ: `3 Dec 2026, 2:05 pm` (giờ Malaysia). Hôm nay chỉ cần giờ: `formatTimeOrDateTime`. Dùng `formatDate`, `formatDateTime`.
- Đếm: `1 dish`, `12 dishes`. Dùng `formatCount(n, ["dish", "dishes"])`. Trường hợp 0 viết thành câu riêng (`No dishes yet`), không hiện `0 dishes`.
- Phần trăm: `10%` không khoảng trắng. Dùng `formatPercent(0.1)` (nhận tỉ lệ, không nhận 10).
- Dấu nháy cong: `“New staff”`, `can’t`. Dấu ba chấm là một ký tự: `…`.

## Từ dùng thống nhất

| Dùng | Không dùng | Vì sao |
|---|---|---|
| Archive / Restore | Delete / Remove (cho bản ghi có lịch sử) | Bản ghi còn trong báo cáo cũ; Archive nói đúng điều đó. |
| Outlet | Store, Branch, Shop | Tên trong PRD. |
| Till | POS, Register (cho máy) | Register chỉ dùng cho “register close”. |
| Dish | Item, Product (trên menu) | `Stock item` là nguyên liệu trong kho. |
| Modifier group | Add-on, Option set | `Option` là một lựa chọn trong nhóm. |
| Staff member | User, Employee | |
| Sign in / Sign out | Log in / Log out | |
| Could not | Failed to, Error: | Nói như người, không như log. |

## Assistant (trợ lý AI)

- Xưng `I`, gọi người dùng `you`. Câu ngắn, không cảm thán, không emoji.
- Mọi thay đổi dữ liệu do assistant đề xuất phải qua thẻ xác nhận, nút nói số thay đổi: `Confirm 1 change`, `Confirm 3 changes`. Sau khi áp dụng có `Undo`. Không nói “Done” trước khi người dùng bấm.
- Nói rõ phạm vi: `Price of Nasi Lemak at 12 outlets: RM 9.90 → RM 10.50.`
