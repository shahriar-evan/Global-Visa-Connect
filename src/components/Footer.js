const WHATSAPP_NUMBER = "8801XXXXXXXXX"; // TODO: replace with real number, no + or spaces
const CONTACT_EMAIL = "info@globalvisaconnect.com"; // TODO: replace with real inbox

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 grid gap-10 sm:grid-cols-3">
        <div>
          <span className="font-display text-white text-xl">Global Visa Connect</span>
          <p className="mt-3 text-sm leading-relaxed max-w-xs">
            Connecting Dreams, Creating Futures. End-to-end study abroad and visa
            guidance across 10+ destinations.
          </p>
        </div>

        <div>
          <h4 className="text-gold-500 text-xs uppercase tracking-[0.18em] mb-3">
            Talk to us
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-gold-400"
              >
                WhatsApp Support
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-gold-400">
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-gold-500 text-xs uppercase tracking-[0.18em] mb-3">
            Destinations
          </h4>
          <p className="text-sm leading-relaxed">
            Malta · Lithuania · Greece · Spain · Hungary · USA · UK · Australia ·
            Canada · Malaysia · Cyprus · Ireland
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Global Visa Connect. Trusted · Transparent · Successful.
      </div>
    </footer>
  );
}
