import Link from "next/link";
import Image from "next/image";

export default function CountryCard({ country }) {
  const { name, slug, flagCode, region, universityCount = 0 } = country;

  return (
    <Link href={`/countries/${slug}`} className="group block">
      <div className="boarding-pass tear-line-wrapper flex" style={{ "--stub-bg": "#F7F5EF" }}>
        <div className="flex-1 p-6 flex items-center gap-4">
          {flagCode ? (
            <Image
              src={`https://flagcdn.com/w80/${flagCode.toLowerCase()}.png`}
              alt={`${name} flag`}
              width={48}
              height={34}
              className="rounded-sm border border-navy-900/10 shrink-0"
            />
          ) : (
            <div className="h-9 w-12 rounded-sm bg-navy-900/10 shrink-0" />
          )}
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-navy-700/60">
              {region || "Destination"}
            </p>
            <h3 className="font-display text-xl text-navy-950 truncate">{name}</h3>
            <p className="text-xs text-navy-700/70 mt-0.5">
              {universityCount} {universityCount === 1 ? "university" : "universities"} listed
            </p>
          </div>
        </div>

        <div className="tear-line w-24 shrink-0 flex flex-col items-center justify-center gap-2 py-4 bg-paper/60">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-navy-700/50 rotate-90 whitespace-nowrap">
            View Fees
          </span>
          <span className="mt-2 flex h-8 w-8 items-center justify-center rounded-full bg-gold-500 text-navy-950 group-hover:bg-gold-400 transition-colors">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
