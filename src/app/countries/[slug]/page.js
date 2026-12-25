"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Stamp from "@/components/Stamp";
import State from "@/components/State";
import UniversityTable from "@/components/UniversityTable";
import { useCatalog } from "@/lib/catalog";
import { cheapest, useMoney } from "@/lib/money";

export default function CountryDetailPage() {
  const { slug } = useParams();
  const { countries, status } = useCatalog();
  const { usd, one } = useMoney();
  const [level, setLevel] = useState("");
  const country = countries.find((c) => c.slug === slug);

  if (!country)
    return (
      <>
        <Header />
        <main id="main" className="gv-wrap gv-page">
          {status === "ready" ? (
            <>
              <h1>No fee sheet for this country yet</h1>
              <p className="gv-lead">We can still talk about it. Or see the countries we list today.</p>
              <div className="gv-row"><Link href="/countries" className="gv-btn">See all countries</Link><Link href="/apply" className="gv-line">Ask us about it</Link></div>
            </>
          ) : <State status={status} />}
        </main>
        <Footer />
      </>
    );

  const levels = [...new Set(country.universities.map((u) => u.degreeLevel).filter(Boolean))];
  const list = country.universities.filter((u) => !level || u.degreeLevel === level).sort((a, b) => usd(a.min, a.code) - usd(b.min, b.code));
  const low = cheapest(country.universities, usd);
  const starts = [...new Set(country.universities.flatMap((u) => String(u.intake || "").split("/")).map((s) => s.trim()).filter(Boolean))];

  return (
    <>
      <Header />
      <main id="main">
        <section className="gv-land">
          <div className="gv-wrap">
            <div>
              <Link href="/countries" className="gv-line">All countries</Link>
              <h1>{country.name}</h1>
              {country.blurb && <p className="gv-lead">{country.blurb}</p>}
              <dl>
                {low && <div><dt>Lowest fee</dt><dd>{one(low.min, low.code)}</dd></div>}
                <div><dt>Universities</dt><dd>{country.universities.length}</dd></div>
                {starts.length > 0 && <div><dt>Classes start</dt><dd>{starts.join(", ")}</dd></div>}
              </dl>
            </div>
            <Stamp country={country} />
          </div>
        </section>
        <div className="gv-air" />
        <section className="gv-wrap gv-page">
          <div className="gv-top">
            <h2>Fee sheet</h2>
            {levels.length > 1 && <div className="gv-cur" role="group" aria-label="Degree level">{["", ...levels].map((l) => <button key={l} type="button" aria-pressed={l === level} onClick={() => setLevel(l)}>{l || "All"}</button>)}</div>}
          </div>
          {list.length ? <UniversityTable universities={list} /> : <State status={status} empty="Universities for this country are being added. Write to us for the latest fees." />}
          <div className="gv-row"><Link href={`/apply?country=${country.id}`} className="gv-btn">Apply for {country.name}</Link><Link href="/shortlist" className="gv-line">Compare my shortlist</Link></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
