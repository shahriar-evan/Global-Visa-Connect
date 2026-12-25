"use client";

import Link from "next/link";
import { useCatalog } from "@/lib/catalog";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/contact";

export default function Footer() {
  const { countries } = useCatalog();
  return (
    <footer className="gv-foot">
      <div className="gv-air" />
      <div className="gv-wrap">
        <div>
          <p className="gv-foot-name">Global Visa Connect</p>
          <p>Study abroad and visa guidance, from choosing a university to settling in.</p>
        </div>
        <ul aria-label="Contact">
          {WHATSAPP_URL && <li><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">Chat on WhatsApp</a></li>}
          <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
          <li><Link href="/apply">Start an application</Link></li>
        </ul>
        <ul className="gv-foot-c" aria-label="Countries">
          {countries.map((c) => <li key={c.id}><Link href={`/countries/${c.slug}`}>{c.name}</Link></li>)}
        </ul>
      </div>
      <p className="gv-wrap gv-fine">© {new Date().getFullYear()} Global Visa Connect. Fees are a guide and can change. Taka amounts use the day’s exchange rate. The university confirms the final fee.</p>
    </footer>
  );
}
