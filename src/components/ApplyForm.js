"use client";

import { useEffect, useState } from "react";
import { collection, addDoc, serverTimestamp, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

const EMPTY = {
  fullName: "",
  email: "",
  phone: "",
  whatsapp: "",
  countryId: "",
  universityId: "",
  programInterest: "",
  message: "",
};

export default function ApplyForm({ presetCountryId, presetUniversityId }) {
  const [countries, setCountries] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [form, setForm] = useState({
    ...EMPTY,
    countryId: presetCountryId || "",
    universityId: presetUniversityId || "",
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  useEffect(() => {
    getDocs(collection(db, "countries")).then((snap) => {
      setCountries(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  }, []);

  useEffect(() => {
    if (!form.countryId) {
      setUniversities([]);
      return;
    }
    const q = query(collection(db, "universities"), where("countryId", "==", form.countryId));
    getDocs(q).then((snap) => {
      setUniversities(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  }, [form.countryId]);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const docRef = await addDoc(collection(db, "applications"), {
        ...form,
        status: "new",
        createdAt: serverTimestamp(),
      });

      // Fire-and-forget email notification via API route; form still
      // succeeds for the student even if email sending fails server-side.
      fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: docRef.id, ...form }),
      }).catch(() => {});

      setStatus("success");
      setForm(EMPTY);
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="boarding-pass p-8 text-center">
        <p className="font-display text-2xl text-navy-950 mb-2">Application received</p>
        <p className="text-navy-700/70">
          Thanks — our team will reach out on WhatsApp or email within 1–2 business
          days to continue your application.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-gold-600 hover:text-gold-500"
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="boarding-pass p-6 sm:p-8 grid gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Full name">
          <input
            required
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            className="field"
            placeholder="As on passport"
          />
        </Field>
        <Field label="Email">
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="field"
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Phone">
          <input
            required
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="field"
            placeholder="+880 1XXXXXXXXX"
          />
        </Field>
        <Field label="WhatsApp number (if different)">
          <input
            value={form.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
            className="field"
            placeholder="Optional"
          />
        </Field>
        <Field label="Destination country">
          <select
            required
            value={form.countryId}
            onChange={(e) => update("countryId", e.target.value)}
            className="field"
          >
            <option value="">Select country</option>
            {countries.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Preferred university (optional)">
          <select
            value={form.universityId}
            onChange={(e) => update("universityId", e.target.value)}
            className="field"
            disabled={!universities.length}
          >
            <option value="">Not sure yet</option>
            {universities.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Program / field of interest">
        <input
          value={form.programInterest}
          onChange={(e) => update("programInterest", e.target.value)}
          className="field"
          placeholder="e.g. Computer Science, Bachelor's"
        />
      </Field>

      <Field label="Anything else we should know?">
        <textarea
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          rows={4}
          className="field"
          placeholder="Budget, intake preference, current qualifications..."
        />
      </Field>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="justify-self-start rounded-full bg-navy-900 px-8 py-3 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60 transition-colors"
      >
        {status === "submitting" ? "Submitting..." : "Submit application"}
      </button>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong. Please try again or message us on WhatsApp.
        </p>
      )}

      <style jsx>{`
        .field {
          width: 100%;
          border: 1px solid rgba(11, 24, 48, 0.15);
          border-radius: 10px;
          padding: 0.6rem 0.85rem;
          font-size: 0.9rem;
          background: #fff;
        }
        .field:focus {
          outline: 2px solid #d4af37;
          outline-offset: 1px;
        }
      `}</style>
    </form>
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
