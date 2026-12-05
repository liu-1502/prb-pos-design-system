# PRB POS Design System: hướng dẫn cài

Gói gồm ba phần:

| Phần | Cho ai | Ở đâu |
|---|---|---|
| Component + theme (React, Tailwind v4, Base UI) | Dev | Registry `public/r/*.json`, cài bằng shadcn CLI |
| Trang tài liệu (dựng bằng chính DS, Anh/Việt, sáng/tối) | Cả nhóm | `npm run dev` hoặc bản deploy |
| Skill `prb-pos-ds` cho Claude | Dev, designer dùng Claude | File `prb-pos-ds.skill` |

`https://liu-1502.github.io/prb-pos-design-system` là địa chỉ trang tài liệu trên GitHub Pages. Trang **Cài đặt** trong tài liệu cũng ghi đúng địa chỉ này.

## 1. Dev: cài vào dự án

Yêu cầu: React 19, Tailwind CSS v4, alias `@/` trỏ vào `src/`.

1. Khai báo registry trong `components.json` (chạy `npx shadcn@latest init` nếu chưa có file này):

   ```json
   { "registries": { "@prb": "https://liu-1502.github.io/prb-pos-design-system/r/{name}.json" } }
   ```

2. Cài:

   ```bash
   npx shadcn@latest add @prb/all          # theme + helper + mọi component
   npx shadcn@latest add @prb/prb-rules    # rule cho Claude Code → .claude/rules/prb-ds.md
   ```

   Cài lẻ: `npx shadcn@latest add @prb/button @prb/date-picker @prb/table`. Thư viện cần (Base UI, lucide-react, sonner, clsx, tailwind-merge, tw-animate-css) được thêm tự động.

3. Trong file CSS gốc, **thay** `@import "tailwindcss";` bằng:

   ```css
   @import "./styles/prb/theme.css";
   @import "./styles/prb/components.css";
   ```

   `theme.css` đã tự import Tailwind và tắt palette mặc định.

4. Tải font Inter và IBM Plex Mono (Google Fonts hoặc tự host), và chép ba hình `state-success.png`, `state-fail.png`, `state-warning.png` từ `https://liu-1502.github.io/prb-pos-design-system/img/` vào `public/img/`.

5. Bọc app một lần: `RouterProvider` (nối router của bạn), `TooltipProvider`, và đặt `<Toaster />`. Mẫu code ở trang **Cài đặt** của tài liệu.

6. Dark mode: thêm class `dark` vào `<html>`. Mọi token đổi theo, component không cần sửa. Đặt class trước lần vẽ đầu (script nhỏ trong `index.html`) để trang không nháy sáng.

## 2. Chạy trang tài liệu

```bash
cd design-system
npm install
npm run dev        # http://localhost:5173
npm run build      # registry + skill + trang tĩnh vào dist/
```

## 3. Skill cho Claude

Skill dạy Claude dùng đúng DS: token, cây chọn component, UX writing, quyết định lệch DS. Skill **không chứa code component**; component vẫn cài từ registry.

**Claude Code**: giải nén `prb-pos-ds.skill` (là file zip), được thư mục `prb-pos-ds`, chép vào:

- `~/.claude/skills/prb-pos-ds` để dùng cho mọi dự án, hoặc
- `<dự-án>/.claude/skills/prb-pos-ds` cho một dự án.

```bash
unzip prb-pos-ds.skill -d ~/.claude/skills/
```

Mở phiên Claude Code mới. Skill tự dùng khi bạn nhờ dựng màn, sửa UI hay viết copy; gọi tên: “dùng skill prb-pos-ds”.

**Claude trên web hoặc app**: vào phần cài đặt của Claude, mục Skills, tải lên `prb-pos-ds.skill`. Tên mục có thể khác theo phiên bản; không thấy thì hỏi quản trị tổ chức.

## 4. Cập nhật

- Token hay component đổi: sửa trong `design-system/`, `npm run build`, deploy lại. Dev chạy lại `npx shadcn@latest add @prb/<tên> --overwrite`.
- Skill đổi: gửi file `.skill` mới; thay thư mục cũ (hoặc tải lên lại).

## Lưu ý

- Mặc định light. Giá trị dark là đề xuất suy ra (DS gốc không có), chờ chủ DS duyệt. Đừng viết class `dark:` trong component: token đã lo.
- Những chỗ DS này khác Figma 02_Whitelabel Base, và các câu hỏi còn mở, ở trang **Quyết định và chỗ lệch DS**.
