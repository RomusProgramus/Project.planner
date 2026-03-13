"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navigation = [
  { href: "/", label: "Tableau de bord" },
  { href: "/projects", label: "Projets" },
  { href: "/tasks", label: "Taches" },
  { href: "/documents", label: "Documents" },
  { href: "/admin", label: "Administration" }
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="shell-grid">
      <aside className="border-r border-black/5 bg-white/65 px-6 py-8 backdrop-blur">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Project Planner</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">Studio Operations</h1>
          <p className="mt-2 text-sm text-slate-600">
            Gestion projet B2B, traceabilite, documents et rappels.
          </p>
        </div>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-2xl px-4 py-3 text-sm transition ${
                  active
                    ? "bg-teal-700 text-white shadow-lg shadow-teal-900/10"
                    : "bg-white/60 text-slate-700 hover:bg-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className="px-5 py-5 md:px-8 md:py-7">
        <div className="panel min-h-[calc(100vh-2.5rem)] p-5 md:p-7">{children}</div>
      </main>
    </div>
  );
}
