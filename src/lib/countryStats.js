import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

// Fetches every university doc once and tallies how many belong to each
// country. Used to keep the "N universities listed" count on country cards
// in sync with what's actually in Universities & Fees, instead of a stale
// stored number.
export async function getUniversityCounts() {
  const snap = await getDocs(collection(db, "universities"));
  const counts = {};
  snap.docs.forEach((d) => {
    const countryId = d.data().countryId;
    if (!countryId) return;
    counts[countryId] = (counts[countryId] || 0) + 1;
  });
  return counts;
}

export function withUniversityCounts(countries, counts) {
  return countries.map((c) => ({ ...c, universityCount: counts[c.id] || 0 }));
}
