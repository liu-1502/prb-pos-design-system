const e=`import { Badge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/patterns/table";
import { cn } from "@/lib/utils";
import { TriangleAlertIcon } from "lucide-react";
import { useT } from "../i18n";
import { C, Code, DocPage, DoDont, Section } from "../kit";
import { contrast, tokenValue } from "../tokens";

/** The same small screen, drawn inside a .light or .dark island. */
function Sample({ theme }: { theme: "light" | "dark" }) {
  return (
    <div className={cn(theme, "flex flex-col gap-4 rounded-2xl border border-neutral bg-light p-5 text-dark")}>
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-md font-semibold">Nasi Lemak Special</p>
          <p className="text-xs text-neutral">NL01 · Rice</p>
        </div>
        <StatusBadge tone="success">On sale</StatusBadge>
      </div>
      <Field label="Price (dine-in)" hint="Before tax.">
        {({ id, describedBy }) => <Input id={id} defaultValue="15.90" aria-describedby={describedBy} />}
      </Field>
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <label className="flex items-center gap-2">
          <Checkbox defaultChecked />
          Takeaway
        </label>
        <label className="flex items-center gap-2">
          <Switch defaultChecked aria-label="On sale" />
          On sale
        </label>
      </div>
      <p className="flex items-center gap-2 rounded-xl border border-warning bg-surface-warning px-3 py-2 text-sm text-warning">
        <TriangleAlertIcon size={16} aria-hidden="true" />
        No price for GrabFood
      </p>
      <div className="flex flex-wrap gap-2">
        <Button>Save</Button>
        <Button variant="outline">Import CSV</Button>
        <Button variant="plain">Cancel</Button>
        <Button variant="destructive">Archive</Button>
      </div>
      <a href="#/dark-mode" className="text-sm text-link hover:text-link-hover hover:underline">View history</a>
    </div>
  );
}

const PAIRS: [string, string][] = [
  ["text-dark", "bg-light"],
  ["text-neutral", "bg-light"],
  ["text-neutral", "bg-neutral-50"],
  ["text-brand", "bg-light"],
  ["text-link", "bg-light"],
  ["text-light", "bg-brand"],
  ["text-light", "bg-error"],
  ["text-error", "bg-light"],
  ["text-error", "surface-error"],
  ["text-success", "surface-success"],
  ["text-warning", "surface-warning"],
  ["text-informative", "surface-informative"],
];
const cls = (token: string) => (token.startsWith("surface-") ? \`bg-\${token}\` : token);

function Ratio({ fg, bg, theme }: { fg: string; bg: string; theme: "light" | "dark" }) {
  const r = contrast(tokenValue(theme, fg), tokenValue(theme, bg));
  return (
    <span className="inline-flex items-center gap-2">
      <span
        aria-hidden="true"
        className="grid h-6 w-9 place-items-center rounded-md border border-neutral text-xs font-semibold"
        style={{ color: tokenValue(theme, fg), background: tokenValue(theme, bg) }}
      >
        Aa
      </span>
      <span className="font-mono text-sm tabular-nums">{r.toFixed(2)}</span>
      {r >= 4.5 ? <Badge size="sm" variant="success">AA</Badge> : <Badge size="sm" variant="warning">&lt; 4.5</Badge>}
    </span>
  );
}

export function DarkModePage() {
  const t = useT();
  return (
    <DocPage
      title="Dark mode"
      lead={t(
        <>Light is the default. Dark is one class, <C>dark</C>, on <C>{"<html>"}</C>: every token takes its dark value, so components change with no extra code. The DS has no dark values of its own; these are derived and await the DS owner’s review.</>,
        <>Mặc định light. Dark là một class, <C>dark</C>, trên <C>{"<html>"}</C>: mọi token đổi sang giá trị dark, nên component đổi theo mà không cần thêm code. DS gốc không có giá trị dark; bộ này là suy ra, chờ chủ DS duyệt.</>,
      )}
    >
      <Section title={t("Side by side", "Đặt cạnh nhau")} description={t("The same components, in a light island and a dark one, whichever theme the page is in.", "Cùng các component, trong một vùng light và một vùng dark, dù trang đang ở theme nào.")}>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-wide text-neutral uppercase">Light</p>
            <Sample theme="light" />
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-wide text-neutral uppercase">Dark</p>
            <Sample theme="dark" />
          </div>
        </div>
      </Section>

      <Section title={t("Turning it on", "Cách bật")}>
        <Code>{\`<!-- index.html: \${t("set the class before the first paint, so dark doesn’t flash light", "đặt class trước lần vẽ đầu để trang tối không nháy sáng")} -->
<script>
  const saved = localStorage.getItem("theme"); // "light" | "dark" | null
  const dark = saved ? saved === "dark" : false; // \${t("or: matchMedia(\\"(prefers-color-scheme: dark)\\").matches", "hoặc: matchMedia(\\"(prefers-color-scheme: dark)\\").matches")}
  document.documentElement.classList.toggle("dark", dark);
<\/script>\`}</Code>
        <Code>{\`// \${t("a toggle", "nút bật/tắt")}
function setTheme(theme: "light" | "dark") {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);
}\`}</Code>
        <p className="text-sm text-dark">
          {t(
            <>A part of the page can keep its own theme: <C>{'<div className="dark bg-light text-dark">'}</C> or <C>{'<div className="light bg-light text-dark">'}</C> (the previews above). Popups render in <C>{"<body>"}</C>, so they follow the page, not the island.</>,
            <>Một phần trang có thể giữ theme riêng: <C>{'<div className="dark bg-light text-dark">'}</C> hoặc <C>{'<div className="light bg-light text-dark">'}</C> (như hai vùng xem trước ở trên). Popup render trong <C>{"<body>"}</C> nên theo trang, không theo vùng.</>,
          )}
        </p>
      </Section>

      <Section title={t("How the dark values were chosen", "Cách chọn giá trị dark")}>
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-dark">
          <li>{t(<>Same roles as light: <C>text-dark</C> is still the main text, <C>bg-light</C> still the page.</>, <>Cùng vai trò như light: <C>text-dark</C> vẫn là chữ chính, <C>bg-light</C> vẫn là nền trang.</>)}</li>
          <li>{t(<>Page <C>#141414</C>; raised layers get lighter (<C>#1c1c1c</C>, <C>#262626</C>), not darker.</>, <>Nền trang <C>#141414</C>; lớp nổi sáng dần (<C>#1c1c1c</C>, <C>#262626</C>), không tối hơn.</>)}</li>
          <li>{t("Text at 4.5:1 or more on its own background (table below).", "Chữ đạt tương phản từ 4.5:1 trên nền của nó (bảng dưới).")}</li>
          <li>{t(<>The brand lifts to <C>#17735f</C> so filled buttons still stand out; brand text and borders use <C>#6dcbab</C>.</>, <>Brand nâng lên <C>#17735f</C> để nút đặc vẫn nổi; chữ và viền brand dùng <C>#6dcbab</C>.</>)}</li>
          <li>{t("Raised layers add an 8% white hairline: a shadow alone doesn’t show on dark.", "Lớp nổi thêm đường viền trắng 8%: bóng đổ một mình không thấy trên nền tối.")}</li>
          <li>{t("Status colours are lighter; warning keeps its amber. The AI gradient starts from the lighter brand.", "Màu trạng thái sáng hơn; cảnh báo giữ màu hổ phách. Gradient AI bắt đầu từ brand sáng.")}</li>
        </ul>
      </Section>

      <Section
        title={t("Contrast", "Tương phản")}
        description={t(
          "Computed from theme.css. AA for body text is 4.5:1. The light values are the DS’s own; where they fall short, it’s for the DS owner to decide.",
          "Tính từ theme.css. AA cho chữ thường là 4.5:1. Giá trị light là của DS gốc; chỗ nào chưa đạt là việc chủ DS quyết.",
        )}
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("Text", "Chữ")}</TableHead>
              <TableHead>{t("On", "Trên nền")}</TableHead>
              <TableHead>Light</TableHead>
              <TableHead>Dark</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {PAIRS.map(([fg, bg]) => (
              <TableRow key={fg + bg}>
                <TableCell mono emphasis="strong">{fg}</TableCell>
                <TableCell mono>{cls(bg)}</TableCell>
                <TableCell><Ratio fg={fg} bg={bg} theme="light" /></TableCell>
                <TableCell><Ratio fg={fg} bg={bg} theme="dark" /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>

      <Section title={t("Do / don’t", "Nên / không nên")}>
        <DoDont
          dos={[
            t("Build with semantic classes only; check every new screen in both themes.", "Chỉ dùng class ngữ nghĩa; kiểm mỗi màn mới ở cả hai theme."),
            t(<>A colour that’s missing? Add a token with a light and a dark value in <C>theme.css</C>.</>, <>Thiếu màu? Thêm token có giá trị light và dark trong <C>theme.css</C>.</>),
            t("Pictures with a white background (state illustrations) sit on a light surface, or get a dark version.", "Hình có nền trắng (hình trạng thái) đặt trên bề mặt sáng, hoặc có bản tối riêng."),
          ]}
          donts={[
            t(<><C>dark:bg-…</C> or <C>dark:text-…</C> in a component.</>, <><C>dark:bg-…</C> hay <C>dark:text-…</C> trong component.</>),
            t(<>Fixed colours: <C>bg-white</C>, <C>text-black</C>, <C>#fff</C>: they don’t switch.</>, <>Màu cố định: <C>bg-white</C>, <C>text-black</C>, <C>#fff</C>: không đổi theo theme.</>),
            t("Inverting the light palette: dark mode is its own set of values.", "Đảo ngược bảng màu light: dark là một bộ giá trị riêng."),
          ]}
        />
      </Section>
    </DocPage>
  );
}
`;export{e as default};
