"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { isAdminEmail } from "@/lib/adminEmails";
import { useMoney } from "@/lib/money";
import { useShortlist } from "@/lib/shortlist";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const saved = useShortlist();
  const { taka, setTaka } = useMoney();
  const { user } = useAuth();
  const nav = [
    ["/countries", "Countries"],
    ["/shortlist", saved.length ? `Shortlist (${saved.length})` : "Shortlist"],
  ];
  if (user && isAdminEmail(user.email)) nav.push(["/admin/dashboard", "Admin"]);

  return (
    <header className="gv-head">
      <a href="#main" className="gv-skip">Skip to content</a>
      <div className="gv-wrap">
        <Link href="/" className="gv-logo" onClick={() => setOpen(false)}>
          <Image src="/image.png" alt="" width={46} height={46} />
          <span>Global Visa Connect</span>
        </Link>
        <button type="button" className="gv-menu" aria-expanded={open} aria-controls="gv-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="gv-nav" className={open ? "open" : ""} aria-label="Main">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <div className="gv-cur" role="group" aria-label="Show fees in">
            <button type="button" aria-pressed={!taka} onClick={() => setTaka(false)}>Local fee</button>
            <button type="button" aria-pressed={taka} onClick={() => setTaka(true)}>Taka</button>
          </div>
          <Link href="/apply" className="gv-btn" onClick={() => setOpen(false)}>Apply</Link>
        </nav>
      </div>
    </header>
  );
}
