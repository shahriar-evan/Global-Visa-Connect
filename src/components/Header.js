"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { isAdminEmail } from "@/lib/adminEmails";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/countries", label: "Countries" },
  { href: "/apply", label: "Apply" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const showAdminEntry = !!user && isAdminEmail(user.email);

  return (
    <header className="sticky top-0 z-40 bg-navy-900/95 backdrop-blur border-b border-gold-500/20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/image.png"
            alt="Global Visa Connect Logo"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-contain"
          />
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-white text-lg tracking-wide">
              Global Visa Connect
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-gold-500">
              Education Visa Consultancy
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/85 hover:text-gold-400 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/apply"
            className="rounded-full bg-gold-500 px-5 py-2 text-sm font-semibold text-navy-950 hover:bg-gold-400 transition-colors"
          >
            Start Application
          </Link>

          {showAdminEntry && (
            <Link
              href="/admin/dashboard"
              aria-label="Admin dashboard"
              title="Admin dashboard"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 hover:border-gold-400 hover:text-gold-400 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </Link>
          )}
        </nav>

        <button
          aria-label="Toggle menu"
          className="md:hidden text-white"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-gold-500/20 bg-navy-900 px-5 py-4 flex flex-col gap-4">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-white/90 text-sm font-medium"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/apply"
            onClick={() => setOpen(false)}
            className="rounded-full bg-gold-500 px-5 py-2 text-sm font-semibold text-navy-950 text-center"
          >
            Start Application
          </Link>
          {showAdminEntry && (
            <Link
              href="/admin/dashboard"
              onClick={() => setOpen(false)}
              className="text-white/70 text-sm font-medium"
            >
              Admin dashboard
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
