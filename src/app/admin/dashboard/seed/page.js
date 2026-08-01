"use client";

import { useState } from "react";
import Link from "next/link";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import AdminGuard from "@/components/AdminGuard";

const COUNTRIES = [
  { name: "Malta", slug: "malta", flagCode: "mt", region: "Schengen", blurb: "An English-speaking Schengen destination known for affordable, accredited degrees and a growing tech and iGaming sector." },
  { name: "Lithuania", slug: "lithuania", flagCode: "lt", region: "Schengen", blurb: "A rising Baltic study destination with low tuition, EU-recognised degrees, and a strong student community in Vilnius and Kaunas." },
  { name: "Greece", slug: "greece", flagCode: "gr", region: "Schengen", blurb: "Historic universities and Mediterranean living, with English-taught programs increasingly available at private institutions." },
  { name: "Spain", slug: "spain", flagCode: "es", region: "Schengen", blurb: "Vibrant campus life across Madrid and Barcelona, with strong programs in business, design, and engineering." },
  { name: "Hungary", slug: "hungary", flagCode: "hu", region: "Schengen", blurb: "Budapest's universities offer EU-recognised degrees at some of the lowest tuition fees in the Schengen area." },
  { name: "USA", slug: "usa", flagCode: "us", region: "North America", blurb: "The widest range of programs and campus experiences, from large state universities to specialised colleges." },
  { name: "UK", slug: "uk", flagCode: "gb", region: "Europe", blurb: "World-ranked universities and shorter degree lengths (3-year bachelor's), with strong post-study work options." },
  { name: "Australia", slug: "australia", flagCode: "au", region: "Oceania", blurb: "High graduate employability and a large international student community across Sydney, Melbourne, and beyond." },
  { name: "Canada", slug: "canada", flagCode: "ca", region: "North America", blurb: "Strong post-graduation work permit pathways and a well-established route toward permanent residency." },
  { name: "Malaysia", slug: "malaysia", flagCode: "my", region: "Southeast Asia", blurb: "One of the most affordable study destinations for Bangladeshi students, with UK/Australian branch campuses and a large South Asian community." },
  { name: "Cyprus", slug: "cyprus", flagCode: "cy", region: "Europe", blurb: "Low tuition, English-taught programs, and comparatively straightforward visa processing within the EU." },
  { name: "Ireland", slug: "ireland", flagCode: "ie", region: "Europe", blurb: "An English-speaking EU country with strong post-study work visa options and a growing tech job market." },
];

// Starter university entries per country — placeholder tuition ranges (USD/year
// equivalent) and typical minimum English-test / SAT requirements. These are
// STARTING PLACEHOLDERS, not verified figures — review and correct every
// entry from the admin dashboard before students see them as final.
// Score fields left blank ("") mean "not commonly required" for that intake.
const UNIVERSITIES = {
  malta: [
    { name: "University of Malta", city: "Msida", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 8000, tuitionFeeMax: 12000, intake: "Sept / Feb", ielts: "6.0", pte: "51", toefl: "80", duolingo: "100", sat: "" },
    { name: "Malta College of Arts, Science & Technology (MCAST)", city: "Paola", degreeLevel: "Diploma", currency: "$", tuitionFeeMin: 4000, tuitionFeeMax: 7000, intake: "Sept", ielts: "5.5", pte: "42", toefl: "65", duolingo: "90", sat: "" },
  ],
  lithuania: [
    { name: "Vilnius University", city: "Vilnius", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 3500, tuitionFeeMax: 6000, intake: "Sept", ielts: "6.0", pte: "50", toefl: "78", duolingo: "95", sat: "" },
    { name: "Kaunas University of Technology", city: "Kaunas", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 3000, tuitionFeeMax: 5500, intake: "Sept", ielts: "5.5", pte: "45", toefl: "70", duolingo: "90", sat: "" },
  ],
  greece: [
    { name: "Mediterranean College", city: "Athens", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 5500, tuitionFeeMax: 8500, intake: "Oct / Feb", ielts: "5.5", pte: "42", toefl: "65", duolingo: "90", sat: "" },
    { name: "American College of Greece", city: "Athens", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 9000, tuitionFeeMax: 13000, intake: "Sept", ielts: "6.0", pte: "50", toefl: "79", duolingo: "100", sat: "1050" },
  ],
  spain: [
    { name: "IE University", city: "Madrid", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 18000, tuitionFeeMax: 26000, intake: "Sept", ielts: "6.5", pte: "59", toefl: "90", duolingo: "115", sat: "1200" },
    { name: "Universitat Politècnica de Catalunya", city: "Barcelona", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 3000, tuitionFeeMax: 6000, intake: "Sept", ielts: "6.0", pte: "51", toefl: "80", duolingo: "100", sat: "" },
  ],
  hungary: [
    { name: "Budapest Metropolitan University", city: "Budapest", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 4500, tuitionFeeMax: 7000, intake: "Sept / Feb", ielts: "5.5", pte: "43", toefl: "65", duolingo: "90", sat: "" },
    { name: "Corvinus University of Budapest", city: "Budapest", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 6000, tuitionFeeMax: 9500, intake: "Sept", ielts: "6.5", pte: "58", toefl: "90", duolingo: "110", sat: "" },
  ],
  usa: [
    { name: "Arizona State University", city: "Tempe, AZ", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 29000, tuitionFeeMax: 34000, intake: "Aug / Jan", ielts: "6.0", pte: "52", toefl: "72", duolingo: "105", sat: "1060" },
    { name: "University of Central Missouri", city: "Warrensburg, MO", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 16000, tuitionFeeMax: 19000, intake: "Aug / Jan", ielts: "6.0", pte: "50", toefl: "61", duolingo: "95", sat: "" },
  ],
  uk: [
    { name: "University of Hertfordshire", city: "Hatfield", degreeLevel: "Bachelor's", currency: "£", tuitionFeeMin: 14500, tuitionFeeMax: 16500, intake: "Sept / Jan", ielts: "6.0", pte: "51", toefl: "72", duolingo: "100", sat: "" },
    { name: "Coventry University", city: "Coventry", degreeLevel: "Bachelor's", currency: "£", tuitionFeeMin: 15500, tuitionFeeMax: 17500, intake: "Sept / Jan", ielts: "6.0", pte: "59", toefl: "78", duolingo: "100", sat: "" },
  ],
  australia: [
    { name: "Victoria University", city: "Melbourne", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 20000, tuitionFeeMax: 25000, intake: "Feb / July", ielts: "6.0", pte: "50", toefl: "64", duolingo: "100", sat: "" },
    { name: "Federation University Australia", city: "Ballarat", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 18000, tuitionFeeMax: 23000, intake: "Feb / July", ielts: "6.0", pte: "50", toefl: "64", duolingo: "100", sat: "" },
  ],
  canada: [
    { name: "Centennial College", city: "Toronto", degreeLevel: "Diploma", currency: "$", tuitionFeeMin: 15000, tuitionFeeMax: 18000, intake: "Sept / Jan / May", ielts: "6.0", pte: "53", toefl: "80", duolingo: "105", sat: "" },
    { name: "University of Regina", city: "Regina", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 19000, tuitionFeeMax: 23000, intake: "Sept / Jan", ielts: "6.5", pte: "60", toefl: "86", duolingo: "110", sat: "" },
  ],
  malaysia: [
    { name: "Taylor's University", city: "Subang Jaya", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 6000, tuitionFeeMax: 9000, intake: "Jan / May / Sept", ielts: "5.5", pte: "42", toefl: "60", duolingo: "85", sat: "" },
    { name: "Sunway University", city: "Bandar Sunway", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 5500, tuitionFeeMax: 8500, intake: "Jan / May / Sept", ielts: "5.5", pte: "42", toefl: "60", duolingo: "85", sat: "" },
  ],
  cyprus: [
    { name: "European University Cyprus", city: "Nicosia", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 6500, tuitionFeeMax: 9000, intake: "Sept / Feb", ielts: "5.5", pte: "43", toefl: "65", duolingo: "90", sat: "" },
    { name: "Cyprus International University", city: "Nicosia", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 5500, tuitionFeeMax: 8000, intake: "Sept / Feb", ielts: "5.0", pte: "36", toefl: "55", duolingo: "80", sat: "" },
  ],
  ireland: [
    { name: "Dublin Business School", city: "Dublin", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 10000, tuitionFeeMax: 13000, intake: "Sept / Jan", ielts: "6.0", pte: "51", toefl: "80", duolingo: "100", sat: "" },
    { name: "National College of Ireland", city: "Dublin", degreeLevel: "Bachelor's", currency: "$", tuitionFeeMin: 11000, tuitionFeeMax: 14000, intake: "Sept", ielts: "6.0", pte: "51", toefl: "80", duolingo: "100", sat: "" },
  ],
};

export default function SeedPage() {
  const [status, setStatus] = useState("idle"); // idle | running | done | error
  const [log, setLog] = useState([]);

  function addLog(line) {
    setLog((l) => [...l, line]);
  }

  async function handleSeed() {
    setStatus("running");
    setLog([]);
    try {
      const countriesRef = collection(db, "countries");
      const universitiesRef = collection(db, "universities");

      for (const country of COUNTRIES) {
        // Skip if a country with this slug already exists, so this is safe to run more than once.
        const existing = await getDocs(query(countriesRef, where("slug", "==", country.slug)));
        let countryId;

        if (!existing.empty) {
          countryId = existing.docs[0].id;
          addLog(`Skipped "${country.name}" — already exists.`);
        } else {
          const docRef = await addDoc(countriesRef, country);
          countryId = docRef.id;
          addLog(`Added country "${country.name}".`);
        }

        const unis = UNIVERSITIES[country.slug] || [];
        for (const uni of unis) {
          const existingUni = await getDocs(
            query(universitiesRef, where("countryId", "==", countryId), where("name", "==", uni.name))
          );
          if (!existingUni.empty) {
            addLog(`  Skipped "${uni.name}" — already exists.`);
            continue;
          }
          await addDoc(universitiesRef, { ...uni, countryId });
          addLog(`  Added university "${uni.name}".`);
        }
      }

      setStatus("done");
    } catch (err) {
      console.error(err);
      addLog(`Error: ${err.message}`);
      setStatus("error");
    }
  }

  return (
    <AdminGuard>
      <div className="min-h-screen bg-paper">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 py-10">
          <Link href="/admin/dashboard" className="text-sm text-gold-600 font-semibold">
            ← Dashboard
          </Link>
          <h1 className="font-display text-3xl text-navy-950 mt-3 mb-3">Seed starter data</h1>
          <p className="text-sm text-navy-700/70 mb-6">
            This adds 12 popular destination countries (Malta, Lithuania, Greece,
            Spain, Hungary, USA, UK, Australia, Canada, Malaysia, Cyprus, Ireland)
            along with sample universities, placeholder tuition fees, and typical
            minimum IELTS / PTE / TOEFL / Duolingo / SAT requirements for each.
            It's safe to run more than once — anything already added is skipped.{" "}
            <strong>Review and correct every fee, university, and requirement</strong>{" "}
            from Countries / Universities & Fees afterwards — these are starting
            placeholders, not verified figures.
          </p>

          <button
            onClick={handleSeed}
            disabled={status === "running"}
            className="rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
          >
            {status === "running" ? "Seeding..." : "Seed sample data"}
          </button>

          {status === "done" && (
            <p className="mt-4 text-sm text-green-700 font-medium">
              Done. Go to Countries / Universities & Fees to review and edit.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-sm text-red-600 font-medium">
              Something went wrong — see the log below.
            </p>
          )}

          {log.length > 0 && (
            <div className="mt-6 rounded-lg border border-navy-900/10 bg-white p-4 font-mono text-xs text-navy-700/80 whitespace-pre-wrap max-h-80 overflow-y-auto">
              {log.join("\n")}
            </div>
          )}
        </div>
      </div>
    </AdminGuard>
  );
}
