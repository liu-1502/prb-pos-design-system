# Quyết định và chỗ lệch DS

Nguồn gốc của DS này là Figma **02_Whitelabel Base**. Phần lớn token lấy đúng giá trị của file đó. Những chỗ dưới đây khác hoặc thêm vào; mỗi chỗ đánh dấu trong `theme.css` bằng `(decision)` hoặc `(derived)`.

## Đã chốt

| Chỗ | DS gốc | PRB POS | Lý do |
|---|---|---|---|
| Màu thương hiệu | Blue (`#2570eb` họ Blue/800, /950…) | Leaf: `#0b5144` / `#083e34`, nền `#eef4f0` / `#dcebe3` | Thương hiệu POS là xanh lá; Blue chỉ còn cho trạng thái informative. |
| Cỡ chữ của ô nhập, nút | 16/24 | 14 | Console dày đặc; 16 quá to cạnh bảng 14. |
| Nút | Phẳng | Giữ bevel nổi của console, bo 12 theo DS | Quyết định của thiết kế HQ. |
| Text link | Blue/700, hover Blue/900 | Leaf 800, hover Leaf 950 | Theo màu thương hiệu. |
| Dark mode | Không có | Có, class `.dark` (giá trị suy ra, xem dưới) | Thiết kế yêu cầu ngày 05/12. Chờ chủ DS duyệt giá trị. |
| Dropdown menu | DS không có component | `Menu` dùng chung bề mặt popup của DS (bo 12, `shadow-modal`) | |
| Assistant | Không có | Gradient Leaf → vàng `#d9a441`, chỉ trên bề mặt của assistant | Thiết kế yêu cầu ngày 02/12. |

## Suy ra (derived): DS chưa có, dùng giá trị của console

| Token | Giá trị | Dùng cho |
|---|---|---|
| `bg-brand-pressed` (`leaf-100`) | `#e4f1ec` | Trạng thái nhấn / đang chọn nhạt |
| `border-neutral-hover` | `#d4d4d4` | Viền ô nhập khi rê chuột |
| `text-nav` | `#525252` | Mục sidebar |
| `shadow-toast` | 2 lớp | Toast |
| `bg-switch-off`, `bg-knob` | overlay / trắng | Switch: rãnh tắt, núm (để dark đổi được) |
| `text-calendar-title` | `#414651` | Tên tháng trong lịch (giá trị riêng của DS, không có token) |

## Dark mode (suy ra toàn bộ)

DS gốc không có giá trị dark. Bộ giá trị trong khối `.dark` của `theme.css` là đề xuất của console, theo các nguyên tắc:

- Cùng vai trò như light: `text-dark` vẫn là chữ chính, `bg-light` vẫn là nền trang.
- Nền trang `#141414`, các lớp nổi sáng dần (`#1c1c1c`, `#262626`).
- Chữ đạt tương phản ≥ 4.5:1 trên nền của nó (chữ chính 15.7:1, chữ phụ 7.3:1).
- Brand nâng lên `#17735f` để nút đặc vẫn nổi trên nền tối; chữ trắng trên nó 5.75:1. Chữ và viền brand dùng `#6dcbab`.
- Lớp nổi có thêm đường viền mảnh trắng 8% vì bóng đổ không thấy trên nền tối.
- Màu trạng thái sáng hơn (`#ff6b6b`, `#5ccb5c`, `#6aa5ff`); cảnh báo giữ `#f9a006`.

## Còn mở: cần chủ DS quyết

| Chỗ | DS nói | Console đang dùng | Ảnh hưởng |
|---|---|---|---|
| Font số | Space Grotesk | IBM Plex Mono | Mã món, số tiền trong bảng. Đổi là đổi chiều rộng cột. |
| Line height `text-sm` | 20 | 24 | Bảng thưa hơn ~15%. DS này đang để 24. |
| Hover nền xám | `bg_neutral_50` `#fafafa` | Menu dùng `#f5f5f5` | `#fafafa` gần như không thấy trên nền trắng. |
| Ngày bị tắt trong lịch | Vòng tròn xám đặc | Theo DS | Trông nặng hơn ngày thường. |
| Ngày ngoài tháng | Cùng màu ngày trong tháng | Theo DS | Khó phân biệt tháng. |
| Chữ cảnh báo trên nền cảnh báo | `text-warning` trên `bg-surface-warning` 2.01:1 | Theo DS | Dưới AA (4.5:1) cho chữ thường: chữ cảnh báo khó đọc. |
| Chữ thành công trên nền thành công | `text-success` trên `bg-surface-success` 3.25:1 | Theo DS | Dưới AA. |
| Chữ thông tin trên nền thông tin | `text-informative` trên `bg-surface-informative` 4.17:1 | Theo DS | Sát dưới AA. |
| Chữ lỗi trên nền lỗi | `text-error` trên `bg-surface-error` 4.22:1 | Theo DS | Sát dưới AA. Bên dark đều đạt (xem Dark mode › Tương phản). |
| Toàn bộ giá trị dark | Không có | Suy ra (xem trên) | Cần chủ DS duyệt trước khi dùng cho khách. |
