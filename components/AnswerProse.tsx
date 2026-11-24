import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site-config";
import type { Block } from "@/lib/answers";

/** Inline markdown used by answer pages: [links](/path/) and **bold**. */
export function Md({ text }: { text: string }) {
  const src = text.replaceAll("{phone}", site.phones[0].label);
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      out.push(
        href.startsWith("/") ? (
          <Link key={k++} href={href}>{m[1]}</Link>
        ) : (
          <a key={k++} href={href} target="_blank" rel="noopener">{m[1]}</a>
        ),
      );
    } else {
      out.push(<b key={k++}>{m[3]}</b>);
    }
    last = re.lastIndex;
  }
  if (last < src.length) out.push(src.slice(last));
  return <>{out}</>;
}

/** Renders parsed answer body blocks inside the article .prose column. */
export default function AnswerProse({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h2":
            return <h2 key={i} id={b.id}>{b.text}</h2>;
          case "h3":
            return <h3 key={i}>{b.text}</h3>;
          case "p":
            return b.callout ? (
              <p key={i} className="callout">
                <Md text={b.text} />
                <br />
                <small className="ans-sig">{site.doctor}</small>
              </p>
            ) : (
              <p key={i}><Md text={b.text} /></p>
            );
          case "ul":
            return <ul key={i}>{b.items.map((it, j) => <li key={j}><Md text={it} /></li>)}</ul>;
          case "ol":
            return <ol key={i} className="ans-ol">{b.items.map((it, j) => <li key={j}><Md text={it} /></li>)}</ol>;
          case "table":
            return (
              <div key={i} className="ans-tbl" role="region" aria-label={b.head.join(", ")} tabIndex={0}>
                <table>
                  <thead><tr>{b.head.map((h, j) => <th key={j} scope="col"><Md text={h} /></th>)}</tr></thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>{r.map((c, x) => <td key={x}><Md text={c} /></td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </>
  );
}
