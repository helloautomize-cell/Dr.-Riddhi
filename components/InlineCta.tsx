import Link from "next/link";
import Icon from "./Icon";
import { BOOK_HREF } from "@/lib/nav";
import { waLink } from "@/lib/whatsapp";

/** In-content prompt placed right after "signs to look for", where a reader
 *  decides whether this is them. */
export default function InlineCta({ title, text, topic }: { title: string; text: string; topic?: string }) {
  return (
    <aside className="icta sr" aria-label="Book a visit">
      <div className="icta-c">
        <b>{title}</b>
        <p>{text}</p>
      </div>
      <div className="icta-a">
        <Link className="btn b-pink" href={BOOK_HREF}>Book a visit</Link>
        <a className="btn b-line" href={waLink(topic)} target="_blank" rel="noopener">
          <Icon name="i-wa" width={18} height={18} /> WhatsApp
        </a>
      </div>
    </aside>
  );
}
