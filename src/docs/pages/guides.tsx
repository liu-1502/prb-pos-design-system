import rulesEn from "../../../content/en/rules.md?raw";
import rulesVi from "../../../content/vi/rules.md?raw";
import uxEn from "../../../content/en/ux-writing.md?raw";
import uxVi from "../../../content/vi/ux-writing.md?raw";
import { Button } from "@/components/ui/button";
import { useLang, useT } from "../i18n";
import { C, Code, DocPage, Section } from "../kit";
import { Markdown } from "../markdown";

export function RulesPage() {
  const t = useT();
  const lang = useLang();
  return (
    <DocPage
      title={t("Rules and component picker", "Quy tắc, cây chọn component")}
      lead={t("Seven non-negotiables, then the component for each situation.", "Bảy điều không thương lượng, rồi chọn component theo tình huống.")}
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

export function SkillPage() {
  const t = useT();
  const base = `${window.location.origin}${import.meta.env.BASE_URL}`;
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
          <Button render={<a href={`${base}prb-pos-ds.skill`} download />}>{t("Download prb-pos-ds.skill", "Tải prb-pos-ds.skill")}</Button>
        </div>
      </Section>
      <Section title="Claude Code">
        <p className="text-sm text-dark">
          {t(
            <>Unzip the file (it is a zip) to get the <C>prb-pos-ds</C> folder, and copy it to <C>~/.claude/skills/</C> (every project) or <C>{"<project>/.claude/skills/"}</C> (one project). Open a new session; the skill is used when you ask for a screen or copy. Or name it: “use the prb-pos-ds skill”.</>,
            <>Giải nén file (là zip) được thư mục <C>prb-pos-ds</C>, chép vào <C>~/.claude/skills/</C> (mọi dự án) hoặc <C>{"<dự-án>/.claude/skills/"}</C> (một dự án). Mở phiên mới; skill tự dùng khi bạn nhờ dựng màn hay viết copy. Gọi tên: “dùng skill prb-pos-ds”.</>,
          )}
        </p>
        <Code>{`unzip prb-pos-ds.skill -d ~/.claude/skills/`}</Code>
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
        <Code>{`npx shadcn@latest add ${base}r/prb-rules.json`}</Code>
      </Section>
    </DocPage>
  );
}
