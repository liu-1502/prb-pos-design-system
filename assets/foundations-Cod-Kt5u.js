const n=`import {
  PlusIcon,
  PencilIcon,
  ArchiveIcon,
  ArchiveRestoreIcon,
  EyeIcon,
  HistoryIcon,
  SearchIcon,
  XIcon,
  CheckIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  CalendarIcon,
  EllipsisIcon,
  UploadIcon,
  DownloadIcon,
  TriangleAlertIcon,
  InfoIcon,
  CircleCheckIcon,
  StoreIcon,
  UsersIcon,
  UtensilsCrossedIcon,
  ReceiptIcon,
  SettingsIcon,
  LogOutIcon,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/patterns/table";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import decisionsEn from "../../../content/en/decisions.md?raw";
import decisionsVi from "../../../content/vi/decisions.md?raw";
import { useLang, useT } from "../i18n";
import { C, Code, DocPage, DoDont, Section } from "../kit";
import { Markdown } from "../markdown";
import { primitives, radii, semantics, typeScale, type Semantic } from "../tokens";

/* Figma variable names (02_Whitelabel Base) where they don't follow the plain
   group/name_with_underscores pattern; derived tokens have none. */
const FIGMA_EXCEPTIONS: Record<string, string> = {
  "--ds-bg-brand-dark": "BG/bg_brand-dark",
  "--ds-bg-brand-light": "BG/bg_brand-light",
  "--ds-bg-error-hover": "BG/bg_error-hover",
  "--ds-bg-overlay-dark": "BG/bg_overlay-dark",
  "--ds-text-brand-dark": "Text/text_brand-dark",
  "--ds-surface-brand-light": "Surface/surface_brand-light",
  "--ds-border-brand-light": "Border/border_brand-light",
  "--ds-text-link": "Text link/default",
  "--ds-text-link-hover": "Text link/hover",
  "--ds-text-calendar-title": "—",
  "--ds-bg-switch-off": "—",
};
function figmaName(s: Semantic) {
  if (s.note === "derived") return "—";
  if (FIGMA_EXCEPTIONS[s.variable]) return FIGMA_EXCEPTIONS[s.variable];
  const rest = s.variable.replace(/^--ds-[a-z]+-/, "").replace(/-/g, "_");
  const prefix = s.group === "BG" ? "bg" : s.group.toLowerCase();
  return \`\${s.group}/\${prefix}_\${rest}\`;
}

/** A colour chip shown on its own theme's page colour (the .light/.dark island), so alphas and hairlines read true. */
function Swatch({ color, theme }: { color: string; theme: "light" | "dark" }) {
  return (
    <span aria-hidden="true" className={cn(theme, "inline-flex shrink-0 rounded-lg border border-neutral bg-light p-1")}>
      <span className="block size-5 rounded-[5px]" style={{ background: color, boxShadow: "inset 0 0 0 1px #8080804d" }} />
    </span>
  );
}

function ValueCell({ s, theme }: { s: Semantic; theme: "light" | "dark" }) {
  const value = s[theme];
  return (
    <span className="flex items-center gap-2">
      <Swatch color={value} theme={theme} />
      <span className="flex min-w-0 flex-col">
        <span className="font-mono text-sm text-dark">{value}</span>
        {theme === "light" && s.primitive !== value && <span className="font-mono text-xs text-neutral">{s.primitive}</span>}
      </span>
    </span>
  );
}

const copy = (text: string) => {
  void navigator.clipboard.writeText(text);
  toast.success(\`\${text} copied\`);
};

export function Colors() {
  const t = useT();
  const [query, setQuery] = useState("");
  const groups: Semantic["group"][] = ["Text", "BG", "Surface", "Border", "Icon"];
  const families = [...new Set(primitives.map((p) => p.family))];
  const q = query.trim().toLowerCase();
  return (
    <DocPage
      title={t("Colour", "Màu")}
      lead={t(
        <>
          Every Figma colour variable is a class: <C>Text/text_dark</C> → <C>text-dark</C>, <C>BG/bg_brand</C> →{" "}
          <C>bg-brand</C>. Click a class name to copy it. Tailwind’s palette is off, so these are the only classes.
          Each token shows its light and dark value side by side.
        </>,
        <>
          Mỗi biến màu trong Figma là một class: <C>Text/text_dark</C> → <C>text-dark</C>,{" "}
          <C>BG/bg_brand</C> → <C>bg-brand</C>. Bấm vào tên class để chép. Palette của Tailwind đã tắt, nên chỉ
          có những class dưới đây. Mỗi token có giá trị light và dark đặt cạnh nhau.
        </>,
      )}
    >
      <Section title={t("Usage", "Cách dùng")}>
        <Code>{\`<p className="text-neutral">Optional. Shown on the till.</p>
<div className="rounded-xl border border-neutral bg-surface-error text-error">…</div>
<Icon className="text-icon-neutral" />\`}</Code>
        <DoDont
          dos={[
            t(<>Pick by role: secondary text is <C>text-neutral</C>, a light error fill is <C>bg-surface-error</C>.</>, <>Chọn theo vai trò: chữ phụ là <C>text-neutral</C>, nền lỗi nhạt là <C>bg-surface-error</C>.</>),
            t(<>Icons use the <C>text-icon-*</C> group, even when the value matches the text.</>, <>Icon dùng nhóm <C>text-icon-*</C>, kể cả khi trùng giá trị với chữ.</>),
            t(<>Let tokens handle dark mode: no <C>dark:</C> classes.</>, <>Để token lo dark mode: không viết class <C>dark:</C>.</>),
          ]}
          donts={[
            t(<>Colour codes: <C>text-[#737373]</C>, <C>style={"{{ color: … }}"}</C>.</>, <>Viết mã màu: <C>text-[#737373]</C>, <C>style={"{{ color: … }}"}</C>.</>),
            t(<>Primitives in a component (<C>leaf-800</C>): primitives only define tokens.</>, <>Dùng primitive trực tiếp (<C>leaf-800</C>) trong component: primitive chỉ để định nghĩa token.</>),
          ]}
        />
      </Section>

      <Section title={t("Semantic tokens", "Token ngữ nghĩa")} description={t("Read from theme.css: the :root block for light, the .dark block for dark. Dark values are derived and await review.", "Đọc từ theme.css: khối :root cho light, khối .dark cho dark. Giá trị dark là suy ra, chờ duyệt.")}>
        <Input
          type="search"
          placeholder="Search class, variable or value"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="max-w-80"
          aria-label="Search tokens"
        />
        {groups.map((group) => {
          const rows = semantics.filter(
            (s) =>
              s.group === group &&
              (!q || [s.className, s.variable, s.primitive, s.light, s.dark, figmaName(s)].some((x) => x?.toLowerCase().includes(q))),
          );
          if (!rows.length) return null;
          return (
            <div key={group} className="flex flex-col gap-2">
              <h3 className="text-md font-semibold text-dark">{group}</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Class</TableHead>
                    <TableHead>Figma</TableHead>
                    <TableHead>Light</TableHead>
                    <TableHead>Dark</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((s) => (
                    <TableRow key={s.variable}>
                      <TableCell>
                        {s.className ? (
                          <button
                            type="button"
                            onClick={() => copy(s.className!)}
                            className="cursor-pointer rounded-md font-mono text-sm font-medium text-brand outline-none hover:underline focus-visible:focus-ring"
                          >
                            {s.className}
                          </button>
                        ) : (
                          <span className="font-mono text-sm text-neutral">{s.variable}</span>
                        )}
                        {s.note && (
                          <Badge size="sm" variant={s.note === "derived" ? "warning" : "info"} className="ml-2">
                            {s.note}
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell mono>{figmaName(s)}</TableCell>
                      <TableCell>
                        <ValueCell s={s} theme="light" />
                      </TableCell>
                      <TableCell>
                        <ValueCell s={s} theme="dark" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          );
        })}
      </Section>

      <Section
        title="Primitive"
        description={t("The DS palette, with the POS Leaf ramp in place of Blue. Only for defining semantic tokens; dark values are written in the .dark block.", "Bảng màu gốc của DS, cộng dải Leaf của POS thay cho Blue. Chỉ dùng để định nghĩa token ngữ nghĩa; giá trị dark viết trong khối .dark.")}
      >
        <div className="flex flex-col gap-4">
          {families.map((family) => (
            <div key={family}>
              <p className="mb-2 text-sm font-medium text-dark capitalize">{family}</p>
              <div className="flex flex-wrap gap-2">
                {primitives
                  .filter((p) => p.family === family)
                  .map((p) => (
                    <button
                      type="button"
                      key={p.name}
                      onClick={() => copy(p.value)}
                      className="flex w-28 cursor-pointer flex-col overflow-hidden rounded-xl border border-neutral text-left outline-none focus-visible:focus-ring"
                    >
                      <span className="h-12 w-full" style={{ background: p.value }} />
                      <span className="px-2 py-1.5">
                        <span className="block text-xs font-medium text-dark">{p.name}</span>
                        <span className="block font-mono text-xs text-neutral">{p.value}</span>
                      </span>
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </DocPage>
  );
}

export function Typography() {
  const t = useT();
  return (
    <DocPage
      title={t("Typography", "Chữ")}
      lead={t(
        <>
          Inter for all text; IBM Plex Mono for codes and figures that must line up (<C>font-mono</C>). Each size
          carries the DS line height: <C>text-sm</C> is enough, no <C>leading-*</C>.
        </>,
        <>
          Inter cho mọi chữ; IBM Plex Mono cho mã và con số cần thẳng cột (<C>font-mono</C>). Mỗi cỡ chữ đã kèm
          line height của DS: chỉ cần <C>text-sm</C>, không cần thêm <C>leading-*</C>.
        </>,
      )}
    >
      <Section title={t("Type scale", "Thang cỡ chữ")}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Class</TableHead>
              <TableHead align="right">{t("Size / line", "Cỡ / dòng")}</TableHead>
              <TableHead>{t("Sample", "Mẫu")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {typeScale
              .filter((t) => t.name !== "base")
              .map((t) => (
                <TableRow key={t.name}>
                  <TableCell mono emphasis="strong">text-{t.name}</TableCell>
                  <TableCell align="right" mono>
                    {t.size}/{t.lineHeight}
                  </TableCell>
                  <TableCell>
                    <span className="block truncate text-dark" style={{ fontSize: t.size, lineHeight: \`\${t.lineHeight}px\` }}>
                      Nasi Lemak Special
                    </span>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Section>
      <Section title={t("In the console", "Dùng trong console")}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("Where", "Chỗ")}</TableHead>
              <TableHead>Class</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              [t("Page title", "Tiêu đề trang"), "text-lg font-semibold tracking-tight"],
              [t("Block and dialog title", "Tiêu đề khối, dialog"), "text-md font-semibold"],
              [t("Body, tables, inputs, buttons", "Chữ thường, bảng, ô nhập, nút"), "text-sm"],
              [t("Hints, secondary labels, small badges", "Gợi ý, nhãn phụ, badge nhỏ"), "text-xs text-neutral"],
              [t("Big figure (StatTile)", "Con số lớn (StatTile)"), "font-mono text-display-xs font-semibold tabular-nums"],
              [t("Dish codes, money in tables", "Mã món, số tiền trong bảng"), "TableCell mono (tabular-nums)"],
            ].map(([where, cls]) => (
              <TableRow key={where}>
                <TableCell>{where}</TableCell>
                <TableCell mono>{cls}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="text-sm text-neutral">
          {t(
            "Weight: 400 for body, 500 for buttons and names in tables, 600 for titles.",
            "Độ đậm: 400 cho chữ thường, 500 cho nút và tên trong bảng, 600 cho tiêu đề.",
          )}
        </p>
      </Section>
      <Section title="Font">
        <Code>{\`<!-- index.html: Inter and IBM Plex Mono (or self-host) -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" />\`}</Code>
      </Section>
    </DocPage>
  );
}

export function Elevation() {
  const t = useT();
  const shadows = [
    { cls: "shadow-modal", use: "Popup, menu, select, date picker, dialog, tooltip" },
    { cls: "shadow-toast", use: "Toast" },
    { cls: "bevel-primary", use: t("Primary button, default size", "Nút primary ở cỡ mặc định") },
    { cls: "bevel-secondary", use: t("Secondary button", "Nút secondary") },
    { cls: "bevel-outline", use: t("Outline button", "Nút outline") },
  ];
  return (
    <DocPage title={t("Radius and shadow", "Bo góc và bóng")} lead={t("Radius follows the DS. Shadows are only for raised layers; cards and tables use a border. In dark mode raised layers add a hairline.", "Bo góc theo DS. Bóng chỉ dùng cho lớp nổi; thẻ và bảng dùng viền. Ở chế độ tối, lớp nổi có thêm đường viền mảnh.")}>
      <Section title={t("Radius", "Bo góc")}>
        <div className="flex flex-wrap gap-4">
          {radii.map((r) => (
            <div key={r.className} className="flex flex-col items-center gap-2">
              <div className="size-20 border-2 border-brand bg-brand-hover" style={{ borderRadius: r.px }} />
              <span className="font-mono text-xs text-dark">{r.className}</span>
              <span className="text-xs text-neutral">{r.px}px</span>
            </div>
          ))}
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("Radius", "Bo")}</TableHead>
              <TableHead>{t("Used for", "Dùng cho")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              ["rounded-lg (8)", t("Menu and select items, badges, sidebar items", "Mục menu, mục select, badge, mục sidebar")],
              ["rounded-xl (12)", t("Buttons, inputs, popups, tables, table cards", "Nút, ô nhập, popup, bảng, thẻ trong bảng")],
              ["rounded-2xl (16)", t("Settings blocks, dialogs, panels", "Khối cài đặt, dialog, panel")],
              ["rounded-full", t("Avatars, calendar days, segmented tabs", "Avatar, ngày trong lịch, tab segmented")],
            ].map(([r, use]) => (
              <TableRow key={r}>
                <TableCell mono emphasis="strong">{r}</TableCell>
                <TableCell>{use}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>
      <Section title={t("Shadow", "Bóng")}>
        <div className="grid grid-cols-2 gap-6 rounded-xl bg-neutral-50 p-6 sm:grid-cols-3">
          {shadows.map((s) => (
            <div key={s.cls} className={cn("flex h-24 flex-col justify-end rounded-xl bg-light p-3", s.cls)}>
              <span className="font-mono text-xs font-medium text-dark">{s.cls}</span>
              <span className="text-xs text-neutral">{s.use}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Focus">
        <p className="text-sm text-dark">
          {t(
            <>Everything clickable: <C>outline-none focus-visible:focus-ring</C> (3px of the brand, 2px out). A field in error: <C>focus-ring-error</C>.</>,
            <>Mọi thứ bấm được: <C>outline-none focus-visible:focus-ring</C> (3px màu brand, cách 2px). Ô đang lỗi: <C>focus-ring-error</C>.</>,
          )}
        </p>
        <div className="flex gap-4 rounded-xl border border-neutral p-6">
          <span className="focus-ring rounded-xl border border-neutral px-4 py-2 text-sm">focus-ring</span>
          <span className="focus-ring-error rounded-xl border border-error px-4 py-2 text-sm">focus-ring-error</span>
        </div>
      </Section>
    </DocPage>
  );
}

export function Spacing() {
  const t = useT();
  const steps = [1, 2, 3, 4, 6, 8, 10, 12, 16];
  return (
    <DocPage title={t("Spacing", "Khoảng cách")} lead={t("Tailwind’s 4px steps: p-1 = 4px, gap-3 = 12px, p-6 = 24px.", "Bước 4px của Tailwind: p-1 = 4px, gap-3 = 12px, p-6 = 24px.")}>
      <Section title={t("Scale", "Thang")}>
        <div className="flex flex-col gap-2">
          {steps.map((s) => (
            <div key={s} className="flex items-center gap-4">
              <span className="w-14 font-mono text-xs text-dark">{s}</span>
              <span className="w-12 text-xs text-neutral">{s * 4}px</span>
              <span className="h-4 rounded-sm bg-brand" style={{ width: s * 4 }} />
            </div>
          ))}
        </div>
      </Section>
      <Section title={t("Conventions", "Quy ước")}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("Where", "Chỗ")}</TableHead>
              <TableHead align="right">{t("Space", "Khoảng")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              [t("Icon and text in a button", "Icon với chữ trong nút"), "6 (gap-1.5)"],
              [t("Label and field", "Nhãn với ô nhập"), "6 (gap-1.5)"],
              [t("Fields in a form", "Các ô trong form"), "16 (gap-4)"],
              [t("Blocks on a page", "Các khối trên trang"), "24 (gap-6)"],
              [t("Page margin, tablet and up", "Lề trang, tablet trở lên"), "24 (px-6)"],
              [t("Page margin, phone", "Lề trang, điện thoại"), "16 (px-4)"],
              [t("Padding in cards, dialogs", "Đệm trong thẻ, dialog"), "16 – 24"],
            ].map(([a, b]) => (
              <TableRow key={a}>
                <TableCell>{a}</TableCell>
                <TableCell align="right" mono>{b}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="text-sm text-dark">
          {t(
            <>Touch targets: 40px at the default size (buttons, inputs, select items). 32px only for buttons in a table row (<C>size="compact"</C>).</>,
            <>Vùng chạm: 40px ở cỡ mặc định (nút, ô nhập, mục select). 32px chỉ cho nút trong hàng bảng (<C>size="compact"</C>).</>,
          )}
        </p>
      </Section>
    </DocPage>
  );
}

const SAMPLE_ICONS: [string, LucideIcon][] = [
  ["Plus", PlusIcon],
  ["Pencil", PencilIcon],
  ["Archive", ArchiveIcon],
  ["ArchiveRestore", ArchiveRestoreIcon],
  ["Eye", EyeIcon],
  ["History", HistoryIcon],
  ["Search", SearchIcon],
  ["X", XIcon],
  ["Check", CheckIcon],
  ["ChevronRight", ChevronRightIcon],
  ["ChevronDown", ChevronDownIcon],
  ["Calendar", CalendarIcon],
  ["Ellipsis", EllipsisIcon],
  ["Upload", UploadIcon],
  ["Download", DownloadIcon],
  ["TriangleAlert", TriangleAlertIcon],
  ["Info", InfoIcon],
  ["CircleCheck", CircleCheckIcon],
  ["Store", StoreIcon],
  ["Users", UsersIcon],
  ["UtensilsCrossed", UtensilsCrossedIcon],
  ["Receipt", ReceiptIcon],
  ["Settings", SettingsIcon],
  ["LogOut", LogOutIcon],
];

export function IconsPage() {
  const t = useT();
  return (
    <DocPage
      title={t("Icons", "Icon")}
      lead={t(
        <>lucide-react, 2px stroke. Size 16 in buttons and tables, 18 for icon-only buttons and the sidebar. Colour follows the text beside it, or <C>text-icon-*</C>.</>,
        <>lucide-react, nét 2px. Cỡ 16 trong nút và bảng, 18 cho nút chỉ có icon và sidebar. Màu theo chữ bên cạnh, hoặc <C>text-icon-*</C>.</>,
      )}
    >
      <Section title={t("Usage", "Dùng")}>
        <Code>{\`import { PlusIcon } from "lucide-react";

<Button><PlusIcon size={16} aria-hidden="true" />New dish</Button>
<Button variant="plain" size="icon" aria-label="Edit Nasi Lemak"><PencilIcon size={18} aria-hidden="true" /></Button>\`}</Code>
        <DoDont
          dos={[
            t("An icon beside text is aria-hidden; an icon alone gives its button an aria-label.", "Icon đi kèm chữ thì aria-hidden; icon đứng một mình thì nút có aria-label."),
            t("One icon per action across the console (Edit is always Pencil).", "Dùng đúng một icon cho một hành động trên toàn console (Edit luôn là Pencil)."),
          ]}
          donts={[t("Mixing in another icon set.", "Trộn icon của bộ khác."), t("An icon button with no tooltip or label.", "Dùng icon làm nút mà không có tooltip hoặc nhãn.")]}
        />
      </Section>
      <Section title={t("Common icons", "Icon hay dùng")}>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {SAMPLE_ICONS.map(([name, Icon]) => {
            return (
              <div key={name} className="flex flex-col items-center gap-2 rounded-xl border border-neutral p-3">
                <Icon size={20} className="text-icon-dark" aria-hidden="true" />
                <span className="text-xs text-neutral">{name}</span>
              </div>
            );
          })}
        </div>
      </Section>
    </DocPage>
  );
}

export function Decisions() {
  const t = useT();
  const lang = useLang();
  return (
    <DocPage
      title={t("Decisions and deviations", "Quyết định và chỗ lệch DS")}
      lead={t("Where this DS differs from Figma 02_Whitelabel Base, and the questions waiting for the DS owner.", "Những chỗ DS này khác Figma 02_Whitelabel Base, và những câu hỏi còn chờ chủ DS.")}
    >
      <Markdown source={lang === "en" ? decisionsEn : decisionsVi} />
    </DocPage>
  );
}
`;export{n as default};
