"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import UniversityTable from "@/components/UniversityTable";

export default function CountryDetailPage() {
  const { slug } = useParams();
  const [country, setCountry] = useState(null);
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function load() {
      const q = query(collection(db, "countries"), where("slug", "==", slug));
      const snap = await getDocs(q);
      if (snap.empty) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      const countryDoc = { id: snap.docs[0].id, ...snap.docs[0].data() };
      setCountry(countryDoc);

      const uq = query(collection(db, "universities"), where("countryId", "==", countryDoc.id));
      const usnap = await getDocs(uq);
      setUniversities(usnap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    }
    if (slug) load();
  }, [slug]);

  return (
    <>
      <Header />

      {loading ? (
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-24 text-navy-700/60 text-sm">
          Loading...
        </div>
      ) : notFound ? (
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-24 text-center">
          <p className="text-navy-700/60 mb-4">Destination not found.</p>
          <Link href="/countries" className="text-gold-600 font-semibold">
            ← Back to all destinations
          </Link>
        </div>
      ) : (
        <>
          <section className="bg-navy-900 text-white py-16">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-500 mb-2">
                {country.region || "Destination"}
              </p>
              <h1 className="font-display text-4xl mb-3">{country.name}</h1>
              {country.blurb && (
                <p className="text-white/70 max-w-2xl">{country.blurb}</p>
              )}
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl text-navy-950">
                Universities & tuition fees
              </h2>
              <Link
                href={`/apply?country=${country.id}`}
                className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Apply for {country.name}
              </Link>
            </div>
            <UniversityTable universities={universities} />
          </section>
        </>
      )}

      <Footer />
    </>
  );
}
