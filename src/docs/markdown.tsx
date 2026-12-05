/*
 * A small Markdown renderer for the guideline pages (content/*.md), so the
 * docs and the Claude skill read the same files. It covers what those files
 * use: headings, paragraphs, lists, tables, code blocks, inline code, bold,
 * links. Tables render as the DS Table.
 */
import { Fragment } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/patterns/table";
import { C, Code } from "./kit";

function inline(text: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push(<C key={m.index}>{m[1]}</C>);
    else if (m[2] !== undefined) out.push(<strong key={m.index} className="font-semibold">{inline(m[2])}</strong>);
    else
      out.push(
        <a key={m.index} href={m[4]} className="text-link underline-offset-2 hover:text-link-hover hover:underline">
          {m[3]}
        </a>,
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const cells = (line: string) =>
  line.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"));

export function Markdown({ source, skipTitle = true }: { source: string; skipTitle?: boolean }) {
  const lines = source.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.startsWith("```")) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) body.push(lines[i++]);
      i++;
      blocks.push(<Code key={i}>{body.join("\n")}</Code>);
      continue;
    }
    const h = line.match(/^(#{1,4}) (.*)/);
    if (h) {
      i++;
      const level = h[1].length;
      if (level === 1) { if (!skipTitle) blocks.push(<h1 key={i} className="text-display-xs font-semibold">{h[2]}</h1>); continue; }
      const id = h[2].toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
      blocks.push(
        level === 2 ? (
          <h2 key={i} id={id} className="mt-6 scroll-mt-20 text-lg font-semibold text-dark first:mt-0">{inline(h[2])}</h2>
        ) : (
          <h3 key={i} id={id} className="mt-2 scroll-mt-20 text-md font-semibold text-dark">{inline(h[2])}</h3>
        ),
      );
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        if (!/^\|[\s:|-]+\|$/.test(lines[i].trim())) rows.push(cells(lines[i]));
        i++;
      }
      const [head, ...body] = rows;
      blocks.push(
        <Table key={i}>
          <TableHeader>
            <TableRow>{head.map((c, k) => <TableHead key={k}>{inline(c)}</TableHead>)}</TableRow>
          </TableHeader>
          <TableBody>
            {body.map((r, k) => (
              <TableRow key={k}>{r.map((c, j) => <TableCell key={j}>{inline(c)}</TableCell>)}</TableRow>
            ))}
          </TableBody>
        </Table>,
      );
      continue;
    }
    const list = line.match(/^(\s*)(-|\d+\.) /);
    if (list) {
      const ordered = list[2] !== "-";
      const items: string[] = [];
      while (i < lines.length && /^(-|\d+\.) /.test(lines[i])) {
        let item = lines[i].replace(/^(-|\d+\.) /, "");
        i++;
        while (i < lines.length && /^ {2,}\S/.test(lines[i])) item += " " + lines[i++].trim();
        items.push(item);
      }
      const Tag = ordered ? "ol" : "ul";
      blocks.push(
        <Tag key={i} className={`flex flex-col gap-1.5 pl-5 text-sm text-dark ${ordered ? "list-decimal" : "list-disc"}`}>
          {items.map((it, k) => <li key={k}>{inline(it)}</li>)}
        </Tag>,
      );
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#|\||```|- |\d+\. )/.test(lines[i])) para.push(lines[i++]);
    blocks.push(<p key={i} className="text-sm text-dark">{inline(para.join(" "))}</p>);
  }
  return <div className="flex flex-col gap-4">{blocks.map((b, k) => <Fragment key={k}>{b}</Fragment>)}</div>;
}
