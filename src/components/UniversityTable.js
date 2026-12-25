"use client";

import Link from "next/link";
import { useMoney } from "@/lib/money";
import { LIMIT, toggle, useShortlist } from "@/lib/shortlist";

export const TESTS = [["IELTS", "ielts"], ["PTE", "pte"], ["TOEFL", "toefl"], ["Duolingo", "duolingo"], ["SAT", "sat"]];

// One row per university. The bar shows where its fee sits against the dearest one in the list.
export default function UniversityTable({ universities, showCountry = false }) {
  const { range, usd } = useMoney();
  const saved = useShortlist();
  const top = Math.max(1, ...universities.map((u) => usd(u.max, u.code)));

  return (
    <ul className="gv-rows">
      {universities.map((u) => {
        const on = saved.includes(u.id);
        const a = (usd(u.min, u.code) / top) * 100;
        const b = (usd(u.max, u.code) / top) * 100;
        const tests = TESTS.filter(([, k]) => u[k]);
        return (
          <li key={u.id}>
            <div className="gv-uni">
              <h3>{u.name}</h3>
              <p>{[showCountry ? u.country.name : "", u.city, u.degreeLevel].filter(Boolean).join(", ")}</p>
              {(u.intake || tests.length > 0) && (
                <p className="gv-need">
                  {u.intake && `Starts ${u.intake}. `}
                  {tests.length > 0 && `Needs ${tests.map(([l, k]) => `${l} ${u[k]}`).join(" or ")}.`}
                </p>
              )}
            </div>
            <div className="gv-fee">
              <b>{u.min ? range(u) : "Ask us"}</b>
              {u.min > 0 && <span className="gv-bar" aria-hidden="true"><i style={{ left: `${Math.min(a, 97)}%`, width: `${Math.max(3, b - a)}%` }} /></span>}
              <small>a year</small>
            </div>
            <div className="gv-do">
              <button type="button" aria-pressed={on} disabled={!on && saved.length >= LIMIT} onClick={() => toggle(u.id)} aria-label={`${on ? "Remove" : "Save"} ${u.name}`}>
                {on ? "Saved" : "Save"}
              </button>
              <Link href={`/apply?university=${u.id}&country=${u.countryId}`} className="gv-btn small" aria-label={`Apply to ${u.name}`}>Apply</Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
