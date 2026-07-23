"use client";

import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import { API_BASE } from "@/lib/config";

const STATIC = [
  { v: "1", k: "Unified portal" },
  { v: "5", k: "Role types" },
  { v: "25+", k: "Modules" },
  { v: "∞", k: "Organizations" },
];

// Counted once per browser session, so a reload or a jump between sections doesn't inflate it.
const SESSION_KEY = "ec_visit_counted";

export default function Stats() {
  const [visits, setVisits] = useState(null);

  useEffect(() => {
    let alive = true;

    let counted = false;
    try { counted = sessionStorage.getItem(SESSION_KEY) === "1"; } catch { /* private mode */ }

    const url = `${API_BASE}/api/public/${counted ? "visits" : "visit"}`;
    fetch(url, {
      method: counted ? "GET" : "POST",
      headers: { Accept: "application/json" },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (!alive) return;
        if (!counted) {
          try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* ignore */ }
        }
        const n = Number(d?.visits);
        if (Number.isFinite(n) && n > 0) setVisits(n);
      })
      .catch(() => { /* the counter is decoration — stay silent */ });

    return () => { alive = false; };
  }, []);

  // The visit tile only appears once there's a real number to show.
  const items = visits === null
    ? STATIC
    : [...STATIC, { v: visits.toLocaleString("en-IN"), k: "Visitors" }];

  return (
    <section className="border-y border-slate-200 bg-slate-50">
      <div
        className={`mx-auto grid max-w-7xl gap-6 px-5 py-10 grid-cols-2 lg:px-8 ${
          items.length === 5 ? "sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-4"
        }`}
      >
        {items.map((s, i) => (
          <Reveal key={s.k} delay={i * 60} className="text-center">
            <CountUp value={s.v} className="block text-4xl font-extrabold gradient-text" />
            <div className="mt-1 text-sm font-semibold uppercase tracking-wide text-slate-500">
              {s.k}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
