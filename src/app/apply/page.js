"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyForm from "@/components/ApplyForm";

function ApplyContent() {
  const params = useSearchParams();
  const countryId = params.get("country") || "";
  const universityId = params.get("university") || "";

  return (
    <section className="mx-auto max-w-3xl px-5 sm:px-8 py-14">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-600 mb-2">
        Application
      </p>
      <h1 className="font-display text-4xl text-navy-950 mb-3">Start your application</h1>
      <p className="text-navy-700/70 mb-10 max-w-xl">
        Fill in your details below. Our team will contact you on WhatsApp or
        email within 1–2 business days to guide you through the next steps.
      </p>
      <ApplyForm presetCountryId={countryId} presetUniversityId={universityId} />
    </section>
  );
}

export default function ApplyPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<div className="py-24 text-center text-navy-700/60">Loading...</div>}>
        <ApplyContent />
      </Suspense>
      <Footer />
    </>
  );
}
