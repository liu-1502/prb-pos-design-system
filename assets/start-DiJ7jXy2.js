const t=`import { ArrowRightIcon, BlocksIcon, BookOpenTextIcon, PaletteIcon } from "lucide-react";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AiSparkle } from "@/components/patterns/ai-sparkle";
import { Panel } from "@/components/patterns/panel";
import { cn } from "@/lib/utils";
import { useT } from "../i18n";
import { REPO_URL, C, Code, DocPage, Section } from "../kit";

/* Each card leads with its icon on a tile in its own colour, so the four
   read apart at a glance. One hue per card: the icon and its tile tint. */
const tiles = {
  brand: "bg-surface-brand-light text-icon-brand",
  informative: "bg-surface-informative text-icon-informative",
  warning: "bg-surface-warning text-icon-warning",
  // The assistant's own tint: the same green-to-gold as its launcher.
  ai: "bg-[linear-gradient(135deg,var(--ds-bg-brand-pressed),var(--ds-ai-tint))]",
};

export function Home() {
  const t = useT();
  const cards = [
    { icon: <PaletteIcon size={24} strokeWidth={1.75} />, tile: tiles.brand, title: t("Foundations", "Nền tảng"), text: t("Colour, type, radius, spacing: every Figma variable is a class.", "Màu, chữ, bo góc, khoảng cách: mỗi biến Figma là một class."), href: "#/colors" },
    { icon: <BlocksIcon size={24} strokeWidth={1.75} />, tile: tiles.informative, title: t("Components and patterns", "Component và mẫu"), text: t("14 components and 13 patterns from the HQ console, with demos and props.", "14 component, 13 mẫu dựng sẵn từ console HQ, có demo và props."), href: "#/button" },
    { icon: <BookOpenTextIcon size={24} strokeWidth={1.75} />, tile: tiles.warning, title: t("Rules and UX writing", "Quy tắc và UX writing"), text: t("The component picker, forms, tables, and how to write buttons, errors and toasts.", "Cây chọn component, form, bảng, cách viết nút, lỗi, toast."), href: "#/rules" },
    { icon: <AiSparkle size={24} />, tile: tiles.ai, title: t("Claude skill", "Skill cho Claude"), text: t("So Claude builds screens and writes copy by this DS.", "Để Claude dựng màn và viết copy đúng DS này."), href: "#/skill" },
  ];
  return (
    <DocPage
      title="PRB POS Design System"
      lead={t(
        "The design system of PRB POS, for the HQ console and the till. Light by default, with a dark theme. This site is built with the system’s own components.",
        "Hệ thống thiết kế của PRB POS, dùng cho console HQ và màn till. Mặc định light, có theme dark. Trang này được dựng bằng chính các component của DS.",
      )}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {cards.map(({ icon, tile, title, text, href }) => (
          <a
            key={href}
            href={href}
            className="group flex flex-col gap-2 rounded-2xl border border-neutral bg-light p-5 transition-control outline-none hover:border-brand hover:bg-brand-hover focus-visible:focus-ring"
          >
            <span
              aria-hidden="true"
              className={cn("mb-2 grid size-12 place-items-center rounded-2xl transition-transform duration-200 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none", tile)}
            >
              {icon}
            </span>
            <span className="flex items-center gap-1 text-md font-semibold text-dark">
              {title}
              <ArrowRightIcon size={16} aria-hidden="true" className="text-icon-neutral transition-transform group-hover:translate-x-0.5 group-hover:text-icon-brand" />
            </span>
            <span className="text-sm text-neutral">{text}</span>
          </a>
        ))}
      </div>
      <Section title={t("What’s inside", "Gồm những gì")}>
        <Panel divided title={t("In the package", "Trong gói")} description={t("All in the design-system/ repo", "Tất cả nằm trong repo design-system/")}>
          <ul className="flex flex-col gap-2 text-sm text-dark">
            <li><C>src/styles/theme.css</C>: {t("every token, light and dark; the only place colour, size and shadow values are written.", "toàn bộ token, light và dark; nơi duy nhất viết giá trị màu, cỡ, bóng.")}</li>
            <li><C>src/styles/components.css</C>: {t("tables that turn into cards, the field clear button, the assistant layer.", "CSS bảng thành thẻ, nút xóa của ô nhập, lớp assistant.")}</li>
            <li><C>src/components/ui</C>, <C>src/components/patterns</C>: {t("React components (Base UI + Tailwind v4).", "component React (Base UI + Tailwind v4).")}</li>
            <li><C>src/lib</C>: <C>cn</C>, {t("money and date formatting, the router bridge.", "định dạng tiền/ngày, cầu nối router.")}</li>
            <li><C>public/r/*.json</C>: {t("the registry for the shadcn CLI.", "registry để cài bằng shadcn CLI.")}</li>
            <li><C>prb-pos-ds.skill</C>: {t("the Claude skill.", "skill cho Claude.")}</li>
          </ul>
        </Panel>
      </Section>
      <Section title={t("Status", "Trạng thái")}>
        <div className="flex flex-wrap gap-2">
          <StatusBadge tone="success">{t("Light theme", "Theme light")}</StatusBadge>
          <StatusBadge tone="warning">{t("Dark theme: derived, awaiting review", "Theme dark: giá trị suy ra, chờ duyệt")}</StatusBadge>
          <StatusBadge tone="warning">{t("10 open questions for the DS owner", "10 câu hỏi mở cho chủ DS")}</StatusBadge>
        </div>
        <div>
          <Button variant="outline" render={<a href="#/decisions" />}>
            {t("See decisions and open questions", "Xem quyết định và câu hỏi mở")}
          </Button>
        </div>
      </Section>
    </DocPage>
  );
}

export function Install() {
  const t = useT();
  const base = \`\${window.location.origin}\${import.meta.env.BASE_URL}\`;
  return (
    <DocPage
      title={t("Installation", "Cài đặt")}
      lead={t("Needs React 19, Tailwind CSS v4, and an @/ (or ~/) alias to your source folder.", "Yêu cầu: React 19, Tailwind CSS v4, alias @/ (hoặc ~/) trỏ vào thư mục mã nguồn.")}
    >
      <Section title={t("1. Declare the registry", "1. Khai báo registry")}>
        <p className="text-sm text-dark">
          {t("In your project’s", "Trong")} <C>components.json</C> {t("(run", "của dự án (chạy")} <C>npx shadcn@latest init</C> {t("if you don’t have one):", "nếu chưa có):")}
        </p>
        <Code>{\`{
  "registries": {
    "@prb": "\${base}r/{name}.json"
  }
}\`}</Code>
      </Section>
      <Section title={t("2. Add the theme and components", "2. Cài theme và component")}>
        <Code>{t(
          \`npx shadcn@latest add @prb/prb-theme      # theme.css + components.css
npx shadcn@latest add @prb/all            # every component and pattern
# or one by one:
npx shadcn@latest add @prb/button @prb/field @prb/date-picker @prb/table\`,
          \`npx shadcn@latest add @prb/prb-theme      # theme.css + components.css
npx shadcn@latest add @prb/all            # mọi component và mẫu
# hoặc từng cái:
npx shadcn@latest add @prb/button @prb/field @prb/date-picker @prb/table\`,
        )}</Code>
      </Section>
      <Section title={t("3. Load the CSS and fonts", "3. Nạp CSS và font")}>
        <Code>{t(
          \`/* app.css: replaces your old @import "tailwindcss" */
@import "./styles/prb/theme.css";
@import "./styles/prb/components.css";\`,
          \`/* app.css: thay toàn bộ @import "tailwindcss" cũ */
@import "./styles/prb/theme.css";
@import "./styles/prb/components.css";\`,
        )}</Code>
        <Code>{\`<!-- index.html -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" />\`}</Code>
        <p className="text-sm text-dark">
          {t("The three state pictures (used by ConfirmDialog and StateResult): copy", "Ba hình trạng thái (dùng trong ConfirmDialog, StateResult): chép")} <C>img/state-success.png</C>,{" "}
          <C>state-fail.png</C>, <C>state-warning.png</C> {t("from", "từ")} <C>{\`\${base}img/\`}</C> {t("into", "vào")} <C>public/img/</C>.
        </p>
      </Section>
      <Section title={t("4. Wrap the app", "4. Bọc app")}>
        <Code>{\`import { Link, useNavigate } from "react-router";
import { RouterProvider } from "@/lib/router";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toast";

const router = {
  Link: ({ href, ...props }) => <Link to={href} {...props} />,
  useNavigate,
};

export function Root({ children }) {
  return (
    <RouterProvider value={router}>
      <TooltipProvider>
        {children}
        <Toaster />
      </TooltipProvider>
    </RouterProvider>
  );
}\`}</Code>
      </Section>
      <Section title={t("5. Dark mode", "5. Dark mode")}>
        <p className="text-sm text-dark">
          {t(
            <>Put the <C>dark</C> class on <C>{"<html>"}</C>; every token switches, components need nothing. Set it before the first paint so the page doesn’t flash light:</>,
            <>Thêm class <C>dark</C> vào <C>{"<html>"}</C>; mọi token đổi theo, component không cần sửa gì. Đặt trước lần vẽ đầu để trang không nháy sáng:</>,
          )}
        </p>
        <Code>{\`<script>
  if (localStorage.getItem("theme") === "dark") document.documentElement.classList.add("dark");
<\/script>

// \${t("toggle", "bật/tắt")}
document.documentElement.classList.toggle("dark", on);\`}</Code>
      </Section>
      <Section title={t("6. Tell Claude about the DS", "6. Cho Claude biết DS")}>
        <Code>{\`npx shadcn@latest add @prb/prb-rules     # → .claude/rules/prb-ds.md\`}</Code>
        <p className="text-sm text-dark">
          {t("And install the", "Và cài skill")} <C>prb-pos-ds</C> {t("skill (see Claude skill).", "(xem trang Skill cho Claude).")}
        </p>
      </Section>
      <Section
        title={t("Source", "Mã nguồn")}
        description={t(
          "You install from the registry above. Clone only to read the source, see what changed between versions, or build these docs.",
          "Cài đặt thì dùng registry ở trên. Chỉ clone khi cần đọc mã nguồn, xem bản mới đổi gì, hoặc tự build trang tài liệu này.",
        )}
      >
        <p className="text-sm text-dark">
          {t("Code, history and issues:", "Mã nguồn, lịch sử thay đổi, báo lỗi:")}{" "}
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="font-medium text-link underline-offset-2 outline-none hover:text-link-hover hover:underline focus-visible:focus-ring">
            {REPO_URL.replace("https://", "")}
          </a>
        </p>
        <Code>{\`git clone \${REPO_URL}.git
cd prb-pos-design-system
npm install
npm run dev          # http://localhost:5173
npm run build        # registry + skill + \${t("static site in", "trang tĩnh vào")} dist/\`}</Code>
      </Section>
    </DocPage>
  );
}
`;export{t as default};
