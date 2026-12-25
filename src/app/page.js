"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import CountryCard from "@/components/CountryCard";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Stamp from "@/components/Stamp";
import State from "@/components/State";
import UniversityTable from "@/components/UniversityTable";
import { useCatalog } from "@/lib/catalog";
import { useMoney } from "@/lib/money";

const HELP = [
  ["Choosing", "We match your grades, budget and subject to a country and a university."],
  ["Applying", "We go through your papers with you and send the application."],
  ["Visa", "We prepare the file with you and practise the interview."],
  ["Leaving and landing", "Help with a room, orientation and your first weeks there."],
];

export default function HomePage() {
  const { countries, universities, status } = useCatalog();
  const { usd, budget } = useMoney();
  const [max, setMax] = useState(8000);
  const [all, setAll] = useState(false);

  const fits = useMemo(
    () => universities.filter((u) => u.min && usd(u.min, u.code) <= max).sort((a, b) => usd(a.min, a.code) - usd(b.min, b.code)),
    [universities, max, usd]
  );
  const lands = new Set(fits.map((u) => u.countryId)).size;
  const fan = ["malta", "uk", "australia", "hungary", "usa"].map((s) => countries.find((c) => c.slug === s)).filter(Boolean);

  return (
    <>
      <Header />
      <main id="main">
        <section className="gv-hero">
          <div className="gv-wrap">
            <div>
              <h1>Post yourself somewhere new.</h1>
              <p>Every stamp shows the lowest yearly fee we list for that country. Pick one, compare, and apply from Bangladesh.</p>
              <div className="gv-row">
                <Link href="/countries" className="gv-btn">See all countries</Link>
                <a href="#budget" className="gv-line">Start with my budget</a>
              </div>
            </div>
            <div className={`gv-fan n${fan.length}`}>
              {fan.map((c) => <Link key={c.id} href={`/countries/${c.slug}`} aria-label={`${c.name} fees`}><Stamp country={c} /></Link>)}
              <svg className="gv-mark" viewBox="0 0 300 120" aria-hidden="true">
                <g fill="none" stroke="currentColor" strokeWidth="3"><circle cx="60" cy="60" r="54" /><circle cx="60" cy="60" r="38" />{[24, 42, 60, 78, 96].map((y) => <path key={y} d={`M118 ${y}q22-13 44 0t44 0t44 0t44 0`} />)}</g>
                <text x="60" y="58" textAnchor="middle">DHAKA</text><text x="60" y="75" textAnchor="middle">{new Date().getFullYear()}</text>
              </svg>
            </div>
          </div>
        </section>
        <div className="gv-air" />

        <section className="gv-wrap gv-budget" id="budget">
          <div className="gv-ask">
            <h2>What can you pay a year?</h2>
            <output htmlFor="fee">{budget(max)}</output>
            <input id="fee" type="range" min="2000" max="40000" step="500" value={max} style={{ "--p": `${((max - 2000) / 38000) * 100}%` }} aria-label="Most you can pay a year" aria-valuetext={budget(max)} onChange={(e) => { setMax(Number(e.target.value)); setAll(false); }} />
            <p role="status">{status === "ready" && (fits.length ? `${fits.length} ${fits.length === 1 ? "university" : "universities"} in ${lands} ${lands === 1 ? "country" : "countries"}` : "Nothing at this fee yet. Move the slider up a little.")}</p>
          </div>
          <div>
            {status !== "ready" ? <State status={status} /> : fits.length > 0 && <UniversityTable universities={all ? fits : fits.slice(0, 5)} showCountry />}
            {!all && fits.length > 5 && <button type="button" className="gv-line" onClick={() => setAll(true)}>Show the other {fits.length - 5}</button>}
          </div>
        </section>

        <section className="gv-wrap gv-all">
          <h2>Where to?</h2>
          {countries.length ? <div className="gv-stamps">{countries.map((c) => <CountryCard key={c.id} country={c} />)}</div> : <State status={status} empty="We are adding countries. Please look again soon." />}
        </section>

        <section className="gv-help">
          <div className="gv-wrap">
            <h2>What we do with you</h2>
            <ol>{HELP.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
            <Link href="/apply" className="gv-btn">Start an application</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
