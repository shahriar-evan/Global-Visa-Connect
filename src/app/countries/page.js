"use client";

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CountryCard from "@/components/CountryCard";
import { getUniversityCounts, withUniversityCounts } from "@/lib/countryStats";

export default function CountriesPage() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDocs(collection(db, "countries")), getUniversityCounts()])
      .then(([snap, counts]) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setCountries(withUniversityCounts(list, counts));
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Header />
      <section className="bg-navy-900 text-white py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-500 mb-2">
            All Destinations
          </p>
          <h1 className="font-display text-4xl">Every country, one fee sheet each</h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
        {loading ? (
          <p className="text-navy-700/60 text-sm">Loading destinations...</p>
        ) : countries.length ? (
          <div className="grid gap-5 sm:grid-cols-2">
            {countries.map((c) => (
              <CountryCard key={c.id} country={c} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-navy-900/20 p-10 text-center text-navy-700/60">
            No destinations yet — add one from the admin dashboard.
          </div>
        )}
      </section>
      <Footer />
    </>
  );
}
