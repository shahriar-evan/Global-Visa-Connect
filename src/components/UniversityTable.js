import Link from "next/link";

function Requirements({ u }) {
  const items = [
    ["IELTS", u.ielts],
    ["PTE", u.pte],
    ["TOEFL", u.toefl],
    ["Duolingo", u.duolingo],
    ["SAT", u.sat],
  ].filter(([, value]) => value);

  if (!items.length) {
    return <span className="text-navy-700/40">—</span>;
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map(([label, value]) => (
        <span
          key={label}
          className="inline-flex items-center gap-1 rounded-full bg-navy-900/5 px-2 py-0.5 font-mono text-[11px] text-navy-800"
        >
          <span className="text-navy-700/60">{label}</span>
          <span className="font-semibold">{value}</span>
        </span>
      ))}
    </div>
  );
}

export default function UniversityTable({ universities }) {
  if (!universities?.length) {
    return (
      <div className="rounded-xl border border-dashed border-navy-900/20 p-10 text-center text-navy-700/60">
        Universities for this destination are being added. Check back soon or
        contact us directly for the latest fee sheet.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-navy-900/10">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-navy-900 text-white">
            <th className="px-5 py-3 text-xs uppercase tracking-wider font-semibold">
              University
            </th>
            <th className="px-5 py-3 text-xs uppercase tracking-wider font-semibold">
              City
            </th>
            <th className="px-5 py-3 text-xs uppercase tracking-wider font-semibold">
              Degree Level
            </th>
            <th className="px-5 py-3 text-xs uppercase tracking-wider font-semibold font-mono">
              Tuition / Year
            </th>
            <th className="px-5 py-3 text-xs uppercase tracking-wider font-semibold">
              Intake
            </th>
            <th className="px-5 py-3 text-xs uppercase tracking-wider font-semibold">
              Min. Requirements
            </th>
            <th className="px-5 py-3" />
          </tr>
        </thead>
        <tbody className="bg-white">
          {universities.map((u, i) => (
            <tr
              key={u.id}
              className={i % 2 ? "bg-paper/60" : "bg-white"}
            >
              <td className="px-5 py-4 font-medium text-navy-950">{u.name}</td>
              <td className="px-5 py-4 text-navy-700/80 text-sm">{u.city}</td>
              <td className="px-5 py-4 text-navy-700/80 text-sm">{u.degreeLevel}</td>
              <td className="px-5 py-4 font-mono text-sm text-navy-950">
                {u.currency || "$"}
                {Number(u.tuitionFeeMin).toLocaleString()}
                {u.tuitionFeeMax ? ` – ${Number(u.tuitionFeeMax).toLocaleString()}` : ""}
              </td>
              <td className="px-5 py-4 text-navy-700/80 text-sm">{u.intake}</td>
              <td className="px-5 py-4">
                <Requirements u={u} />
              </td>
              <td className="px-5 py-4">
                <Link
                  href={`/apply?university=${u.id}&country=${u.countryId}`}
                  className="text-xs font-semibold text-gold-600 hover:text-gold-500 whitespace-nowrap"
                >
                  Apply →
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
