import InlineCta from "@/components/InlineCta";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/meta";
import Icon from "@/components/Icon";
import ArticleFx from "@/components/ArticleFx";
import AnswerProse, { Md } from "@/components/AnswerProse";
import { site } from "@/lib/site-config";
import { BOOK_HREF } from "@/lib/nav";
import { JsonLd, breadcrumbLd, faqPageLd, CLINIC_ID, DOCTOR_ID, SITE_ID } from "@/lib/schema";
import { getAnswer, getAnswerList, categoryLabel, formatDate } from "@/lib/answers";
import "../../learn/article.css";
import "../answers.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAnswerList().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getAnswer(slug);
  if (!a) return {};
  const meta = pageMeta({ path: a.path, title: a.title, description: a.description, type: "article" });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: a.published, modifiedTime: a.published, authors: [site.doctor] },
  };
}

const d = (n: number) => ({ "--d": n }) as CSSProperties;

/** Label for a related-reading card, from where the link points. */
const relKind = (href: string) =>
  href.startsWith("/answers/") ? "Answer" : href.startsWith("/learn/") ? "Article" : "Treatment";

export default async function AnswerRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getAnswer(slug);
  if (!a) notFound();
  const url = `${site.url}${a.path}`;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "MedicalWebPage",
            "@id": `${url}#page`,
            url,
            name: a.h1,
            headline: a.title,
            description: a.description,
            inLanguage: "en-IN",
            datePublished: a.published,
            dateModified: a.published,
            lastReviewed: a.published,
            about: { "@type": "MedicalCondition", name: a.primaryKeyword },
            mainEntityOfPage: url,
            isPartOf: { "@id": SITE_ID },
            author: { "@type": "Person", "@id": DOCTOR_ID, name: site.doctor, jobTitle: site.role },
            reviewedBy: { "@id": DOCTOR_ID },
            publisher: { "@id": CLINIC_ID },
            medicalAudience: { "@type": "MedicalAudience", audienceType: "Patient" },
          },
          breadcrumbLd([
            { label: "Home", path: "/" },
            { label: "Answers", path: "/answers/" },
            { label: a.h1 },
          ]),
          faqPageLd(a.faqs),
        ]}
      />
      <div className="rp" id="rp"></div>
      <section className="ah2 ans-hero">
        <div className="wrap">
          <nav className="crumbs rv" aria-label="Breadcrumb">
            <Link href="/">Home</Link><i></i><Link href="/answers/">Answers</Link><i></i><span>{categoryLabel(a.category)}</span>
          </nav>
          <div className="in3">
            <span className="kick rv" style={d(1)}>{categoryLabel(a.category)} · {a.minutes} min read</span>
            <h1 className="h1i ans-h1" style={{ marginTop: 18 }}>
              <span className="ln"><span style={d(1)}>{a.h1}</span></span>
            </h1>
            <div className="auth ans-auth rv" style={d(4)}>
              <span><b>{site.doctor}</b>Published <time dateTime={a.published}>{formatDate(a.published)}</time></span>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap art2">
        <aside className="share" aria-label="Share">
          <a href={`https://wa.me/?text=${encodeURIComponent(`${a.h1} ${url}`)}`} aria-label="Share on WhatsApp" target="_blank" rel="noopener"><Icon name="i-wa" /></a>
          <a href="#top" aria-label="Back to top"><Icon name="i-doc" /></a>
        </aside>
        <article className="prose">
          <div className="brief">
            <span className="lbl">Quick answer</span>
            <p className="ans-quick"><Md text={a.quick} /></p>
          </div>
          {a.keyPoints.length > 0 && (
            <div className="ans-kp">
              <span className="lbl">Key points</span>
              <ul>{a.keyPoints.map((k, i) => <li key={i}><Md text={k} /></li>)}</ul>
            </div>
          )}

          {(() => {
            // Booking prompt after the "when to see a doctor" section, else mid-article.
            const hs = a.body.map((b, i) => (b.t === "h2" ? i : -1)).filter((i) => i >= 0);
            if (hs.length < 4) return <AnswerProse blocks={a.body} />;
            const hit = hs.findIndex((i) => /when (to|should)|see a doctor|red flag|warning|urgent/i.test((a.body[i] as { text: string }).text));
            const k = hit >= 0 && hit + 1 < hs.length ? hit + 1 : Math.ceil(hs.length / 2);
            const cut = hs[Math.max(2, k)] ?? hs[hs.length - 1];
            return (
              <>
                <AnswerProse blocks={a.body.slice(0, cut)} />
                <InlineCta
                  title="Want to talk this through with Dr. Riddhi?"
                  text="Every body is different. A visit lets her examine you and answer this for your own situation."
                  topic={a.h1}
                />
                <AnswerProse blocks={a.body.slice(cut)} />
              </>
            );
          })()}

          <h2 id="faq">Frequently asked questions</h2>
          <div className="qa">
            {a.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<i><Icon name="i-plus" width={18} height={18} /></i></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>

          <div className="revbox ans-rev" style={{ marginTop: 36 }}>
            <div><b>Written and reviewed by {site.doctor}</b>{site.qualifications}, MMC Reg. No. {site.registration}. Published {formatDate(a.published)}</div>
          </div>
          <div className="cta" style={{ display: "flex", flexWrap: "wrap", gap: 12, margin: "28px 0" }}>
            <Link className="btn b-pink" href={BOOK_HREF}>
              Book a consultation{" "}
              <span className="ar">
                <Icon name="i-arrow" width={16} height={16} />
              </span>
            </Link>
            <a className="btn b-line" href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(`Hello, I have a question about: ${a.h1}`)}`} target="_blank" rel="noopener">
              <Icon name="i-wa" /> Ask on WhatsApp
            </a>
          </div>
          <p className="ans-disc"><b>Medical disclaimer.</b> {a.disclaimer}</p>
          <div className="sources">
            <b>References</b>
            <ol>{a.references.map((s, i) => <li key={i}>{s}</li>)}</ol>
          </div>
        </article>
      </div>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="shead"><div><span className="kick">Keep reading</span><h2 className="h2">Related <em>reading</em></h2></div></div>
          <div className="rel ans-rel" data-stagger>
            {a.related.map((r) => (
              <Link className="sr" href={r.href} key={r.href}>
                <small>{relKind(r.href)}</small>
                <b>{r.title}</b>
                <span className="more">Read <Icon name="i-arrow" width={16} height={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ArticleFx />
    </>
  );
}
