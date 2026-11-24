import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import Icon from "@/components/Icon";
import AnswersFx from "@/components/AnswersFx";
import { JsonLd, medicalWebPageLd, breadcrumbLd } from "@/lib/schema";
import { site } from "@/lib/site-config";
import { getAnswerList, categoryLabel, formatDate, ANSWER_CATEGORIES } from "@/lib/answers";
import "./answers.css";

const TITLE = "Answers to common gynaecology questions | Dr. Riddhi D. Shah";
const DESCRIPTION =
  "Plain answers by Dr. Riddhi D. Shah to the questions women ask most: periods, PCOS, fibroids, cysts, fertility, screening, menopause and keyhole surgery.";

export const metadata: Metadata = pageMeta({ path: "/answers/", title: TITLE, description: DESCRIPTION });

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function AnswersHub() {
  const answers = getAnswerList();
  const cats = Object.values(ANSWER_CATEGORIES).filter((c) => answers.some((a) => categoryLabel(a.category) === c));

  return (
    <>
      <JsonLd
        data={[
          medicalWebPageLd({ path: "/answers/", title: TITLE, description: DESCRIPTION }),
          breadcrumbLd([{ label: "Home", path: "/" }, { label: "Answers" }]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: answers.map((a, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${site.url}${a.path}`,
              name: a.h1,
            })),
          },
        ]}
      />

      <section className="ans-lh">
        <div className="wrap">
          <nav className="crumbs rv" aria-label="Breadcrumb">
            <Link href="/">Home</Link><i></i><span>Answers</span>
          </nav>
          <div className="ans-lh-in">
            <span className="kick rv" style={d(1)}>Answers</span>
            <h1 className="h1i" style={{ marginTop: 20 }}>
              <span className="ln"><span style={d(1)}>Your questions,</span></span>
              <span className="ln"><span style={d(2)}><em>answered plainly</em></span></span>
            </h1>
            <p className="lead rv" style={d(4)}>
              The questions women ask me most often, each answered in one place: what it usually
              means, which tests help, the options, and when to see a doctor. They prepare you for
              a visit; they do not replace one.
            </p>
          </div>
        </div>
      </section>

      <section className="sec ans-list" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="bar2">
            <div><span className="kick">{answers.length} answers</span><h2 className="h2">Find your <em>question</em></h2></div>
            <div className="chips" id="acats" role="group" aria-label="Filter answers">
              <button className="chip-s" aria-pressed="true" data-c="all">All</button>
              {cats.map((c) => (
                <button className="chip-s" aria-pressed="false" data-c={c} key={c}>{c}</button>
              ))}
            </div>
          </div>
          <div className="ans-grid" id="agrid2">
            {answers.map((a) => (
              <Link className="ans-card sr" data-c={categoryLabel(a.category)} href={a.path} key={a.slug}>
                <span className="ans-top">
                  <span className="cat">{categoryLabel(a.category)}</span>
                  <time dateTime={a.published}>{formatDate(a.published)}</time>
                </span>
                <h3>{a.h1}</h3>
                <p>{a.quick}</p>
                <span className="more">Read the answer · {a.minutes} min <Icon name="i-arrow" width={16} height={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <AnswersFx />
    </>
  );
}
