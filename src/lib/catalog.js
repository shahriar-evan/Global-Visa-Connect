"use client";

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { codeOf } from "@/lib/money";

const read = async (name) => (await getDocs(collection(db, name))).docs.map((d) => ({ ...d.data(), id: d.id }));

let pending = null;
// Countries and universities are read once per visit and shared by every page.
function load() {
  pending =
    pending ||
    Promise.all([read("countries"), read("universities")])
      .then(([countries, universities]) => {
        const byId = Object.fromEntries(countries.map((c) => [c.id, c]));
        const list = universities
          .filter((u) => byId[u.countryId])
          .map((u) => ({
            ...u,
            country: byId[u.countryId],
            code: codeOf(u.currency),
            min: Number(u.tuitionFeeMin) || 0,
            max: Number(u.tuitionFeeMax) || Number(u.tuitionFeeMin) || 0,
          }));
        return {
          universities: list,
          countries: countries
            .map((c) => ({ ...c, universities: list.filter((u) => u.countryId === c.id) }))
            .sort((a, b) => a.name.localeCompare(b.name)),
        };
      })
      .catch((err) => {
        pending = null;
        throw err;
      });
  return pending;
}

export function useCatalog() {
  const [state, setState] = useState({ countries: [], universities: [], status: "loading" });
  useEffect(() => {
    let live = true;
    load().then(
      (data) => live && setState({ ...data, status: "ready" }),
      (err) => {
        console.error(err);
        if (live) setState((s) => ({ ...s, status: "error" }));
      }
    );
    return () => {
      live = false;
    };
  }, []);
  return state;
}
