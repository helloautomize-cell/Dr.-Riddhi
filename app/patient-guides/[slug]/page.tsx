import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/meta";
import Icon from "@/components/Icon";
import ArticleFx from "@/components/ArticleFx";
import AnswerProse, { Md } from "@/components/AnswerProse";
import { site } from "@/lib/site-config";
import { JsonLd, breadcrumbLd, faqPageLd, CLINIC_ID, DOCTOR_ID, SITE_ID } from "@/lib/schema";
import { formatDate } from "@/lib/answers";
import { getGuide, getGuideList } from "@/lib/patient-guides";
import "../../learn/article.css";
import "../../answers/answers.css";
import "../guides.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return getGuideList().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  const meta = pageMeta({
    path: g.path,
    title: g.title,
    description: g.description,
    type: "article",
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: g.published,
      modifiedTime: g.published,
      authors: [site.doctor],
    },
  };
}

const d = (n: number) => ({ "--d": n }) as CSSProperties;

const relKind = (href: string) =>
  href.startsWith("/patient-guides/")
    ? "Patient Guide"
    : href.startsWith("/answers/")
      ? "Answer"
      : href.startsWith("/learn/")
        ? "Article"
        : href.startsWith("/your-first-visit")
          ? "First Visit"
          : "Treatment";

export default async function PatientGuideRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const url = `${site.url}${g.path}`;
  const kindLabel = g.kind === "pillar" ? "Pillar Guide" : "Patient Guide";

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "MedicalWebPage",
            "@id": `${url}#page`,
            url,
            name: g.h1,
            headline: g.title,
            description: g.description,
            inLanguage: "en-IN",
            datePublished: g.published,
            dateModified: g.published,
            lastReviewed: g.published,
            about: { "@type": "MedicalCondition", name: g.primaryKeyword },
            mainEntityOfPage: url,
            isPartOf: { "@id": SITE_ID },
            author: {
              "@type": "Person",
              "@id": DOCTOR_ID,
              name: site.doctor,
              jobTitle: site.role,
            },
            reviewedBy: { "@id": DOCTOR_ID },
            publisher: { "@id": CLINIC_ID },
            medicalAudience: { "@type": "MedicalAudience", audienceType: "Patient" },
          },
          breadcrumbLd([
            { label: "Home", path: "/" },
            { label: "Patient Guides", path: "/patient-guides/" },
            { label: g.h1 },
          ]),
          faqPageLd(
            g.faqs.map((f) => ({
              q: f.q,
              a: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
            })),
          ),
        ]}
      />

      <div className="rp" id="rp"></div>

      <section className="ah2 pg-art-hero">
        <div className="wrap">
          <nav className="crumbs rv" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <i></i>
            <Link href="/patient-guides/">Patient Guides</Link>
            <i></i>
            <span>{g.category}</span>
          </nav>
          <div className="in3">
            <span className="kick rv" style={d(1)}>
              {kindLabel} · {g.category} · {g.minutes} min read
            </span>
            <h1 className="h1i" style={{ marginTop: 18 }}>
              <span className="ln">
                <span style={d(1)}>{g.h1}</span>
              </span>
            </h1>
            <div className="auth ans-auth rv" style={d(4)}>
              <span>
                <b>{site.doctor}</b>
                Published <time dateTime={g.published}>{formatDate(g.published)}</time>
              </span>
            </div>
          </div>
          <div
            className="cover rv"
            style={{ ...d(5), background: g.coverBg }}
            aria-hidden="true"
          >
            <span className="orb2" style={{ width: "60%", aspectRatio: "1" }}></span>
            <span className="orb2" style={{ width: "40%", aspectRatio: "1" }}></span>
            <span className="fl" style={{ left: "22%", top: "30%" }}></span>
            <span
              className="fl"
              style={{
                right: "24%",
                top: "60%",
                animationDelay: "1.5s",
                background: "var(--blush)",
              }}
            ></span>
            <span
              className="fl"
              style={{
                left: "36%",
                bottom: "16%",
                animationDelay: "3s",
                width: 12,
                height: 12,
              }}
            ></span>
            <svg className="big" viewBox="0 0 48 48" style={{ color: g.iconColor }}>
              <use href={`#${g.icon}`} />
            </svg>
          </div>
        </div>
      </section>

      <div className="wrap art2">
        <aside className="share" aria-label="Share">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${g.h1} ${url}`)}`}
            aria-label="Share on WhatsApp"
            target="_blank"
            rel="noopener"
          >
            <Icon name="i-wa" />
          </a>
          <a href="#top" aria-label="Back to top">
            <Icon name="i-doc" />
          </a>
        </aside>

        <article className="prose">
          <div className="brief">
            <span className="lbl">Quick answer</span>
            <p className="ans-quick">
              <Md text={g.quick} />
            </p>
          </div>

          {g.intro && (
            <p className="lead2">
              <Md text={g.intro} />
            </p>
          )}

          <AnswerProse blocks={g.body} />

          {g.keyTakeaways.length > 0 && (
            <div className="pg-takeaways">
              <span className="lbl">Key takeaways</span>
              <ul>
                {g.keyTakeaways.map((k, i) => (
                  <li key={i}>
                    <Md text={k} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          <h2 id="faq">Frequently asked questions</h2>
          <div className="qa">
            {g.faqs.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <i>
                    <Icon name="i-plus" width={18} height={18} />
                  </i>
                </summary>
                <p>
                  <Md text={f.a} />
                </p>
              </details>
            ))}
          </div>

          <div className="revbox ans-rev" style={{ marginTop: 36 }}>
            <div>
              <b>Written and reviewed by {site.doctor}</b>
              {site.qualifications}, MMC Reg. No. {site.registration}. Published{" "}
              {formatDate(g.published)}
            </div>
          </div>

          <p className="ans-disc">
            <b>Medical disclaimer.</b> {g.disclaimer}
          </p>

          {g.references.length > 0 && (
            <div className="sources">
              <b>Medical sources</b>
              <ol>
                {g.references.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>
          )}
        </article>
      </div>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="shead">
            <div>
              <span className="kick">Keep reading</span>
              <h2 className="h2">
                Related <em>guides</em>
              </h2>
            </div>
          </div>
          <div className="rel ans-rel" data-stagger>
            {g.related.map((r) => (
              <Link className="sr" href={r.href} key={r.href}>
                <small>{relKind(r.href)}</small>
                <b>{r.title}</b>
                <span className="more">
                  Read <Icon name="i-arrow" width={16} height={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ArticleFx />
    </>
  );
}
