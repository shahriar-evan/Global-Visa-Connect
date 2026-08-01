"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import AdminGuard from "@/components/AdminGuard";

const EMPTY = {
  countryId: "",
  name: "",
  city: "",
  degreeLevel: "Bachelor's",
  tuitionFeeMin: "",
  tuitionFeeMax: "",
  currency: "$",
  intake: "",
  ielts: "",
  pte: "",
  toefl: "",
  duolingo: "",
  sat: "",
};

export default function ManageUniversitiesPage() {
  const [countries, setCountries] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const [cSnap, uSnap] = await Promise.all([
      getDocs(query(collection(db, "countries"), orderBy("name"))),
      getDocs(query(collection(db, "universities"), orderBy("name"))),
    ]);
    setCountries(cSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
    setUniversities(uSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function startEdit(u) {
    setEditingId(u.id);
    setForm({
      countryId: u.countryId,
      name: u.name,
      city: u.city || "",
      degreeLevel: u.degreeLevel || "Bachelor's",
      tuitionFeeMin: u.tuitionFeeMin || "",
      tuitionFeeMax: u.tuitionFeeMax || "",
      currency: u.currency || "$",
      intake: u.intake || "",
      ielts: u.ielts || "",
      pte: u.pte || "",
      toefl: u.toefl || "",
      duolingo: u.duolingo || "",
      sat: u.sat || "",
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      ...form,
      tuitionFeeMin: Number(form.tuitionFeeMin) || 0,
      tuitionFeeMax: form.tuitionFeeMax ? Number(form.tuitionFeeMax) : null,
    };
    if (editingId) {
      await updateDoc(doc(db, "universities", editingId), payload);
    } else {
      await addDoc(collection(db, "universities"), payload);
    }
    resetForm();
    load();
  }

  async function handleDelete(id) {
    if (!confirm("Delete this university entry?")) return;
    await deleteDoc(doc(db, "universities", id));
    load();
  }

  function countryName(id) {
    return countries.find((c) => c.id === id)?.name || "—";
  }

  function reqSummary(u) {
    const parts = [
      u.ielts && `IELTS ${u.ielts}`,
      u.pte && `PTE ${u.pte}`,
      u.toefl && `TOEFL ${u.toefl}`,
      u.duolingo && `Duolingo ${u.duolingo}`,
      u.sat && `SAT ${u.sat}`,
    ].filter(Boolean);
    return parts.length ? parts.join(" · ") : "No requirements set";
  }

  return (
    <AdminGuard>
      <div className="min-h-screen bg-paper">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-10">
          <Link href="/admin/dashboard" className="text-sm text-gold-600 font-semibold">
            ← Dashboard
          </Link>
          <h1 className="font-display text-3xl text-navy-950 mt-3 mb-8">Universities & Fees</h1>

          <form onSubmit={handleSubmit} className="rounded-xl border border-navy-900/10 bg-white p-6 grid gap-4 sm:grid-cols-2 mb-10">
            <Field label="Country">
              <select required value={form.countryId} onChange={(e) => update("countryId", e.target.value)} className="field">
                <option value="">Select country</option>
                {countries.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </Field>
            <Field label="University name">
              <input required value={form.name} onChange={(e) => update("name", e.target.value)} className="field" />
            </Field>
            <Field label="City">
              <input value={form.city} onChange={(e) => update("city", e.target.value)} className="field" />
            </Field>
            <Field label="Degree level">
              <select value={form.degreeLevel} onChange={(e) => update("degreeLevel", e.target.value)} className="field">
                <option>Foundation</option>
                <option>Diploma</option>
                <option>Bachelor's</option>
                <option>Master's</option>
                <option>PhD</option>
              </select>
            </Field>
            <Field label="Currency symbol">
              <input value={form.currency} onChange={(e) => update("currency", e.target.value)} className="field" placeholder="$ / € / £" />
            </Field>
            <Field label="Tuition fee — min (per year)">
              <input required type="number" value={form.tuitionFeeMin} onChange={(e) => update("tuitionFeeMin", e.target.value)} className="field" />
            </Field>
            <Field label="Tuition fee — max (optional)">
              <input type="number" value={form.tuitionFeeMax} onChange={(e) => update("tuitionFeeMax", e.target.value)} className="field" />
            </Field>
            <Field label="Intake">
              <input value={form.intake} onChange={(e) => update("intake", e.target.value)} className="field" placeholder="Sept / Jan / Rolling" />
            </Field>

            <div className="sm:col-span-2 pt-2 border-t border-navy-900/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-700/60 mb-3">
                Minimum admission requirements (leave blank if not required)
              </p>
            </div>
            <Field label="IELTS (overall band)">
              <input value={form.ielts} onChange={(e) => update("ielts", e.target.value)} className="field" placeholder="e.g. 6.0" />
            </Field>
            <Field label="PTE Academic">
              <input value={form.pte} onChange={(e) => update("pte", e.target.value)} className="field" placeholder="e.g. 51" />
            </Field>
            <Field label="TOEFL iBT">
              <input value={form.toefl} onChange={(e) => update("toefl", e.target.value)} className="field" placeholder="e.g. 80" />
            </Field>
            <Field label="Duolingo English Test">
              <input value={form.duolingo} onChange={(e) => update("duolingo", e.target.value)} className="field" placeholder="e.g. 100" />
            </Field>
            <Field label="SAT (if applicable, mainly USA)">
              <input value={form.sat} onChange={(e) => update("sat", e.target.value)} className="field" placeholder="e.g. 1050" />
            </Field>

            <div className="sm:col-span-2 flex gap-3">
              <button type="submit" className="rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-navy-800">
                {editingId ? "Save changes" : "Add university"}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} className="text-sm font-semibold text-navy-700/70">
                  Cancel
                </button>
              )}
            </div>
          </form>

          {loading ? (
            <p className="text-navy-700/60 text-sm">Loading...</p>
          ) : (
            <div className="grid gap-3">
              {universities.map((u) => (
                <div key={u.id} className="flex items-center justify-between rounded-lg border border-navy-900/10 bg-white px-5 py-4">
                  <div>
                    <p className="font-medium text-navy-950">{u.name}</p>
                    <p className="text-xs text-navy-700/60">
                      {countryName(u.countryId)} · {u.city} · {u.currency}{u.tuitionFeeMin?.toLocaleString()}
                      {u.tuitionFeeMax ? ` – ${u.tuitionFeeMax.toLocaleString()}` : ""}/yr
                    </p>
                    <p className="text-xs text-navy-700/50 mt-0.5 font-mono">{reqSummary(u)}</p>
                  </div>
                  <div className="flex gap-3 text-sm font-semibold">
                    <button onClick={() => startEdit(u)} className="text-gold-600 hover:text-gold-500">Edit</button>
                    <button onClick={() => handleDelete(u.id)} className="text-red-600 hover:text-red-500">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style jsx global>{`
        .field {
          width: 100%;
          border: 1px solid rgba(11, 24, 48, 0.15);
          border-radius: 10px;
          padding: 0.55rem 0.8rem;
          font-size: 0.9rem;
          background: #fff;
        }
      `}</style>
    </AdminGuard>
  );
}

function Field({ label, children }) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="font-medium text-navy-950/80">{label}</span>
      {children}
    </label>
  );
}
