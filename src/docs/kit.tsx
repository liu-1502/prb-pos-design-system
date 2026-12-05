/* Building blocks of the docs site, made from the DS itself. */
import { CheckIcon, CopyIcon, XIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { highlight } from "sugar-high";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/patterns/table";
import { cn } from "@/lib/utils";
import { useT } from "./i18n";

export function DocPage({
  title,
  lead,
  imports,
  children,
}: {
  title: string;
  lead?: React.ReactNode;
  /** The import line(s) the reader copies, shown under the lead. */
  imports?: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto w-full max-w-[880px] px-6 pt-8 pb-12 max-sm:px-4">
      <h1 className="text-display-xs font-semibold tracking-tight text-dark">{title}</h1>
      {lead && <p className="mt-2 max-w-[680px] text-md text-neutral">{lead}</p>}
      {imports && <Code className="mt-4">{imports}</Code>}
      <div className="mt-8 flex flex-col gap-12">{children}</div>
    </article>
  );
}

/** The DS source on GitHub (public). */
export const REPO_URL = "https://github.com/liu-1502/prb-pos-design-system";

/** A heading's anchor: the same rule as Markdown headings, so search can link to either. */
export const slug = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

export function Section({
  title,
  id,
  children,
  description,
}: {
  title: string;
  id?: string;
  description?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id ?? slug(title)} className="flex scroll-mt-20 flex-col gap-4">
      <div>
        <h2 className="text-lg font-semibold text-dark">{title}</h2>
        {description && <p className="mt-1 text-sm text-neutral">{description}</p>}
      </div>
      {children}
    </section>
  );
}

/** Pull one exported function's source out of a demo file (imported ?raw). */
export function sourceOf(raw: string, name: string) {
  const start = raw.indexOf(`export function ${name}(`);
  if (start < 0) return "";
  const next = raw.indexOf("\nexport function ", start + 1);
  const body = raw.slice(start, next < 0 ? undefined : next).trimEnd();
  // Show the JSX the reader would write: the return statement's contents.
  const ret = body.match(/return \(\n([\s\S]*)\n  \);\n\}$/);
  if (!ret) return body;
  const lines = ret[1].split("\n");
  const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length));
  const jsx = lines.map((l) => l.slice(indent)).join("\n");
  const pre = body.slice(body.indexOf("{") + 1, body.indexOf("return (")).trim();
  return pre ? `${pre.split("\n").map((l) => l.replace(/^  /, "")).join("\n")}\n\n${jsx}` : jsx;
}

export function Code({ children, className }: { children: string; className?: string }) {
  const t = useT();
  const [copied, setCopied] = useState(false);
  const html = useMemo(() => highlight(children), [children]);
  return (
    <div className={cn("group relative", className)}>
      <pre className="overflow-x-auto rounded-xl border border-neutral bg-light p-4 font-mono text-xs leading-5 text-dark">
        <code className="code-hl" dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
      <Button
        variant="plain"
        size="icon-compact"
        aria-label={copied ? t("Copied", "Đã chép") : t("Copy code", "Chép code")}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
        onClick={() => {
          void navigator.clipboard.writeText(children);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1500);
        }}
      >
        {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
      </Button>
    </div>
  );
}

/** A live example with its source on a second tab. */
export function Demo({
  children,
  code,
  className,
  stage = "light",
}: {
  children: React.ReactNode;
  code: string;
  className?: string;
  stage?: "light" | "neutral";
}) {
  return (
    <Tabs defaultValue="preview" variant="underline" className="gap-0">
      <TabsList>
        <TabsTab value="preview">Preview</TabsTab>
        <TabsTab value="code">Code</TabsTab>
      </TabsList>
      <TabsPanel value="preview" className="pt-3">
        <div
          className={cn(
            "flex flex-wrap items-center gap-3 rounded-xl border border-neutral p-6",
            stage === "neutral" ? "bg-neutral-50" : "bg-light",
            className,
          )}
        >
          {children}
        </div>
      </TabsPanel>
      <TabsPanel value="code" className="pt-3">
        <Code>{code}</Code>
      </TabsPanel>
    </Tabs>
  );
}

export type PropRow = { name: string; type: string; default?: string; note?: string };

export function PropsTable({ rows }: { rows: PropRow[] }) {
  const t = useT();
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Prop</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Default</TableHead>
          <TableHead>{t("Notes", "Ghi chú")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.name}>
            <TableCell mono emphasis="strong">{r.name}</TableCell>
            <TableCell mono>{r.type}</TableCell>
            <TableCell mono>{r.default ?? "—"}</TableCell>
            <TableCell>{r.note ?? ""}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

/** Two columns: what to do and what not to, each a short list. */
export function DoDont({ dos, donts }: { dos: React.ReactNode[]; donts: React.ReactNode[] }) {
  const t = useT();
  const col = (items: React.ReactNode[], ok: boolean) => (
    <div
      className={cn(
        "rounded-xl border p-4",
        ok ? "border-success bg-surface-success" : "border-error bg-surface-error",
      )}
    >
      <p className={cn("flex items-center gap-1.5 text-sm font-semibold", ok ? "text-success" : "text-error")}>
        {ok ? <CheckIcon size={16} /> : <XIcon size={16} />}
        {ok ? t("Do", "Nên") : t("Don’t", "Không nên")}
      </p>
      <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-sm text-dark [&_code]:bg-light">
        {items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {col(dos, true)}
      {col(donts, false)}
    </div>
  );
}

/** Inline code in prose. */
export function C({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-md bg-neutral-100 px-1 py-0.5 font-mono text-[0.9em] text-dark">{children}</code>
  );
}
