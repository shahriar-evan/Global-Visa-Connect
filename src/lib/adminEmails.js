// Comma-separated list of emails allowed to see the admin entry point in the
// site header, e.g. "shahriarevan545+admin@gmail.com,teammate@gmail.com".
// If this env var is left empty, any signed-in Firebase Auth user is treated
// as admin — safe by default since there is no public sign-up page, so only
// accounts created in Firebase Console > Authentication can sign in at all.
const RAW = process.env.NEXT_PUBLIC_ADMIN_EMAILS || "";

const ADMIN_EMAILS = RAW.split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export function isAdminEmail(email) {
  if (!email) return false;
  if (ADMIN_EMAILS.length === 0) return true;
  return ADMIN_EMAILS.includes(email.toLowerCase());
}
