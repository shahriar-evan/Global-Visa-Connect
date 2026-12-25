import Link from "next/link";
import Stamp from "@/components/Stamp";

export default function CountryCard({ country }) {
  const n = country.universities.length;
  return (
    <Link href={`/countries/${country.slug}`} className="gv-stamp-link">
      <Stamp country={country} label />
      <span>{n ? `${n} ${n === 1 ? "university" : "universities"}` : "Fee sheet coming"}</span>
    </Link>
  );
}
