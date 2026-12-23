import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { JsonLd, medicalWebPageLd, breadcrumbLd } from "@/lib/schema";
import Link from "next/link";
import Icon from "@/components/Icon";
import ContactFx from "@/components/ContactFx";
import LocationsSwitcher from "@/components/LocationsSwitcher";
import { site } from "@/lib/site-config";
import { LOCATIONS, MAIN_LOCATION, hoursLabel } from "@/lib/locations";
import "./contact.css";

export const metadata: Metadata = pageMeta({
  path: "/contact/",
  title: "Book a consultation | Dr. Riddhi D. Shah, Borivali West",
  description:
    "Book a gynaecology consultation with Dr. Riddhi D. Shah — three locations in Borivali West and Kandivali West, Mumbai. Call, WhatsApp or send the booking form. Mon to Fri.",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          medicalWebPageLd({ path: "/contact/", title: "Book a consultation | Dr. Riddhi D. Shah, Borivali West", description: "Book a gynaecology consultation with Dr. Riddhi D. Shah — three locations in Borivali West and Kandivali West, Mumbai. Call, WhatsApp or send the booking form. Mon to Fri." }),
          breadcrumbLd([{ label: "Home", path: "/" }, { label: "Contact and book" }]),
        ]}
      />

      <section className="ch">
        <div className="wrap">
          <nav className="crumbs rv" aria-label="Breadcrumb">
            <Link href="/">Home</Link><i></i><span>Contact and book</span>
          </nav>
          <div className="g">
            <div className="formc rv" style={{ "--d": 1 } as React.CSSProperties} id="book">
              <span className="kick">Book a consultation</span>
              <h1 className="h1i" style={{ marginTop: 16 }}>
                <span className="ln"><span style={{ "--d": 1 } as React.CSSProperties}>Tell us when</span></span>
                <span className="ln"><span style={{ "--d": 2 } as React.CSSProperties}><em>suits you</em></span></span>
              </h1>
              <p className="lead" style={{ fontSize: 16 }}>
                Fill this in and WhatsApp opens with your request written for you. Press Send there
                and the clinic will confirm a time by WhatsApp or phone. Nothing is booked until
                they confirm.
              </p>
              <form id="bf" noValidate>
                <div className="errs full" id="errs" role="alert" tabIndex={-1} hidden></div>
                <div className="fld"><label htmlFor="fn">Your name</label><input id="fn" name="name" autoComplete="name" required /></div>
                <div className="fld"><label htmlFor="fp">Mobile number</label><input id="fp" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" required /></div>
                <div className="fld full">
                  <label htmlFor="fr">Reason for visit</label>
                  <select id="fr" name="reason" defaultValue="Not sure, I'd like to talk">
                    <option>Not sure, I&apos;d like to talk</option>
                    <option>Period problems</option>
                    <option>PCOS</option>
                    <option>Fibroids or ovarian cysts</option>
                    <option>Planning a pregnancy</option>
                    <option>Pap smear or HPV vaccine</option>
                    <option>Menopause</option>
                    <option>Keyhole surgery opinion</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="fld full">
                  <label htmlFor="fl">Preferred location</label>
                  <select id="fl" name="location" defaultValue="main">
                    {LOCATIONS.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.id === "main" ? `${l.short} main clinic · ${l.area}` : `${l.short} · ${l.area}`}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="fld full"><label>Preferred day</label><div className="pick" id="days"></div></div>
                <div className="fld full">
                  <label>Preferred time</label>
                  <div className="pick two" id="slots">
                    <label><input type="radio" name="slot" value="600-720" defaultChecked /><span>10 am to 12 pm<small>Morning</small></span></label>
                    <label><input type="radio" name="slot" value="960-1080" /><span>4 pm to 6 pm<small>Evening</small></span></label>
                  </div>
                </div>
                <div className="fld full">
                  <label htmlFor="fm">Anything you want me to know <span style={{ fontWeight: 500, color: "var(--ink-2)" }}>(optional)</span></label>
                  <textarea id="fm" name="msg" placeholder="Please do not share detailed medical history here. You can tell me at the visit."></textarea>
                </div>
                <label className="consent full"><input id="fc" type="checkbox" required /><span>I agree that the clinic may contact me on this number about my appointment, as described in the <Link href="/legal/privacy-policy/">privacy policy</Link>.</span></label>
                <div className="sendrow full">
                  <button className="btn b-pink send" type="submit">Send on WhatsApp <span className="ar"><Icon name="i-wa" className="fly" width={16} height={16} /></span></button>
                  <small>WhatsApp opens with your details written for you. Press Send in WhatsApp to finish.</small>
                </div>
                <noscript
                  dangerouslySetInnerHTML={{
                    __html: `<div class="sendrow full"><a class="btn b-pink send" href="https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(`Hello ${site.doctor}, I would like to request an appointment.`)}">Send on WhatsApp</a></div>`,
                  }}
                />
              </form>
              <div className="sentp" role="status" aria-live="polite" hidden>
                <h2 className="sentp-h" tabIndex={-1}>Your message is ready in WhatsApp</h2>
                <p>Press Send in WhatsApp to request your appointment. {site.shortName}&apos;s team will confirm your time by WhatsApp or phone.</p>
                <div className="sendrow">
                  <a className="btn b-pink send" id="wa-again" href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener">Open WhatsApp again <span className="ar"><Icon name="i-wa" width={16} height={16} /></span></a>
                  <button type="button" className="btn b-line" id="edit-details">Edit details</button>
                </div>
                <a className="sentp-call" href={`tel:+${site.whatsappNumber}`}>No WhatsApp? Call {site.whatsappLabel}</a>
              </div>
            </div>
            <div className="side2">
              <figure className="docph rv" style={{ "--d": 2 } as React.CSSProperties}>
                <img src="/images/contact-desk.webp" alt="Dr. Riddhi D. Shah writing notes at her consultation desk" width={1200} height={900} loading="lazy" decoding="async" />
                <figcaption><b>Dr. Riddhi D. Shah</b><small>Gynaecologist and laparoscopic surgeon</small></figcaption>
              </figure>
              <div className="sc2 rv" style={{ "--d": 3 } as React.CSSProperties}>
                <span className="live"><span className="dot js-dot"></span><span className="js-live">Mon to Fri · 3 locations</span></span>
                <h2>Prefer to call?</h2>
                <div className="rows">
                  {site.phones.map((p) => (
                    <a href={p.href} key={p.href}>
                      <span className="ci"><Icon name="i-phone" /></span>
                      <span>{p.label}<small>Mobile</small></span>
                    </a>
                  ))}
                  <a href={`mailto:${site.email}`}>
                    <span className="ci"><Icon name="i-mail" /></span>
                    <span>{site.email}<small>Reports and general questions</small></span>
                  </a>
                  {LOCATIONS.map((l) => (
                    <div key={l.id}>
                      <span className="ci"><Icon name="i-pin" /></span>
                      <span>{l.short} · {l.area}<small>{hoursLabel(l)}</small></span>
                    </div>
                  ))}
                  <div>
                    <span className="ci"><Icon name="i-clock" /></span>
                    <span>Saturday and Sunday<small>Closed at all locations</small></span>
                  </div>
                </div>
              </div>
              <a className="wa rv" style={{ "--d": 4 } as React.CSSProperties} href={`https://wa.me/${site.whatsappNumber}?text=Hello%2C%20I%27d%20like%20to%20book%20a%20consultation%20with%20Dr.%20Riddhi.`} target="_blank" rel="noopener">
                <span className="wi"><Icon name="i-wa" width={28} height={28} /></span>
                <span><b>WhatsApp the clinic</b><small>A message is ready to send</small></span>
                <span className="ar2"><Icon name="i-arrow" /></span>
              </a>
              <div className="emc rv" style={{ "--d": 5 } as React.CSSProperties}>
                <Icon name="i-alert" />
                <div><b>Medical emergency? Call 108 or 112.</b><small>Do not use this form or WhatsApp for emergencies.</small></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec visit" id="locations">
        <div className="wrap">
          <div className="mapc sr">
            <iframe
              className="map js-locmap"
              title="Map: Mumbai Gastro-Liver and Gynaec Centre, Borivali West"
              src={MAIN_LOCATION.embedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
            />
            <div className="entr js-main-only"><img src="/images/clinic-entrance.jpg" alt="Main clinic entrance" loading="lazy" decoding="async" /><small>Main clinic entrance</small></div>
          </div>
          <div className="vcard sr">
            <span className="kick">Consultation locations</span>
            <h2>Find her <em>near you</em></h2>
            <LocationsSwitcher />
            <div className="week" id="week"></div>
            <div className="vbtn">
              <Link className="btn b-line" href="/your-first-visit/">Your first visit</Link>
            </div>
          </div>
        </div>
      </section>
      <ContactFx />
    </>
  );
}
