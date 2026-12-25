import { CONTACT_EMAIL } from "@/lib/contact";

export default function State({ status, empty }) {
  if (status === "loading") return <p className="gv-state" role="status">Collecting the latest fees…</p>;
  if (status === "error")
    return (
      <p className="gv-state" role="alert">
        The fee list did not load. Check your connection and refresh the page, or write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    );
  return <p className="gv-state">{empty}</p>;
}
