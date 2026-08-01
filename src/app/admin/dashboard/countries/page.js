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

const EMPTY = { name: "", slug: "", flagCode: "", region: "", blurb: "" };

export default function ManageCountriesPage() {
  const [countries, setCountries] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const snap = await getDocs(query(collection(db, "countries"), orderBy("name")));
    setCountries(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function startEdit(c) {
    setEditingId(c.id);
    setForm({ name: c.name, slug: c.slug, flagCode: c.flagCode || "", region: c.region || "", blurb: c.blurb || "" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (editingId) {
      await updateDoc(doc(db, "countries", editingId), form);
    } else {
      await addDoc(collection(db, "countries"), form);
    }
    resetForm();
    load();
  }

  async function handleDelete(id) {
    if (!confirm("Delete this country? Universities under it will remain but be orphaned.")) return;
    await deleteDoc(doc(db, "countries", id));
    load();
  }

  return (
    <AdminGuard>
      <div className="min-h-screen bg-paper">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-10">
          <Link href="/admin/dashboard" className="text-sm text-gold-600 font-semibold">
            ← Dashboard
          </Link>
          <h1 className="font-display text-3xl text-navy-950 mt-3 mb-8">Countries</h1>

          <form onSubmit={handleSubmit} className="rounded-xl border border-navy-900/10 bg-white p-6 grid gap-4 sm:grid-cols-2 mb-10">
            <Field label="Name">
              <input required value={form.name} onChange={(e) => update("name", e.target.value)} className="field" placeholder="Malta" />
            </Field>
            <Field label="Slug (URL, lowercase-no-spaces)">
              <input required value={form.slug} onChange={(e) => update("slug", e.target.value)} className="field" placeholder="malta" />
            </Field>
            <Field label="Flag code (ISO2, e.g. mt, us, gb)">
              <input required value={form.flagCode} onChange={(e) => update("flagCode", e.target.value)} className="field" placeholder="mt" />
            </Field>
            <Field label="Region label">
              <input value={form.region} onChange={(e) => update("region", e.target.value)} className="field" placeholder="Schengen" />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Short description">
                <textarea value={form.blurb} onChange={(e) => update("blurb", e.target.value)} rows={3} className="field" />
              </Field>
            </div>
            <div className="sm:col-span-2 flex gap-3">
              <button type="submit" className="rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-navy-800">
                {editingId ? "Save changes" : "Add country"}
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
              {countries.map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-lg border border-navy-900/10 bg-white px-5 py-4">
                  <div>
                    <p className="font-medium text-navy-950">{c.name}</p>
                    <p className="text-xs text-navy-700/60">/{c.slug} · {c.region}</p>
                  </div>
                  <div className="flex gap-3 text-sm font-semibold">
                    <button onClick={() => startEdit(c)} className="text-gold-600 hover:text-gold-500">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(c.id)} className="text-red-600 hover:text-red-500">
                      Delete
                    </button>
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
