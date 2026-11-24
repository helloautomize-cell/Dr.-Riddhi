import fs from "node:fs";
import path from "node:path";

/**
 * Answer pages: one markdown file per page in content/answers/.
 * Read at build time (every page is statically generated) and parsed into
 * the parts the answer template renders: quick answer, key points, body
 * blocks, FAQs, related reading, references and disclaimer.
 */

const DIR = path.join(process.cwd(), "content", "answers");

export type Inline = string;

export type Block =
  | { t: "h2"; text: string; id: string }
  | { t: "h3"; text: string }
  | { t: "p"; text: Inline; callout?: boolean }
  | { t: "ul"; items: Inline[] }
  | { t: "ol"; items: Inline[] }
  | { t: "table"; head: Inline[]; rows: Inline[][] };

export interface AnswerMeta {
  slug: string;
  path: string;
  title: string;
  description: string;
  primaryKeyword: string;
  category: string;
  published: string; // ISO date
  h1: string;
  quick: string;
  minutes: number;
}

export interface Answer extends AnswerMeta {
  keyPoints: Inline[];
  body: Block[];
  faqs: { q: string; a: string }[];
  related: { href: string; title: string }[];
  references: string[];
  disclaimer: string;
}

/** Short category labels used for chips and the hub filter. */
export const ANSWER_CATEGORIES: Record<string, string> = {
  "Periods and endometriosis": "Periods",
  PCOS: "PCOS",
  "Fibroids and ovarian cysts": "Fibroids and cysts",
  "Pregnancy plans and fertility": "Pregnancy plans",
  "Screening and infections": "Screening",
  Menopause: "Menopause",
  "Keyhole surgery": "Surgery",
};

export const categoryLabel = (c: string) => ANSWER_CATEGORIES[c] ?? c;

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

function parseFrontmatter(src: string) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error("Answer file is missing frontmatter");
  const fm: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(": ");
    if (i > 0) fm[line.slice(0, i)] = JSON.parse(line.slice(i + 2));
  }
  return { fm, rest: src.slice(m[0].length) };
}

/** Splits markdown lines into blocks (headings, paragraphs, lists, tables). */
function toBlocks(lines: string[]): Block[] {
  const out: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      out.push({ t: "h3", text: line.slice(4).trim() });
      i++;
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        const cells = lines[i]
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((c) => c.trim());
        if (!cells.every((c) => /^:?-{3,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      out.push({ t: "table", head: rows[0] ?? [], rows: rows.slice(1) });
      continue;
    }
    if (/^- /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^- /.test(lines[i])) items.push(lines[i++].slice(2).trim());
      out.push({ t: "ul", items });
      continue;
    }
    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\. /, "").trim());
      out.push({ t: "ol", items });
      continue;
    }
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(### |\||- |\d+\. )/.test(lines[i])
    )
      para.push(lines[i++].trim());
    out.push({ t: "p", text: para.join(" ") });
  }
  return out;
}

function parse(slug: string, src: string): Answer {
  const { fm, rest } = parseFrontmatter(src);
  const lines = rest.split("\n");
  const h1Line = lines.find((l) => l.startsWith("# "));
  if (!h1Line) throw new Error(`${slug}: missing H1`);

  // Group the file into ## sections.
  const sections: { h: string; lines: string[] }[] = [];
  for (const l of lines) {
    if (l.startsWith("## ")) sections.push({ h: l.slice(3).trim(), lines: [] });
    else if (sections.length) sections[sections.length - 1].lines.push(l);
  }
  const take = (name: string) => {
    const i = sections.findIndex((s) => s.h === name);
    if (i < 0) throw new Error(`${slug}: missing section "${name}"`);
    return sections.splice(i, 1)[0].lines;
  };

  const quickLines = take("Quick answer");
  const quick = quickLines.filter((l) => l.trim() && !l.startsWith(">")).join(" ").trim();
  const keyPoints = quickLines
    .filter((l) => l.startsWith("> - "))
    .map((l) => l.slice(4).trim());

  const faqLines = take("Frequently asked questions");
  const faqs: { q: string; a: string }[] = [];
  for (const l of faqLines) {
    if (l.startsWith("### ")) faqs.push({ q: l.slice(4).trim(), a: "" });
    else if (l.trim() && faqs.length) {
      const f = faqs[faqs.length - 1];
      f.a = (f.a ? `${f.a} ` : "") + l.trim();
    }
  }

  const related = take("Related reading")
    .map((l) => l.match(/^- \[(.+)\]\((.+)\)$/))
    .filter((m): m is RegExpMatchArray => !!m)
    .map((m) => ({ title: m[1], href: m[2] }));

  const references = take("References")
    .filter((l) => /^\d+\. /.test(l))
    .map((l) => l.replace(/^\d+\. /, "").trim());

  const disclaimer = take("Medical disclaimer").join(" ").trim();

  const body: Block[] = [];
  for (const s of sections) {
    body.push({ t: "h2", text: s.h, id: slugify(s.h) });
    const blocks = toBlocks(s.lines);
    if (s.h === "Doctor's note")
      blocks.forEach((b) => b.t === "p" && (b.callout = true));
    body.push(...blocks);
  }

  const words = rest
    .split(/\s+/)
    .filter(Boolean).length;

  return {
    slug,
    path: `/answers/${slug}/`,
    title: fm.title,
    description: fm.description,
    primaryKeyword: fm.primaryKeyword,
    category: fm.category,
    published: fm.published,
    h1: h1Line.slice(2).trim(),
    quick,
    minutes: Math.max(1, Math.round(words / 220)),
    keyPoints,
    body,
    faqs,
    related,
    references,
    disclaimer,
  };
}

let cache: Answer[] | null = null;

/** All answers, newest first. */
export function getAnswers(): Answer[] {
  if (!cache) {
    cache = fs
      .readdirSync(DIR)
      .filter((f) => f.endsWith(".md"))
      .map((f) => parse(f.replace(/\.md$/, ""), fs.readFileSync(path.join(DIR, f), "utf8")))
      .sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
  }
  return cache;
}

export function getAnswer(slug: string): Answer | undefined {
  return getAnswers().find((a) => a.slug === slug);
}

/** Lightweight list for hubs, sitemap and llms.txt. */
export function getAnswerList(): AnswerMeta[] {
  return getAnswers().map(
    ({ slug, path, title, description, primaryKeyword, category, published, h1, quick, minutes }) => ({
      slug, path, title, description, primaryKeyword, category, published, h1, quick, minutes,
    }),
  );
}

/** "1 November 2026" from an ISO date, independent of server timezone. */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}
