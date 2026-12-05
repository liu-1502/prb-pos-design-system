# Quy tắc và cây chọn component

Đọc trang này trước khi dựng một màn. Mỗi quy tắc có lý do; khi một quy tắc không khớp với màn bạn đang làm, hỏi chủ DS thay vì tự lách.

## Tám điều không thương lượng

1. **Chỉ dùng class ngữ nghĩa.** `text-dark`, `bg-brand`, `border-neutral`, `bg-surface-error`. Không viết mã màu (`#0b5144`, `text-[#262626]`), không dùng palette Tailwind (`text-gray-500` không tồn tại: palette đã tắt).
2. **Chỉ dùng component của DS** cho những gì DS có: nút, ô nhập, select, chọn ngày, checkbox, switch, tabs, badge, dialog, menu, tooltip, toast, bảng. Không dựng lại bằng `<button>` hay `<select>` trần.
3. **Light là mặc định; dark bật bằng class `.dark` trên `<html>`.** Mọi token đã có giá trị dark, nên component không cần class `dark:`. Không viết `dark:bg-…` trong component; thiếu màu nào thì thêm token trong `theme.css`.
4. **Chữ trên giao diện bằng tiếng Anh**, viết theo [UX writing](#/ux-writing): sentence case, nút là động từ, lỗi nói cách sửa.
5. **Mọi phần tử bấm được có focus ring** (`focus-visible:focus-ring`) và vùng chạm tối thiểu 40px ở cỡ mặc định (32px chỉ cho nút trong hàng bảng, `size="compact"`). Nút chỉ có icon thì vuông: `size="icon"` (40), hoặc `size="icon-compact"` (32) trong hàng bảng.
6. **Tiền, ngày, số đi qua `@/lib/format`.** `formatMoney("4.5")` → `RM 4.50`; `formatDate` → `3 Dec 2026`; múi giờ Asia/Kuala_Lumpur. Không tự ghép chuỗi.
7. **Một đối tượng một họ màu.** Trạng thái cảnh báo tô cả đối tượng màu warning, không pha brand với màu trạng thái trên cùng một thẻ.
8. **Icon chỉ dùng Lucide** (`lucide-react`, nét 2px): cỡ 16 trong nút và bảng, 18 cho nút chỉ có icon và sidebar. Không dùng bộ icon khác, không tự vẽ icon bằng SVG. Cờ, hình minh họa và logo thương hiệu (GitHub) không tính là icon.

## Chọn component

### Bấm để làm gì đó

| Tình huống | Dùng | Ghi chú |
|---|---|---|
| Hành động chính của màn hoặc dialog (một cái) | `Button variant="primary"` | Mỗi vùng tối đa một nút primary. |
| Hành động phụ cạnh nút chính (Cancel, Back) | `Button variant="plain"` | |
| Hành động thứ cấp nổi bật vừa phải (Import CSV, Export) | `Button variant="outline"` | |
| Hành động trong thanh lọc, trên nền xám | `Button variant="secondary"` | |
| Lệnh nhẹ trong dòng chữ, trong thẻ | `Button variant="ghost"` | |
| Xóa, lưu trữ, thu hồi: không lấy lại được | `Button variant="destructive"` trong `ConfirmDialog destructive` | Nút ở hàng bảng vẫn là `RowAction kind="archive"`; chỉ nút xác nhận trong dialog mới đỏ. |
| Hành động trên một hàng của bảng | `RowAction kind="…"` | Edit, Archive, Restore thành icon vuông 32px; nhãn vẫn đọc được bằng screen reader. |
| Ba hành động trở lên trên một hàng | `Menu` > `RowMenuTrigger` (nút ⋯) > `MenuItem` | Trong thẻ, nút ⋯ nằm góc trên phải. |
| Mở cả một trang từ hàng | `useRowLink()` + `RowChevron` + link `ROW_LINK` ở ô tên | Hàng bấm được cho chuột; link thật cho bàn phím. |

### Nhập và chọn

| Tình huống | Dùng | Không dùng |
|---|---|---|
| Một dòng chữ, số, email | `Field` + `Input` | `<input>` trần |
| Tiền (RM) | `InputGroup` + `InputPrefix`RM + `Input inputMode="decimal"` | ô số có mũi tên tăng giảm |
| Đoạn văn | `Field` + `Textarea` | |
| Một giá trị trong 2–7 lựa chọn, cần thấy hết ngay | `SetupSegmented` (trong trang cài đặt) hoặc `Tabs` nếu đổi cả nội dung | |
| Một giá trị trong danh sách dài hoặc trong thanh lọc | `Select` | Radio dài cả trang |
| Bật/tắt có hiệu lực ngay | `Switch` | Checkbox |
| Chọn để rồi bấm Save, hoặc chọn nhiều | `Checkbox` | Switch |
| Một ngày, hay khoảng From/To | `DatePicker` (cặp From/To truyền `rangeStart`/`rangeEnd`) | `type="date"` của trình duyệt |
| Tìm trong danh sách | `SearchInput` trong `FilterBar` | |

### Báo cho người dùng biết

| Tình huống | Dùng |
|---|---|
| Kết quả một hành động vừa xong (đã lưu, đã lưu trữ) | `toast.success("{name} saved")` |
| Hành động thất bại nhưng người dùng vẫn ở màn đó | `toast.error(…)` kèm cách làm tiếp |
| Lỗi của một ô nhập | `Field error="…"` ngay dưới ô, không dùng toast |
| Trạng thái của một bản ghi (Active, Archived, Offline) | `StatusBadge tone="…"` hoặc `StatusDot` trong trang cài đặt |
| Danh sách rỗng | `EmptyState` với tiêu đề + cách tạo cái đầu tiên |
| Tải dữ liệu lỗi | `ErrorState title="Could not load …" onRetry` |
| Đang tải bảng | `LoadingRows` |
| Giải thích một icon không có chữ | `Tooltip` |
| Hỏi trước khi làm việc không đảo ngược | `ConfirmDialog` |

### Trình bày

| Tình huống | Dùng |
|---|---|
| Tiêu đề trang, trang cha, hành động trang | `PageHeader` |
| Danh sách bản ghi | `Table` (tự thành thẻ khi hẹp) + `TablePagination` |
| Lọc danh sách | `FilterBar` > `SearchInput`, `Select`, `DatePicker` |
| Trang cài đặt nhiều nhóm | `SetupPage` > `SetupSection` > `SetupBlock` > `SetupRow` / `SetupField` |
| Khối nội dung có tiêu đề trên trang tổng quan | `Panel` |
| Một con số tổng kết | `StatTile` |
| Tách nội dung cùng trang thành nhiều phần | `Tabs` (`variant="underline"` cho cấp trang, `segmented` trong khối) |
| Form tạo/sửa ngắn (≤ 6 ô) | `Dialog` > `DialogHeader` / `DialogBody` / `DialogFooter` |
| Form dài hoặc có nhiều phần | Trang riêng, không nhồi vào dialog |

## Form

- Nhãn ở trên ô, luôn hiện; placeholder chỉ để gợi ví dụ (`e.g. +60 12 345 6789`), không thay nhãn.
- Ô không bắt buộc: dòng gợi ý bắt đầu bằng `Optional.` (`hint="Optional. Shown on the till."`); ô bắt buộc không có dấu sao.
- Kiểm lỗi khi bấm Save, sau đó kiểm lại từng ô khi người dùng sửa. Focus ô lỗi đầu tiên.
- Nút Save không bị disable để báo form chưa hợp lệ: để người dùng bấm và thấy lỗi.
- Nút chính đặt cuối, bên phải: `[Cancel] [Save]`.

## Bảng

- Cột tiền, số: canh phải, `mono`. Cột ngày giờ: `time`. Ô tên: link `ROW_LINK`.
- Cột hành động không có tiêu đề nhìn thấy (đặt chữ cho screen reader).
- Không cuộn ngang: khi bảng không vừa, `Table` tự chuyển thành thẻ; giữ ít cột để điều đó ít xảy ra.
- Phân trang 20 hàng; câu đếm dùng `formatCount(n, ["dish", "dishes"])`.

## Khoảng cách, bo góc, bóng

- Bước 4px: trong khối 8 đến 16, giữa các khối 24, lề trang 24 trên tablet và 16 trên điện thoại. Đủ các trường hợp ở trang [Khoảng cách](#/spacing).
- Thẻ và bảng dùng viền, không dùng bóng; chỉ lớp nổi (popup, dialog, toast) có bóng. Bo góc: 12 cho nút, ô nhập, popup, bảng; 16 cho khối cài đặt, dialog; 8 cho badge, mục menu; danh sách đủ ở trang [Bo góc và bóng](#/elevation).
