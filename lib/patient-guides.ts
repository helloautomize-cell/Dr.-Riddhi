import fs from "node:fs";
import path from "node:path";
import type { Block, Inline } from "./answers";

/**
 * Patient Guides: one markdown file per guide in content/patient-guides/.
 * Statically parsed at build time into intro, quick answer, body blocks,
 * key takeaways, FAQs, related reading, references and medical disclaimer.
 */

const DIR = path.join(process.cwd(), "content", "patient-guides");

export type GuideKind = "pillar" | "supporting";

export interface GuideMeta {
  slug: string;
  path: string;
  title: string;
  description: string;
  excerpt: string;
  primaryKeyword: string;
  category: string;
  kind: GuideKind;
  published: string; // ISO date
  icon: string;
  coverBg: string;
  iconColor: string;
  h1: string;
  quick: string;
  minutes: number;
}

export interface Guide extends GuideMeta {
  intro: Inline;
  keyTakeaways: Inline[];
  body: Block[];
  faqs: { q: string; a: string }[];
  related: { href: string; title: string }[];
  references: string[];
  disclaimer: string;
}

export const GUIDE_CATEGORIES = [
  "Period Problems",
  "PCOS and Hormones",
  "Endometriosis",
  "Fibroids",
  "Ovarian Cysts",
  "Pregnancy and Fertility",
  "Health Screening",
  "Vaginal Health and Contraception",
  "Menopause",
] as const;

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

function parseFrontmatter(src: string) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error("Patient guide file is missing frontmatter");
  const fm: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(": ");
    if (i > 0) fm[line.slice(0, i)] = JSON.parse(line.slice(i + 2));
  }
  return { fm, rest: src.slice(m[0].length) };
}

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
      while (i < lines.length && /^\d+\. /.test(lines[i]))
        items.push(lines[i++].replace(/^\d+\. /, "").trim());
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

function parse(slug: string, src: string): Guide {
  const { fm, rest } = parseFrontmatter(src);
  const lines = rest.split("\n");
  const h1Idx = lines.findIndex((l) => l.startsWith("# "));
  if (h1Idx < 0) throw new Error(`${slug}: missing H1`);
  const h1 = lines[h1Idx].slice(2).trim();

  // Intro paragraph(s) between H1 and the first ## section
  const introLines: string[] = [];
  let firstH2 = lines.length;
  for (let i = h1Idx + 1; i < lines.length; i++) {
    if (lines[i].startsWith("## ")) {
      firstH2 = i;
      break;
    }
    if (lines[i].trim()) introLines.push(lines[i].trim());
  }
  const intro = introLines.join(" ").trim();

  // Group into ## sections
  const sections: { h: string; lines: string[] }[] = [];
  for (let i = firstH2; i < lines.length; i++) {
    const l = lines[i];
    if (l.startsWith("## ")) sections.push({ h: l.slice(3).trim(), lines: [] });
    else if (sections.length) sections[sections.length - 1].lines.push(l);
  }

  const take = (name: string, required = true) => {
    const i = sections.findIndex((s) => s.h === name);
    if (i < 0) {
      if (required) throw new Error(`${slug}: missing section "${name}"`);
      return [] as string[];
    }
    return sections.splice(i, 1)[0].lines;
  };

  const quick = take("Quick Answer")
    .filter((l) => l.trim())
    .join(" ")
    .trim();

  const keyTakeaways = take("Key Takeaways")
    .filter((l) => /^- /.test(l))
    .map((l) => l.slice(2).trim());

  const faqLines = take("Frequently Asked Questions");
  const faqs: { q: string; a: string }[] = [];
  for (const l of faqLines) {
    if (l.startsWith("### ")) faqs.push({ q: l.slice(4).trim(), a: "" });
    else if (l.trim() && faqs.length) {
      const f = faqs[faqs.length - 1];
      f.a = (f.a ? `${f.a} ` : "") + l.trim();
    }
  }

  const related = take("Related Reading")
    .map((l) => l.match(/^- \[(.+)\]\((.+)\)$/))
    .filter((m): m is RegExpMatchArray => !!m)
    .map((m) => ({ title: m[1], href: m[2] }));

  const references = take("References", false)
    .filter((l) => /^\d+\. /.test(l))
    .map((l) => l.replace(/^\d+\. /, "").trim());

  let disclaimer =
    "This article is for general information. It does not replace an examination or advice from your own doctor. If you are worried about your symptoms, please see a gynaecologist.";

  const body: Block[] = [];
  for (const s of sections) {
    const cleanLines: string[] = [];
    for (const l of s.lines) {
      const trimmed = l.trim();
      if (trimmed.startsWith("*This article is for general information") && trimmed.endsWith("*")) {
        disclaimer = trimmed.slice(1, -1).trim();
        continue;
      }
      cleanLines.push(l);
    }
    body.push({ t: "h2", text: s.h, id: slugify(s.h) });
    body.push(...toBlocks(cleanLines));
  }

  const words = rest.split(/\s+/).filter(Boolean).length;

  return {
    slug,
    path: `/patient-guides/${slug}/`,
    title: fm.title,
    description: fm.description,
    excerpt: fm.excerpt,
    primaryKeyword: fm.primaryKeyword,
    category: fm.category,
    kind: (fm.kind as GuideKind) ?? "supporting",
    published: fm.published,
    icon: fm.icon,
    coverBg: fm.coverBg,
    iconColor: fm.iconColor,
    h1,
    intro,
    quick,
    minutes: Math.max(1, Math.round(words / 220)),
    keyTakeaways,
    body,
    faqs,
    related,
    references,
    disclaimer,
  };
}

let cache: Guide[] | null = null;

/** All patient guides, newest first (Dec 12 -> Dec 1). */
export function getGuides(): Guide[] {
  if (!cache) {
    cache = fs
      .readdirSync(DIR)
      .filter((f) => f.endsWith(".md"))
      .map((f) => parse(f.replace(/\.md$/, ""), fs.readFileSync(path.join(DIR, f), "utf8")))
      .sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
  }
  return cache;
}

export function getGuide(slug: string): Guide | undefined {
  return getGuides().find((g) => g.slug === slug);
}

/** Lightweight list for hub, sitemap and llms.txt. */
export function getGuideList(): GuideMeta[] {
  return getGuides().map(
    ({
      slug,
      path,
      title,
      description,
      excerpt,
      primaryKeyword,
      category,
      kind,
      published,
      icon,
      coverBg,
      iconColor,
      h1,
      quick,
      minutes,
    }) => ({
      slug,
      path,
      title,
      description,
      excerpt,
      primaryKeyword,
      category,
      kind,
      published,
      icon,
      coverBg,
      iconColor,
      h1,
      quick,
      minutes,
    }),
  );
}
