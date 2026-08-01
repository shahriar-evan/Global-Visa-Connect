"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, doc, getDocs, orderBy, query, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import AdminGuard from "@/components/AdminGuard";

const STATUSES = ["new", "contacted", "in-progress", "closed"];

export default function ApplicationsPage() {
  const [apps, setApps] = useState([]);
  const [countries, setCountries] = useState({});
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const [aSnap, cSnap] = await Promise.all([
      getDocs(query(collection(db, "applications"), orderBy("createdAt", "desc"))),
      getDocs(collection(db, "countries")),
    ]);
    setApps(aSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
    const map = {};
    cSnap.docs.forEach((d) => (map[d.id] = d.data().name));
    setCountries(map);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function setStatus(id, status) {
    await updateDoc(doc(db, "applications", id), { status });
    setApps((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  }

  return (
    <AdminGuard>
      <div className="min-h-screen bg-paper">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-10">
          <Link href="/admin/dashboard" className="text-sm text-gold-600 font-semibold">
            ← Dashboard
          </Link>
          <h1 className="font-display text-3xl text-navy-950 mt-3 mb-8">Applications</h1>

          {loading ? (
            <p className="text-navy-700/60 text-sm">Loading...</p>
          ) : apps.length === 0 ? (
            <p className="text-navy-700/60 text-sm">No applications yet.</p>
          ) : (
            <div className="grid gap-4">
              {apps.map((a) => (
                <div key={a.id} className="rounded-lg border border-navy-900/10 bg-white p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-navy-950">{a.fullName}</p>
                      <p className="text-xs text-navy-700/60">
                        {a.email} · {a.phone} {a.whatsapp ? `· WA: ${a.whatsapp}` : ""}
                      </p>
                      <p className="text-xs text-navy-700/60 mt-1">
                        {countries[a.countryId] || "—"} {a.programInterest ? `· ${a.programInterest}` : ""}
                      </p>
                      {a.message && (
                        <p className="text-sm text-navy-700/80 mt-2 max-w-xl">{a.message}</p>
                      )}
                    </div>
                    <select
                      value={a.status || "new"}
                      onChange={(e) => setStatus(a.id, e.target.value)}
                      className="rounded-full border border-navy-900/15 px-3 py-1.5 text-xs font-semibold capitalize"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminGuard>
  );
}
