import InlineCta from "@/components/InlineCta";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { JsonLd, medicalWebPageLd, breadcrumbLd } from "@/lib/schema";
import Link from "next/link";
import Icon from "@/components/Icon";
import AboutFx from "@/components/AboutFx";
import CertGallery, { type CertItem } from "@/components/CertGallery";
import { VideoFeature } from "@/components/VideoGallery";
import { site } from "@/lib/site-config";
import { VIDEOS } from "@/lib/videos";
import "./about.css";

export const metadata: Metadata = pageMeta({
  path: "/about/",
  title: "About Dr. Riddhi D. Shah | Gynaecologist in Borivali West",
  description:
    "Dr. Riddhi D. Shah, MBBS, DNB (OBGY), FMAS, Adv. Dip. ART (Germany), gynaecologist and laparoscopic surgeon at Mumbai Gastro-Liver and Gynaec Centre, Borivali West.",
});

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

const ABOUT_VIDEO = VIDEOS.find((v) => v.slug === "condom-mistakes")!;

/** Certificates in the display order the clinic asked for. */
const CERTS: CertItem[] = [
  { file: "05-mbbs-pravara", caption: "MBBS, Pravara Institute of Medical Sciences, Loni", alt: "MBBS degree certificate, Pravara Institute of Medical Sciences", kind: "Degree" },
  { file: "02-mmc-registration", caption: "MMC registration, 2017", alt: "Maharashtra Medical Council registration certificate, Reg. No. 2017/04/0844", kind: "Registration", feat: true, meta: `Reg. No. ${site.registration} · Maharashtra Medical Council` },
  { file: "03-dnb-residency-byculla", caption: "DNB residency, Central Railway hospital, Byculla", alt: "DNB residency certificate, Dr Babasaheb Ambedkar Memorial Hospital, Byculla", kind: "Residency" },
  { file: "01-nbems-dnb-obgy", caption: "DNB (OBGY), National Board of Examinations", alt: "DNB Obstetrics and Gynaecology certificate, National Board of Examinations", kind: "Degree" },
  { file: "08-mmc-additional-qualification", caption: "MMC additional qualification", alt: "MMC additional qualification registration certificate", kind: "Registration" },
  { file: "10-mogs-2020-paper", caption: "Paper presented, 48th MOGS conference, 2020", alt: "Certificate for paper presented at the 48th MOGS Annual Conference, 2020", kind: "Award" },
  { file: "07-fellowship-womens-hospital", caption: "FMAS, laparoscopy fellowship, Womens Hospital, Khar", alt: "Clinical fellowship certificate in gynaecological laparoscopic surgery, Womens Hospital, Khar", kind: "Fellowship" },
  { file: "04-registrar-bmc-kandivali", caption: "Registrar, OBGY, BMC hospital, Kandivali", alt: "Registrar certificate, Dr Babasaheb Ambedkar Municipal General Hospital, Kandivali", kind: "Experience" },
  { file: "06-laparoscopy-training-pandit", caption: "Operative laparoscopy training, Pandit Hospital", alt: "Training certificate in operative laparoscopy, gynaecological laparoscopy and hysteroscopy, Pandit Hospital", kind: "Training" },
  { file: "09-uksh-kiel-art-diploma", caption: "Adv. Diploma, ART and Reproductive Medicine, Kiel", alt: "Advanced Diploma in ART and Reproductive Medicine, University Hospital Schleswig-Holstein, Kiel", kind: "Diploma" },
  { file: "11-registrar-cloudnine", caption: "Gynaecologist, OBGY, Cloudnine Hospital", alt: "Experience certificate, Cloudnine Hospital", kind: "Experience" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          medicalWebPageLd({ path: "/about/", title: "About Dr. Riddhi D. Shah | Gynaecologist in Borivali West", description: "Dr. Riddhi D. Shah, MBBS, DNB (OBGY), FMAS, Adv. Dip. ART (Germany), gynaecologist and laparoscopic surgeon at Mumbai Gastro-Liver and Gynaec Centre, Borivali West." }),
          breadcrumbLd([{ label: "Home", path: "/" }, { label: "About Dr. Riddhi" }]),
        ]}
      />

      <section className="ah">
        <div className="wrap">
          <nav className="crumbs rv" aria-label="Breadcrumb">
            <Link href="/">Home</Link><i></i><span>About Dr. Riddhi</span>
          </nav>
          <div className="g">
            <div>
              <span className="kick rv" style={d(1)}>Gynaecologist · Laparoscopic surgeon</span>
              <h1 className="h1i" style={{ marginTop: 20 }}>
                <span className="ln"><span style={d(1)}><span className="sm">Dr.</span></span></span>
                <span className="ln"><span style={d(2)}>Riddhi D.</span></span>
                <span className="ln"><span style={d(3)}><em>Shah</em></span></span>
              </h1>
              <p className="lead rv" style={d(5)}>
                I look after women at every stage, from a first period problem to planning a
                pregnancy, menopause and keyhole surgery. I practise at {site.clinic} in Borivali
                West, and consult at KHMS in Kandivali West and GSM in Borivali West. Online,
                I explain women&apos;s health in plain words.
              </p>
              <div className="facts rv" style={d(6)}>
                <div><span className="fi"><Icon name="i-cap" /></span><div><small>Qualifications</small><b>{site.qualifications}</b></div></div>
                <div><span className="fi"><Icon name="i-id" /></span><div><small>Registration</small><b>MMC Reg. No. {site.registration}</b></div></div>
                <div><span className="fi"><Icon name="i-lang" /></span><div><small>Languages</small><b>{site.languages?.join(", ") ?? "English, Hindi, Gujarati, Marathi"}</b></div></div>
                <div><span className="fi"><Icon name="i-pin" /></span><div><small>Consults at</small><b>Borivali West &amp; Kandivali West</b></div></div>
              </div>
              <div className="cta rv" style={d(7)}>
                <Link className="btn b-pink" href="/contact/#book">Book a consultation <span className="ar"><Icon name="i-arrow" width={16} height={16} /></span></Link>
                <a className="btn b-line" href="#path">Her training</a>
              </div>
            </div>
            <div className="stack" id="stack">
              <span className="blk"></span><span className="blk blk2"></span>
              <div className="ph"><img src="/images/profile.webp" srcSet="/images/profile-640.webp 640w, /images/profile-900.webp 900w, /images/profile.webp 1200w" sizes="(max-width: 960px) min(420px, 88vw), 470px" alt="Dr. Riddhi D. Shah in a white coat with a stethoscope" fetchPriority="high" /></div>
              <div className="tag"><b>Fellowship-trained</b><small>Laparoscopy · Hysteroscopy</small></div>
              <div className="seal" aria-hidden="true">
                <svg className="t" viewBox="0 0 200 200">
                  <defs><path id="sp" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" /></defs>
                  <text fontFamily="Figtree" fontSize="15" fontWeight="600" letterSpacing="5.2" fill="currentColor">
                    <textPath href="#sp">MBBS · DNB · FMAS · ADV DIP ART · GERMANY · </textPath>
                  </text>
                </svg>
                <span className="c"><Icon name="i-heart" /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mq" aria-hidden="true">
        <div className="tr">
          {["Periods","PCOS","Fibroids","Ovarian cysts","Endometriosis","Pregnancy plans","Pap smear","HPV vaccine","Menopause","Laparoscopy","Hysteroscopy","Periods","PCOS","Fibroids","Ovarian cysts","Endometriosis","Pregnancy plans","Pap smear","HPV vaccine","Menopause","Laparoscopy","Hysteroscopy"].map((w, i) => <span key={i}>{w}</span>)}
        </div>
      </div>

      <section className="sec path" id="path">
        <div className="wrap g">
          <div className="media">
            <div className="fr" id="pfr">
              <img src="/images/about-walk.webp" alt="Dr. Riddhi D. Shah in a white coat at her clinic" loading="lazy" decoding="async" />
              <img className="alt" src="/images/mogs-2020-award.jpg" alt="" loading="lazy" decoding="async" />
              <span className="yr" id="pyr">2017</span>
            </div>
          </div>
          <div>
            <span className="kick">Her path</span>
            <h2 className="h2">Trained in Mumbai, <em>Germany</em> and the operating theatre</h2>
            <ol className="tl2" id="tl2">
              <span className="fill" id="tlfill"></span>
              <li data-y="2017"><span className="y">2017</span><h3>MBBS</h3><p>Pravara Institute of Medical Sciences (Rural Medical College), Loni.</p></li>
              <li data-y="2017"><span className="y">2017</span><h3>Registered with the MMC</h3><p>Maharashtra Medical Council, Reg. No. {site.registration}.</p></li>
              <li data-y="2018-21"><span className="y">2018-21</span><h3>DNB residency</h3><p>Obstetrics and Gynaecology, Dr Babasaheb Ambedkar Memorial Hospital (Central Railway), Byculla, Mumbai. Included Covid ICU and ward duty.</p></li>
              <li data-y="2020" data-alt="1"><span className="y">2020</span><h3>Paper at the 48th MOGS</h3><p>&ldquo;A rare case of vaginal delivery in a deep comatose state&rdquo;, Annual Conference, Mumbai.</p></li>
              <li data-y="2020"><span className="y">2020</span><h3>DNB (OBGY)</h3><p>National Board of Examinations, New Delhi.</p></li>
              <li data-y="2021-22"><span className="y">2021-22</span><h3>FMAS, laparoscopy fellowship</h3><p>Fellowship in Minimal Access Surgery — gynaecological laparoscopic surgery, Womens Hospital, Khar, Mumbai. Laparoscopic hysterectomy, myomectomy and hysteroscopy.</p></li>
              <li data-y="2022"><span className="y">2022</span><h3>Registrar, OBGY</h3><p>Bharatratna Dr Babasaheb Ambedkar Municipal General Hospital, Kandivali.</p></li>
              <li data-y="2022"><span className="y">2022</span><h3>Operative laparoscopy training</h3><p>Gynaecological laparoscopy and hysteroscopy, Pandit Hospital / Centre for Advanced Gynaecological Endoscopy.</p></li>
              <li data-y="2023"><span className="y">2023</span><h3>Adv. Diploma, ART</h3><p>ART and Reproductive Medicine, University Hospital Schleswig-Holstein, Kiel, Germany.</p></li>
              <li data-y="2024-25"><span className="y">2024-25</span><h3>Gynaecologist</h3><p>Cloudnine Hospital, Malad West, Mumbai.</p></li>
              <li data-y="Now"><span className="y">Today</span><h3>Borivali West, Mumbai</h3><p>Consultant gynaecologist and laparoscopic surgeon — Mumbai Gastro-Liver and Gynaec Centre, Borivali West (main clinic), with consultations at KHMS, Kandivali West and GSM, Borivali West, Monday to Friday.</p></li>
            </ol>
          </div>
        </div>
      </section>

      <section className="sec certs" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cwrap">
            <aside className="csum sr">
              <span className="kick">Credentials</span>
              <h2 className="h2">Certificates and <em>registrations</em></h2>
              <p>
                The full paper trail behind my practice, from the first degree to specialist
                training. Tap any certificate to view it full size.
              </p>
              <ul className="csum-list">
                <li><b>MBBS · DNB (OBGY)</b><span>Pravara Institute of Medical Sciences and the National Board of Examinations</span></li>
                <li><b>MMC Reg. No. {site.registration}</b><span>Registered medical practitioner, Maharashtra Medical Council</span></li>
                <li><b>FMAS, laparoscopy fellowship</b><span>Womens Hospital, Khar, with operative training at Pandit Hospital</span></li>
                <li><b>Adv. Diploma, ART and Reproductive Medicine</b><span>University Hospital Schleswig-Holstein, Kiel, Germany</span></li>
              </ul>
              <div className="csum-foot">
                <span className="n">11</span>
                <div><b>documents on file</b><small>degrees, registrations, training and awards</small></div>
              </div>
            </aside>
            <CertGallery items={CERTS} />
          </div>
        </div>
      </section>

      <section className="sec how">
        <div className="wrap">
          <span className="kick" style={{ color: "var(--blush)" }}>How I work</span>
          <h2 className="h2">Four things you can <em>expect</em></h2>
          <p className="sub">These are the habits patients notice first. They hold for a routine check-up and for surgery alike.</p>
          <div className="pr" data-stagger>
            <div className="c sr"><span className="n">01</span><h3>I hear it all</h3><p>Your whole story first, without rushing to a prescription.</p><svg className="il" viewBox="0 0 64 64"><path d="M14 14h36v24H28l-10 9v-9h-4z" /><path d="M22 24h20M22 30h12" /></svg></div>
            <div className="c sr"><span className="n">02</span><h3>I show, not just tell</h3><p>Models and simple drawings, so the plan makes sense to you.</p><svg className="il" viewBox="0 0 64 64"><path d="M14 18c5 0 8 2.5 9 7.5 1.4 5.4 1.2 11.6 4.4 16v10h9.2v-10c3.2-4.4 3-10.6 4.4-16 1-5 4-7.5 9-7.5" /><circle cx="12" cy="20" r="3" /><circle cx="52" cy="20" r="3" /></svg></div>
            <div className="c sr"><span className="n">03</span><h3>Tests only when needed</h3><p>Every test is chosen after I examine you, so nothing is repeated or wasted.</p><svg className="il" viewBox="0 0 64 64"><rect x="16" y="10" width="32" height="44" rx="6" /><path d="M24 22h16M24 30h16M24 38h9" /><path d="m36 42 4 4 8-9" /></svg></div>
            <div className="c sr"><span className="n">04</span><h3>The smallest cut that works</h3><p>When surgery is needed, keyhole options are discussed first.</p><svg className="il" viewBox="0 0 64 64"><circle cx="32" cy="34" r="20" /><circle cx="32" cy="31" r="2.6" /><circle cx="23" cy="42" r="2" /><circle cx="41" cy="42" r="2" /><path d="M32 28V6" /></svg></div>
          </div>
        </div>
      </section>

      <section className="sec rec">
        <div className="wrap">
          <div className="shead">
            <div><span className="kick">Recognition and research</span><h2 className="h2">Work that <em>others</em> have noted</h2></div>
            <p className="sub" style={{ margin: 0 }}>Awards and papers are listed as they were given. Titles are shown in full.</p>
          </div>
          <div className="g">
            <div className="card c1 sr"><div className="im"><img src="/images/mogs-2020-award.jpg" alt="Receiving the paper award at MOGS 2020" loading="lazy" decoding="async" /></div><div className="tx"><b>First prize, best paper in High Risk Obstetrics</b><small>48th Annual Conference, MOGS, February 2020</small></div></div>
            <div className="card c2 sr"><div className="im"><img src="/images/mogs-2020-presentation.jpg" alt="Presenting research at a conference" loading="lazy" decoding="async" /></div><div className="tx"><b>Published research, first author</b><small>Indian Journal of Obstetrics and Gynecology</small></div></div>
            <div className="card c3 sr"><span className="big">4</span><div><b>Degrees and fellowships</b><small style={{ color: "rgba(255,255,255,.85)" }}>MBBS, DNB, FMAS and the ART diploma, earned between 2017 and 2023.</small></div></div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className="wrap">
          <InlineCta
            title="Would you like to meet Dr. Riddhi?"
            text="She sees patients Monday to Friday in Borivali West and Kandivali West, and online."
          />
        </div>
      </section>

      <section className="sec tr2" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="shead">
            <div><span className="kick">What I treat</span><h2 className="h2">Areas of <em>care</em></h2></div>
            <Link className="btn b-line" href="/treatments/">All treatments <span className="ar" style={{ background: "var(--pink-100)" }}><Icon name="i-arrow" width={16} height={16} /></span></Link>
          </div>
          <div className="grp sr"><h3><small>Periods and hormones</small>Cycle care</h3><div className="chips" data-stagger><span className="chip-s">Heavy periods</span><span className="chip-s">Irregular periods</span><span className="chip-s">Painful periods</span><span className="chip-s">PCOS</span><span className="chip-s">Endometriosis</span><span className="chip-s">Hormone problems</span></div></div>
          <div className="grp sr"><h3><small>Lumps and growths</small>Scans and checks</h3><div className="chips" data-stagger><span className="chip-s">Fibroids</span><span className="chip-s">Ovarian cysts</span><span className="chip-s">Polyps</span><span className="chip-s">Abnormal bleeding</span></div></div>
          <div className="grp sr"><h3><small>Pregnancy plans</small>Before you try</h3><div className="chips" data-stagger><span className="chip-s">Preconception check</span><span className="chip-s">Fertility check for couples</span><span className="chip-s">Repeated miscarriage review</span></div></div>
          <div className="grp sr"><h3><small>Screening and everyday care</small>Stay ahead</h3><div className="chips" data-stagger><span className="chip-s">Pap smear</span><span className="chip-s">HPV vaccine</span><span className="chip-s">Breast check</span><span className="chip-s">Infections</span><span className="chip-s">White discharge</span><span className="chip-s">Urinary problems</span></div></div>
          <div className="grp sr"><h3><small>Surgery and later life</small>When more is needed</h3><div className="chips" data-stagger><span className="chip-s">Laparoscopy</span><span className="chip-s">Hysteroscopy</span><span className="chip-s">Hysterectomy</span><span className="chip-s">Menopause care</span></div></div>
        </div>
      </section>

      <section className="sec online" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="box sr">
            <VideoFeature video={ABOUT_VIDEO} className="vid" label={`Play video: ${ABOUT_VIDEO.title}`}>
              <img src="/images/videos-wide.webp" alt="" loading="lazy" decoding="async" />
              <span className="pl"><Icon name="i-play" width={30} height={30} /></span>
            </VideoFeature>
            <div className="tx">
              <span className="kick">Online</span>
              <h2 className="h2">The questions women feel <em>shy</em> to ask</h2>
              <p className="sub">On YouTube and Instagram I answer one question at a time, in plain words.</p>
              <div className="cta">
                <Link className="btn b-brown" href="/learn/">Videos and articles</Link>
                <a className="btn b-line" href={site.socials.instagram} target="_blank" rel="noopener"><Icon name="i-ig" />Instagram</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <AboutFx />
    </>
  );
}
