"use client";

import { useEffect, useRef, useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Stamp from "@/components/Stamp";
import { useCatalog } from "@/lib/catalog";
import { CONTACT_EMAIL } from "@/lib/contact";
import { useMoney } from "@/lib/money";

const EMPTY = { fullName: "", email: "", phone: "", whatsapp: "", countryId: "", universityId: "", programInterest: "", message: "" };
const STEPS = ["Where", "About you", "Check and send"];

export default function ApplyForm({ presetCountryId, presetUniversityId }) {
  const { countries, status: loaded } = useCatalog();
  const { range } = useMoney();
  const [form, setForm] = useState({ ...EMPTY, countryId: presetCountryId || "", universityId: presetUniversityId || "" });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const head = useRef(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) head.current?.focus();
  }, [step, status]);

  const country = countries.find((c) => c.id === form.countryId);
  const university = country?.universities.find((u) => u.id === form.universityId);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value, ...(field === "countryId" ? { universityId: "" } : {}) }));
    setErrors((e) => ({ ...e, [field]: "" }));
  }

  function check(at) {
    const e = {};
    if (at === 0 && !form.countryId) e.countryId = "Pick a country to go on.";
    if (at === 1) {
      if (form.fullName.trim().length < 2) e.fullName = "Write your name as it is on your passport.";
      if (!/^\S+@\S+\.\S{2,}$/.test(form.email.trim())) e.email = "This email looks incomplete.";
      if (form.phone.replace(/\D/g, "").length < 8) e.phone = "This phone number looks too short.";
    }
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) document.getElementById(`f-${first}`)?.focus();
    return !first;
  }

  const go = (to) => {
    moved.current = true;
    setStep(to);
  };

  async function handleSubmit(e) {
    e.preventDefault();
    if (step < 2) return check(step) && go(step + 1);
    moved.current = true;
    setStatus("submitting");
    const data = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
    try {
      const docRef = await addDoc(collection(db, "applications"), { ...data, status: "new", createdAt: serverTimestamp() });
      // The application is already saved, so a failed email never blocks the student.
      fetch("/api/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: docRef.id, ...data }) }).catch(() => {});
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "success")
    return (
      <div className="gv-env">
        <h2 tabIndex={-1} ref={head}>On its way, {form.fullName.trim().split(" ")[0]}.</h2>
        <p>We have your application{country ? ` for ${country.name}` : ""}. Expect a message at {form.email.trim()} or {(form.whatsapp || form.phone).trim()} within 1 to 2 business days.</p>
        <p>Keep these close: passport, certificates and marksheets, and your English test result if you have one.</p>
        <button type="button" className="gv-line" onClick={() => { setForm(EMPTY); setStatus("idle"); go(0); }}>Send another application</button>
        {country && <Stamp country={country} className="corner" />}
      </div>
    );

  const field = (name, label, props = {}, hint) => (
    <div className="gv-f">
      <label htmlFor={`f-${name}`}>{label}</label>
      <input id={`f-${name}`} name={name} value={form[name]} onChange={(e) => update(name, e.target.value)} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `e-${name}` : undefined} {...props} />
      {errors[name] ? <p className="bad" id={`e-${name}`}>{errors[name]}</p> : hint && <p>{hint}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="gv-env" noValidate>
      <ol className="gv-steps">{STEPS.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined} className={i < step ? "past" : ""}>{i < step ? <button type="button" onClick={() => go(i)}>{s}</button> : s}</li>)}</ol>
      {country && <Stamp country={country} className="corner" />}
      <h2 tabIndex={-1} ref={head}>{["Where do you want to study?", "How do we reach you?", "Is this right?"][step]}</h2>

      {step === 0 && (
        <>
          <div className="gv-f">
            <label htmlFor="f-countryId">Country</label>
            <select id="f-countryId" value={country ? form.countryId : ""} onChange={(e) => update("countryId", e.target.value)} aria-invalid={!!errors.countryId} aria-describedby={errors.countryId ? "e-countryId" : undefined}>
              <option value="">{loaded === "loading" ? "Loading…" : "Pick a country"}</option>
              {countries.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            {errors.countryId && <p className="bad" id="e-countryId">{errors.countryId}</p>}
          </div>
          <div className="gv-f">
            <label htmlFor="f-universityId">University, if you know</label>
            <select id="f-universityId" value={form.universityId} disabled={!country?.universities.length} onChange={(e) => update("universityId", e.target.value)}>
              <option value="">Not sure yet</option>
              {country?.universities.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
            {university?.min > 0 && <p>{range(university)} a year</p>}
          </div>
          {field("programInterest", "Subject and level", { placeholder: "Computer Science, Bachelor’s" })}
        </>
      )}
      {step === 1 && (
        <>
          {field("fullName", "Full name", { autoComplete: "name" }, "As on your passport")}
          {field("email", "Email", { type: "email", autoComplete: "email" })}
          {field("phone", "Phone", { type: "tel", autoComplete: "tel", placeholder: "+880 1" })}
          {field("whatsapp", "WhatsApp, if different", { type: "tel" })}
          <div className="gv-f wide">
            <label htmlFor="f-message">Anything else?</label>
            <textarea id="f-message" rows={3} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Budget, when you want to start, your last result" />
          </div>
        </>
      )}
      {step === 2 && (
        <dl className="gv-sum">
          {[["Country", country?.name], ["University", university?.name || "Not sure yet"], ["Subject", form.programInterest], ["Name", form.fullName], ["Email", form.email], ["Phone", form.phone], ["WhatsApp", form.whatsapp || "Same as phone"], ["Note", form.message]].filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      )}

      <div className="gv-row">
        <button type="submit" className="gv-btn" disabled={status === "submitting"}>{step < 2 ? "Next" : status === "submitting" ? "Sending…" : "Send application"}</button>
        {step > 0 && <button type="button" className="gv-line" onClick={() => go(step - 1)}>Back</button>}
      </div>
      {status === "error" && <p className="bad" role="alert">It did not send. Your answers are still here, so please try again, or write to {CONTACT_EMAIL}.</p>}
    </form>
  );
}
