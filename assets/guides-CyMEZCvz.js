const n=`import rulesEn from "../../../content/en/rules.md?raw";
import rulesVi from "../../../content/vi/rules.md?raw";
import uxEn from "../../../content/en/ux-writing.md?raw";
import uxVi from "../../../content/vi/ux-writing.md?raw";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/patterns/table";
import {
  TIMEZONE, formatCount, formatDate, formatDateTime, formatList, formatMoney, formatNumber, formatPercent, formatTimeOrDateTime, fromCents, parseDecimal, toCents,
} from "@/lib/format";
import { useLang, useT } from "../i18n";
import { C, Code, DocPage, DoDont, Section } from "../kit";
import { Markdown } from "../markdown";

export function RulesPage() {
  const t = useT();
  const lang = useLang();
  return (
    <DocPage
      title={t("Rules and component picker", "Quy tắc, cây chọn component")}
      lead={t("Eight non-negotiables, then the component for each situation.", "Tám điều không thương lượng, rồi chọn component theo tình huống.")}
    >
      <Markdown source={lang === "en" ? rulesEn : rulesVi} />
    </DocPage>
  );
}

export function UxWritingPage() {
  const t = useT();
  const lang = useLang();
  return (
    <DocPage
      title="UX writing"
      lead={t("Interface copy: English, sentence case, buttons are verbs, errors say how to fix.", "Chữ trên giao diện: tiếng Anh, sentence case, nút là động từ, lỗi nói cách sửa.")}
    >
      <Markdown source={lang === "en" ? uxEn : uxVi} />
    </DocPage>
  );
}

/** One call, the output it gives right now, and what it's for. */
function Calls({ rows }: { rows: [string, string, React.ReactNode][] }) {
  const t = useT();
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("Call", "Gọi")}</TableHead>
          <TableHead>{t("Gives", "Ra")}</TableHead>
          <TableHead>{t("For", "Dùng cho")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(([call, out, note]) => (
          <TableRow key={call}>
            <TableCell>
              <code className="font-mono text-xs text-dark">{call}</code>
            </TableCell>
            <TableCell mono emphasis="strong">{out}</TableCell>
            <TableCell emphasis="quiet">{note}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function FormatPage() {
  const t = useT();
  // Fixed instants, so the examples read the same every day (Malaysia time).
  const at = "2026-12-03T06:30:00Z";
  const now = new Date().toISOString();
  return (
    <DocPage
      title={t("Money, dates, numbers", "Tiền, ngày, số")}
      lead={t(
        <>Everything the user reads as a number goes through <C>@/lib/format</C>: locale en-MY, time zone {TIMEZONE}. Blank or unreadable values show “—”. The outputs below are computed live.</>,
        <>Mọi thứ người dùng đọc như một con số đều đi qua <C>@/lib/format</C>: locale en-MY, múi giờ {TIMEZONE}. Giá trị trống hoặc không đọc được hiện “—”. Kết quả dưới đây được tính trực tiếp.</>,
      )}
      imports={\`import { formatMoney, formatNumber, formatPercent, formatCount, formatDate, formatDateTime, formatTimeOrDateTime, formatList } from "@/lib/format";\`}
    >
      <Section title={t("Money", "Tiền")} description={t("Pass the API's decimal string as it is; don't convert it first.", "Đưa nguyên chuỗi thập phân từ API vào; đừng tự đổi trước.")}>
        <Calls
          rows={[
            [\`formatMoney("4.5")\`, formatMoney("4.5"), t("Prices, totals", "Giá, tổng")],
            [\`formatMoney("0.0425", { precise: true })\`, formatMoney("0.0425", { precise: true }), t("Cost per gram or ml (up to 4 decimals)", "Giá vốn mỗi gram, ml (tối đa 4 số lẻ)")],
            [\`formatMoney(12480, { compact: true })\`, formatMoney(12480, { compact: true }), t("Big figures in a stat tile", "Số lớn trong stat tile")],
            [\`formatMoney(null)\`, formatMoney(null), t("No value yet", "Chưa có giá trị")],
          ]}
        />
      </Section>
      <Section title={t("Numbers and counts", "Số và số đếm")}>
        <Calls
          rows={[
            [\`formatNumber(1234.5)\`, formatNumber(1234.5), t("Quantities", "Số lượng")],
            [\`formatNumber(-3, { signed: true })\`, formatNumber(-3, { signed: true }), t("A change: + or a true minus sign", "Mức thay đổi: + hoặc dấu trừ thật")],
            [\`formatPercent(0.125)\`, formatPercent(0.125), t("Takes a fraction, not 12.5", "Nhận phân số, không phải 12.5")],
            [\`formatCount(1, ["dish", "dishes"])\`, formatCount(1, ["dish", "dishes"]), t("Singular or plural by the number", "Số ít hay số nhiều theo con số")],
            [\`formatCount(48, ["dish", "dishes"])\`, formatCount(48, ["dish", "dishes"]), t("Table footers, summaries", "Chân bảng, tóm tắt")],
          ]}
        />
      </Section>
      <Section title={t("Dates and times", "Ngày và giờ")} description={t(\`Always \${TIMEZONE}, whatever the device's own time zone.\`, \`Luôn theo \${TIMEZONE}, dù máy đặt múi giờ nào.\`)}>
        <Calls
          rows={[
            [\`formatDate("\${at}")\`, formatDate(at), t("Dates in tables and forms", "Ngày trong bảng, form")],
            [\`formatDateTime("\${at}")\`, formatDateTime(at), t("When something happened", "Thời điểm xảy ra")],
            [\`formatTimeOrDateTime(now)\`, formatTimeOrDateTime(now), t("Only the time if it's today, else date and time", "Chỉ giờ nếu là hôm nay, không thì ngày và giờ")],
          ]}
        />
      </Section>
      <Section title={t("Lists", "Danh sách")}>
        <Calls rows={[[\`formatList(["Rice", "Noodles", "Drinks"])\`, formatList(["Rice", "Noodles", "Drinks"]), t("Names in a sentence", "Liệt kê tên trong câu")]]} />
      </Section>
      <Section
        title={t("Adding money up", "Cộng tiền")}
        description={t("Money is added as integer cents, so 0.1 + 0.2 stays 0.30.", "Cộng tiền bằng số nguyên đơn vị sen, để 0.1 + 0.2 vẫn là 0.30.")}
      >
        <Code>{\`const total = toCents("0.10") + toCents("0.20");   // \${toCents("0.10") + toCents("0.20")}
formatMoney(fromCents(total));                      // "\${formatMoney(fromCents(toCents("0.10") + toCents("0.20")))}"
parseDecimal("abc");                                // \${String(parseDecimal("abc"))}: show "—", don't guess\`}</Code>
      </Section>
      <Section title={t("Do / don’t", "Nên / không nên")}>
        <DoDont
          dos={[
            t("Right-align money and numbers in a table and set the cell mono.", "Tiền và số trong bảng căn phải, ô đặt mono."),
            t("Let “—” stand for a missing value.", "Để “—” thay cho giá trị chưa có."),
          ]}
          donts={[
            t(<>Build the string yourself: <C>{\`"RM " + price.toFixed(2)\`}</C>.</>, <>Tự ghép chuỗi: <C>{\`"RM " + price.toFixed(2)\`}</C>.</>),
            t(<><C>toLocaleString()</C> without a locale and time zone: it follows the device.</>, <><C>toLocaleString()</C> không truyền locale và múi giờ: kết quả chạy theo máy.</>),
            t("Add money as floats.", "Cộng tiền bằng số thực."),
          ]}
        />
      </Section>
    </DocPage>
  );
}

export function SkillPage() {
  const t = useT();
  const base = \`\${window.location.origin}\${import.meta.env.BASE_URL}\`;
  return (
    <DocPage
      title={t("Claude skill", "Skill cho Claude")}
      lead={t(
        "The prb-pos-ds skill teaches Claude to use this DS: tokens, the component picker, UX writing. It holds no component code; components install from the registry. The skill’s own text is in Vietnamese.",
        "Skill prb-pos-ds dạy Claude dùng đúng DS này: token, cây chọn component, UX writing. Skill không chứa code component; component cài từ registry.",
      )}
    >
      <Section title={t("Download", "Tải về")}>
        <div>
          <Button render={<a href={\`\${base}prb-pos-ds.skill\`} download />}>{t("Download prb-pos-ds.skill", "Tải prb-pos-ds.skill")}</Button>
        </div>
      </Section>
      <Section title="Claude Code">
        <p className="text-sm text-dark">
          {t(
            <>Unzip the file (it is a zip) to get the <C>prb-pos-ds</C> folder, and copy it to <C>~/.claude/skills/</C> (every project) or <C>{"<project>/.claude/skills/"}</C> (one project). Open a new session; the skill is used when you ask for a screen or copy. Or name it: “use the prb-pos-ds skill”.</>,
            <>Giải nén file (là zip) được thư mục <C>prb-pos-ds</C>, chép vào <C>~/.claude/skills/</C> (mọi dự án) hoặc <C>{"<dự-án>/.claude/skills/"}</C> (một dự án). Mở phiên mới; skill tự dùng khi bạn nhờ dựng màn hay viết copy. Gọi tên: “dùng skill prb-pos-ds”.</>,
          )}
        </p>
        <Code>{\`unzip prb-pos-ds.skill -d ~/.claude/skills/\`}</Code>
      </Section>
      <Section title={t("Claude on the web or app", "Claude trên web hoặc app")}>
        <p className="text-sm text-dark">
          {t(
            <>In Claude’s settings, open Skills and upload <C>prb-pos-ds.skill</C>. The section’s name may differ by version; if you can’t find it, ask your organisation’s admin.</>,
            <>Vào phần cài đặt của Claude, mục Skills, tải lên file <C>prb-pos-ds.skill</C>. Tên mục có thể khác theo phiên bản; không thấy thì hỏi quản trị tổ chức.</>,
          )}
        </p>
      </Section>
      <Section title={t("A project rule (no skill needed)", "Rule cho dự án (không cần skill)")}>
        <p className="text-sm text-dark">
          {t(
            <>Install a short rule into <C>.claude/rules/prb-ds.md</C> from the registry; Claude Code reads it in every session in the project.</>,
            <>Cài rule ngắn vào <C>.claude/rules/prb-ds.md</C> qua registry; Claude Code đọc nó ở mọi phiên trong dự án.</>,
          )}
        </p>
        <Code>{\`npx shadcn@latest add \${base}r/prb-rules.json\`}</Code>
      </Section>
    </DocPage>
  );
}
`;export{n as default};
