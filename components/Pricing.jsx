"use client";

import { useEffect, useState } from "react";
import { Check, Zap } from "lucide-react";
import Reveal from "@/components/Reveal";
import { PORTAL_URL, API_BASE } from "@/lib/config";

// Shown until (and if) the live plans load, so the section is never empty.
const FALLBACK = [
  { name: "Trial", price: "Free", cadence: "30 days", highlight: false,
    features: ["Up to 50 students", "Up to 20 teachers", "All core modules"] },
  { name: "Basic", price: "₹5,000", cadence: "per year", highlight: false,
    features: ["Up to 300 students", "Up to 50 teachers", "AI assistant included"] },
  { name: "Standard", price: "₹12,000", cadence: "per year", highlight: true,
    features: ["Up to 800 students", "Up to 100 teachers", "Transport & hostel"] },
  { name: "Premium", price: "₹25,000", cadence: "per year", highlight: false,
    features: ["Unlimited students", "Unlimited teachers", "Dedicated database"] },
];

function money(v) {
  return !v || v <= 0 ? "Free" : "₹" + Number(v).toLocaleString("en-IN");
}
function cadence(p) {
  if (p.isTrial || !p.price || p.price <= 0) return `${p.durationDays || 30} days`;
  switch (p.cycle) {
    case 1: return "per month";
    case 2: return "per quarter";
    case 3: return "per half-year";
    case 4: return "per year";
    default: return "one-time";
  }
}
function features(p) {
  return [
    p.maxStudents === 0 ? "Unlimited students" : `Up to ${p.maxStudents} students`,
    p.maxTeachers === 0 ? "Unlimited teachers" : `Up to ${p.maxTeachers} teachers`,
    (p.description && p.description.trim()) || "All core modules",
  ];
}

export default function Pricing() {
  const [plans, setPlans] = useState(FALLBACK);

  useEffect(() => {
    let alive = true;
    fetch(`${API_BASE}/api/public/plans`, { headers: { Accept: "application/json" } })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((rows) => {
        if (!alive || !Array.isArray(rows) || rows.length === 0) return;
        setPlans(
          rows.map((p) => ({
            name: p.name,
            price: money(p.price),
            cadence: cadence(p),
            highlight: (p.name || "").toLowerCase() === "standard",
            features: features(p),
          }))
        );
      })
      .catch(() => { /* keep fallback */ });
    return () => { alive = false; };
  }, []);

  return (
    <section id="pricing" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-bold uppercase tracking-widest text-brand-600">Simple pricing</span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          One plan per school. Grow whenever you need.
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Start free, then pick the tier that fits your size. Upgrade, renew or change plans anytime
          from the admin portal.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p, i) => (
          <Reveal key={p.name + i} delay={(i % 4) * 70}>
            <div
              className={`relative flex h-full flex-col rounded-2xl border p-7 transition hover:-translate-y-1.5 ${
                p.highlight
                  ? "border-brand-400 bg-white shadow-soft ring-2 ring-brand-200"
                  : "border-slate-200 bg-white hover:shadow-soft"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow">
                  Most popular
                </span>
              )}
              <div className="text-sm font-bold uppercase tracking-wide text-slate-500">{p.name}</div>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-slate-900">{p.price}</span>
                <span className="text-sm font-semibold text-slate-400">/ {p.cadence}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" /> {f}
                  </li>
                ))}
              </ul>
              <a
                href={PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                  p.highlight
                    ? "bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-soft hover:opacity-90"
                    : "border border-slate-300 text-slate-700 hover:border-brand-400 hover:text-brand-600"
                }`}
              >
                Get started
              </a>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8 text-center">
        <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-500">
          <Zap className="h-4 w-4 text-brand-500" /> Not sure which fits? Start on the free trial and
          upgrade later.
        </p>
      </Reveal>
    </section>
  );
}
