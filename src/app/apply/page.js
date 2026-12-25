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
    <main id="main" className="gv-wrap gv-page gv-apply">
      <div>
        <h1>Apply</h1>
        <p className="gv-lead">Three short steps. Our team then contacts you on WhatsApp or email within 1 to 2 business days.</p>
      </div>
      <ApplyForm presetCountryId={countryId} presetUniversityId={universityId} />
    </main>
  );
}

export default function ApplyPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<main className="gv-wrap gv-page" />}>
        <ApplyContent />
      </Suspense>
      <Footer />
    </>
  );
}
