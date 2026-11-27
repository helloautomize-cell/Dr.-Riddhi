import Icon from "./Icon";
import { site } from "@/lib/site-config";
import { waLink } from "@/lib/whatsapp";
import { LOCATIONS, dayRows } from "@/lib/locations";

/**
 * "Find her near you" location switcher — server-rendered tabs + panels.
 * Panel switching works in pure CSS (:has + :checked); Effects.tsx adds the
 * embedded-map swap as progressive enhancement. Main clinic first.
 */
export default function LocationsSwitcher({ name = "locpick" }: { name?: string }) {
  return (
    <div className="locs">
      <div className="ltabs" role="group" aria-label="Choose a consultation location">
        {LOCATIONS.map((l, i) => (
          <label className="ltab" key={l.id}>
            <input type="radio" name={name} data-loc={l.id} defaultChecked={i === 0} />
            <span>
              <b>{l.short}</b>
              <small>{l.area}</small>
            </span>
          </label>
        ))}
      </div>
      {LOCATIONS.map((l) => (
        <div
          className="lpanel"
          key={l.id}
          data-loc={l.id}
          data-embed={l.embedUrl}
          data-name={`${l.fullName}, ${l.area}`}
        >
          <span className="ltag">
            {l.kind} · {l.area}
          </span>
          <h3>{l.fullName}</h3>
          <p className="laddr">{l.address}</p>
          <ul className="ltimes" aria-label={`Consultation hours at ${l.short}`}>
            {dayRows(l).map((r) => (
              <li key={r.day}>
                <span>{r.day}</span>
                <b>{r.times}</b>
              </li>
            ))}
          </ul>
          <div className="lbtn">
            <a className="btn b-pink" href={l.mapsUrl} target="_blank" rel="noopener">
              Get directions{" "}
              <span className="ar">
                <Icon name="i-arrow" width={16} height={16} />
              </span>
            </a>
            <a className="btn b-line" href={site.phones[0].href}>
              <Icon name="i-phone" />
              Call
            </a>
            <a className="btn b-line" href={waLink()} target="_blank" rel="noopener">
              <Icon name="i-wa" />
              WhatsApp
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
