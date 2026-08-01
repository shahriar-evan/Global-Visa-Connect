"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, getDocs, limit, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CountryCard from "@/components/CountryCard";
import { getUniversityCounts, withUniversityCounts } from "@/lib/countryStats";

const FEATURES = [
  { title: "Study Abroad", copy: "Placement in top universities across 10+ destinations." },
  { title: "Visa Guidance", copy: "Expert, end-to-end support through every document and interview." },
  { title: "Application Support", copy: "From shortlisting to offer letter, we handle the paperwork." },
  { title: "Career Counselling", copy: "Choose a program and country that fits your future, not just your grades." },
  { title: "Pre & Post Departure", copy: "Accommodation, orientation, and settling-in support once you land." },
];

export default function HomePage() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getDocs(query(collection(db, "countries"), limit(12))),
      getUniversityCounts(),
    ])
      .then(([snap, counts]) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setCountries(withUniversityCounts(list, counts));
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 bg-grid-globe" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-20 pb-24 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-display italic text-gold-400 text-lg mb-3">
              Connecting Dreams, Creating Futures
            </p>
            <h1 className="font-display text-4xl sm:text-5xl leading-[1.08] mb-6">
              Your gateway to world-class education, sorted by country and fee.
            </h1>
            <p className="text-white/70 text-base sm:text-lg max-w-xl mb-8">
              Browse verified universities and tuition fees across Malta, Lithuania,
              Greece, Spain, Hungary, the USA, UK, Australia, Canada, Malaysia,
              Cyprus, Ireland and more — then apply in minutes. Our team follows
              up on WhatsApp or email.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/countries"
                className="rounded-full bg-gold-500 px-7 py-3 text-sm font-semibold text-navy-950 hover:bg-gold-400 transition-colors"
              >
                Browse Destinations
              </Link>
              <Link
                href="/apply"
                className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold text-white hover:border-gold-400 hover:text-gold-400 transition-colors"
              >
                Start Application
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-gold-500/20 bg-navy-800/60 p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-500 mb-4">
              12 Destinations
            </p>
            <div className="grid grid-cols-4 gap-3 text-xs text-white/70">
              {[
                ["Malta", "malta"],
                ["Lithuania", "lithuania"],
                ["Greece", "greece"],
                ["Spain", "spain"],
                ["Hungary", "hungary"],
                ["USA", "usa"],
                ["UK", "uk"],
                ["Australia", "australia"],
                ["Canada", "canada"],
                ["Malaysia", "malaysia"],
                ["Cyprus", "cyprus"],
                ["Ireland", "ireland"],
              ].map(([label, slug]) => (
                <Link
                  key={slug}
                  href={`/countries/${slug}`}
                  className="rounded-lg border border-white/10 py-3 text-center hover:border-gold-400 hover:text-gold-400 transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-navy-900/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {FEATURES.map((f) => (
            <div key={f.title}>
              <h3 className="font-display text-lg text-navy-950 mb-1.5">{f.title}</h3>
              <p className="text-sm text-navy-700/70 leading-relaxed">{f.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Destinations preview */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-600 mb-2">
              Destinations
            </p>
            <h2 className="font-display text-3xl text-navy-950">Pick a country to compare fees</h2>
          </div>
          <Link href="/countries" className="hidden sm:block text-sm font-semibold text-gold-600 hover:text-gold-500">
            View all →
          </Link>
        </div>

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
            Destinations are being added. Please check back shortly.
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}
