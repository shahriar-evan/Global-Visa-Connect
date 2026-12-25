"use client";

import { useMemo, useState } from "react";
import CountryCard from "@/components/CountryCard";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import State from "@/components/State";
import { useCatalog } from "@/lib/catalog";
import { cheapest, useMoney } from "@/lib/money";

export default function CountriesPage() {
  const { countries, status } = useCatalog();
  const { usd } = useMoney();
  const [text, setText] = useState("");
  const [region, setRegion] = useState("");
  const [sort, setSort] = useState("fee");
  const regions = [...new Set(countries.map((c) => c.region).filter(Boolean))].sort();

  const list = useMemo(() => {
    const t = text.trim().toLowerCase();
    const low = (c) => {
      const u = cheapest(c.universities, usd);
      return u ? usd(u.min, u.code) : Infinity;
    };
    return countries
      .filter((c) => (!region || c.region === region) && (!t || [c.name, c.region, ...c.universities.flatMap((u) => [u.name, u.city])].join(" ").toLowerCase().includes(t)))
      .sort((a, b) => (sort === "fee" ? low(a) - low(b) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name)));
  }, [countries, text, region, sort, usd]);

  return (
    <>
      <Header />
      <main id="main" className="gv-wrap gv-page">
        <h1>Countries</h1>
        <div className="gv-tools">
          <label>Search<input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Country, city or university" /></label>
          <label>Region<select value={region} onChange={(e) => setRegion(e.target.value)}><option value="">All regions</option>{regions.map((r) => <option key={r}>{r}</option>)}</select></label>
          <label>Sort by<select value={sort} onChange={(e) => setSort(e.target.value)}><option value="fee">Lowest fee</option><option value="name">Name</option></select></label>
        </div>
        {list.length ? <div className="gv-stamps">{list.map((c) => <CountryCard key={c.id} country={c} />)}</div> : <State status={status} empty={countries.length ? "Nothing matches that. Try a shorter word or another region." : "We are adding countries. Please look again soon."} />}
      </main>
      <Footer />
    </>
  );
}
