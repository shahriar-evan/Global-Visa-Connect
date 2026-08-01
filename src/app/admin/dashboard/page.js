"use client";

import Link from "next/link";
import AdminGuard from "@/components/AdminGuard";
import { useAuth } from "@/context/AuthContext";

const SECTIONS = [
  { href: "/admin/dashboard/countries", title: "Countries", copy: "Add, edit, or remove destination countries." },
  { href: "/admin/dashboard/universities", title: "Universities & Fees", copy: "Manage universities and tuition fee entries per country." },
  { href: "/admin/dashboard/applications", title: "Applications", copy: "View student applications submitted from the site." },
  { href: "/admin/dashboard/seed", title: "Seed starter data", copy: "One-click add the 8 homepage countries with sample universities." },
];

export default function AdminDashboardPage() {
  const { user, logout } = useAuth();

  return (
    <AdminGuard>
      <div className="min-h-screen bg-paper">
        <header className="bg-navy-900 text-white">
          <div className="mx-auto max-w-5xl px-5 sm:px-8 h-20 flex items-center justify-between">
            <span className="font-display text-lg">GVC Admin</span>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-white/60">{user?.email}</span>
              <button
                onClick={logout}
                className="rounded-full border border-white/30 px-4 py-1.5 hover:border-gold-400 hover:text-gold-400"
              >
                Sign out
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-5 sm:px-8 py-14">
          <h1 className="font-display text-3xl text-navy-950 mb-8">Dashboard</h1>
          <div className="grid gap-5 sm:grid-cols-3">
            {SECTIONS.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="rounded-xl border border-navy-900/10 bg-white p-6 hover:border-gold-500/50 transition-colors"
              >
                <h2 className="font-display text-xl text-navy-950 mb-2">{s.title}</h2>
                <p className="text-sm text-navy-700/70">{s.copy}</p>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </AdminGuard>
  );
}
