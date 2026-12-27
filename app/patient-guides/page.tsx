import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import Icon from "@/components/Icon";
import GuidesFx from "@/components/GuidesFx";
import { JsonLd, medicalWebPageLd, breadcrumbLd } from "@/lib/schema";
import { site } from "@/lib/site-config";
import { formatDate } from "@/lib/answers";
import { getGuideList, GUIDE_CATEGORIES } from "@/lib/patient-guides";
import "../answers/answers.css";
import "./guides.css";

const TITLE = "Patient Guides on Women's Health and Fertility | Dr. Riddhi D. Shah";
const DESCRIPTION =
  "Plain-language patient guides by Dr. Riddhi D. Shah on menstrual disorders, PCOS, endometriosis, fibroids, ovarian cysts, fertility, health screening, contraception and menopause, with symptoms, tests and treatment options.";

export const metadata: Metadata = pageMeta({
  path: "/patient-guides/",
  title: TITLE,
  description: DESCRIPTION,
});

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function PatientGuidesHub() {
  const guides = getGuideList();
  const pillars = guides.filter((g) => g.kind === "pillar");
  const supporting = guides.filter((g) => g.kind === "supporting");

  return (
    <>
      <JsonLd
        data={[
          medicalWebPageLd({ path: "/patient-guides/", title: TITLE, description: DESCRIPTION }),
          breadcrumbLd([{ label: "Home", path: "/" }, { label: "Patient Guides" }]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: guides.map((g, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${site.url}${g.path}`,
              name: g.h1,
            })),
          },
        ]}
      />

      <section className="pg-hero">
        <div className="wrap">
          <nav className="crumbs rv" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <i></i>
            <span>Patient Guides</span>
          </nav>
          <div className="pg-hero-in">
            <span className="kick rv" style={d(1)}>
              Patient Guides
            </span>
            <h1 className="h1i" style={{ marginTop: 20 }}>
              <span className="ln">
                <span style={d(1)}>In-depth guides,</span>
              </span>
              <span className="ln">
                <span style={d(2)}>
                  <em>written for patients</em>
                </span>
              </span>
            </h1>
            <p className="lead rv" style={d(4)}>
              Clear, structured guides on period problems, PCOS, endometriosis, fibroids, ovarian cysts,
              fertility, health screening, vaginal health, contraception and menopause: what symptoms mean, which tests a gynaecologist uses, and the treatment options available. Built to help you walk into
              your appointment prepared.
            </p>
          </div>
        </div>
      </section>

      <section className="sec ans-list" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="shead" style={{ marginBottom: 24 }}>
            <div>
              <span className="kick">{pillars.length} pillar guides</span>
              <h2 className="h2">
                Start with the <em>main guides</em>
              </h2>
            </div>
          </div>

          <div className="pg-pillars">
            {pillars.map((g) => (
              <Link className="pg-pillar sr" href={g.path} key={g.slug}>
                <div className="pg-head">
                  <span
                    className="pg-ico"
                    style={{ background: g.coverBg, color: g.iconColor }}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 48 48">
                      <use href={`#${g.icon}`} />
                    </svg>
                  </span>
                  <span className="pg-meta">
                    <span className="pg-kind">Pillar guide</span>
                    <span className="ans-top">
                      <span className="cat">{g.category}</span>
                    </span>
                    <time dateTime={g.published}>{formatDate(g.published)}</time>
                  </span>
                </div>
                <h3>{g.h1}</h3>
                <p>{g.excerpt}</p>
                <span className="more">
                  Read the guide · {g.minutes} min <Icon name="i-arrow" width={16} height={16} />
                </span>
              </Link>
            ))}
          </div>

          <div className="bar2">
            <div>
              <span className="kick">{supporting.length} focused guides</span>
              <h2 className="h2">
                Explore by <em>topic</em>
              </h2>
            </div>
            <div className="chips" id="pgcats" role="group" aria-label="Filter patient guides">
              <button className="chip-s" aria-pressed="true" data-c="all">
                All
              </button>
              {GUIDE_CATEGORIES.map((c) => (
                <button className="chip-s" aria-pressed="false" data-c={c} key={c}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="ans-grid" id="pggrid">
            {supporting.map((g) => (
              <Link className="ans-card sr" data-c={g.category} href={g.path} key={g.slug}>
                <div className="pg-head">
                  <span
                    className="pg-ico"
                    style={{ background: g.coverBg, color: g.iconColor }}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 48 48">
                      <use href={`#${g.icon}`} />
                    </svg>
                  </span>
                  <span className="ans-top">
                    <span className="cat">{g.category}</span>
                    <time dateTime={g.published}>{formatDate(g.published)}</time>
                  </span>
                </div>
                <h3>{g.h1}</h3>
                <p>{g.excerpt}</p>
                <span className="more">
                  Read guide · {g.minutes} min <Icon name="i-arrow" width={16} height={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <GuidesFx />
    </>
  );
}
