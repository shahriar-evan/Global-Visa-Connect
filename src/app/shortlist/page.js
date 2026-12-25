"use client";

import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Stamp from "@/components/Stamp";
import State from "@/components/State";
import { TESTS } from "@/components/UniversityTable";
import { useCatalog } from "@/lib/catalog";
import { cheapest, useMoney } from "@/lib/money";
import { LIMIT, toggle, useShortlist } from "@/lib/shortlist";

export default function ShortlistPage() {
  const { countries, universities, status } = useCatalog();
  const saved = useShortlist();
  const { range, usd } = useMoney();
  const list = saved.map((id) => universities.find((u) => u.id === id)).filter(Boolean);
  const low = list.length > 1 ? cheapest(list, usd) : null;
  const tests = TESTS.filter(([, k]) => list.some((u) => u[k]));
  const rows = [
    ["Fee a year", (u) => <><b>{u.min ? range(u) : "Ask us"}</b>{u === low && <em>Lowest here</em>}</>],
    ["City", (u) => u.city],
    ["Degree", (u) => u.degreeLevel],
    ["Classes start", (u) => u.intake],
    ...tests.map(([l, k]) => [l, (u) => u[k]]),
  ];

  return (
    <>
      <Header />
      <main id="main" className="gv-wrap gv-page">
        <h1>Shortlist</h1>
        {status !== "ready" ? <State status={status} /> : !list.length ? (
          <>
            <p className="gv-lead">Save up to {LIMIT} universities from any fee sheet and compare them here, side by side. The list stays on this device.</p>
            <Link href="/countries" className="gv-btn">Find universities</Link>
          </>
        ) : (
          <div className="gv-scroll" tabIndex={0} role="region" aria-label="Comparison">
            <table className="gv-cmp">
              <thead><tr><td />{list.map((u) => <th key={u.id} scope="col"><Stamp country={countries.find((c) => c.id === u.countryId)} />{u.name}</th>)}</tr></thead>
              <tbody>
                {rows.map(([label, cell]) => <tr key={label}><th scope="row">{label}</th>{list.map((u) => <td key={u.id}>{cell(u) || "Ask us"}</td>)}</tr>)}
                <tr><td />{list.map((u) => <td key={u.id}><Link href={`/apply?university=${u.id}&country=${u.countryId}`} className="gv-btn small">Apply</Link> <button type="button" className="gv-line" onClick={() => toggle(u.id)} aria-label={`Remove ${u.name}`}>Remove</button></td>)}</tr>
              </tbody>
            </table>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
