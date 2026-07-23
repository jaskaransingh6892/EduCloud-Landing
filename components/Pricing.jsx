"use client";

import { useEffect, useState } from "react";
import { Check, Zap } from "lucide-react";
import Reveal from "@/components/Reveal";
import { PORTAL_URL, API_BASE } from "@/lib/config";

// The three terms a school can buy, matching BillingCycle in the portal.
const PERIODS = [
  { id: 2, label: "Quarterly", short: "per quarter", months: 3 },
  { id: 3, label: "Half-Yearly", short: "per half-year", months: 6 },
  { id: 4, label: "Annual", short: "per year", months: 12 },
];

// Shown until (and if) the live plans load, so the section is never empty. Mirrors the
// seeded tiers in the portal.
const FALLBACK = [
  { name: "Trial", isTrial: true, trialDays: 7, prices: { 2: 0, 3: 0, 4: 0 },
    blurb: "Explore the whole platform free for a week — no commitment.",
    features: ["Up to 50 students", "Up to 10 teachers", "All core modules"] },
  { name: "Basic", prices: { 2: 4999, 3: 7999, 4: 14999 },
    blurb: "For growing schools digitising their daily operations.",
    features: ["Up to 300 students", "Up to 40 teachers", "All core modules"] },
  { name: "Standard", highlight: true, prices: { 2: 7999, 3: 12999, 4: 24999 },
    blurb: "A complete ERP for medium-sized schools that need the full toolkit.",
    features: ["Up to 700 students", "Up to 100 teachers", "All core modules"] },
  { name: "Premium", prices: { 2: 14999, 3: 25999, 4: 49999 },
    blurb: "Every feature, priority support and a dedicated database.",
    features: ["Unlimited students", "Unlimited teachers", "All core modules"] },
];

function money(v) {
  return !v || v <= 0 ? "Free" : "₹" + Number(v).toLocaleString("en-IN");
}

function features(p) {
  return [
    p.maxStudents === 0 ? "Unlimited students" : `Up to ${p.maxStudents} students`,
    p.maxTeachers === 0 ? "Unlimited teachers" : `Up to ${p.maxTeachers} teachers`,
    "All core modules",
  ];
}

// How much a longer term saves against paying quarterly for the same stretch of time.
function savingsPercent(prices, periodId) {
  const quarterly = Number(prices[2]) || 0;
  const chosen = Number(prices[periodId]) || 0;
  if (periodId === 2 || quarterly <= 0 || chosen <= 0) return 0;
  const months = PERIODS.find((x) => x.id === periodId)?.months || 3;
  const atQuarterlyRate = quarterly * (months / 3);
  if (atQuarterlyRate <= chosen) return 0;
  return Math.round(((atQuarterlyRate - chosen) / atQuarterlyRate) * 100);
}

export default function Pricing() {
  const [plans, setPlans] = useState(FALLBACK);
  const [period, setPeriod] = useState(2); // quarterly first — the smallest commitment

  useEffect(() => {
    let alive = true;
    fetch(`${API_BASE}/api/public/plans`, { headers: { Accept: "application/json" } })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((rows) => {
        if (!alive || !Array.isArray(rows) || rows.length === 0) return;
        setPlans(
          rows.map((p) => ({
            name: p.name,
            isTrial: p.isTrial || !p.priceAnnual,
            trialDays: p.trialDays || p.durationDays || 7,
            prices: {
              2: p.priceQuarterly,
              3: p.priceHalfYearly,
              4: p.priceAnnual,
            },
            highlight: (p.name || "").toLowerCase() === "standard",
            blurb: (p.description || "").trim(),
            features: features(p),
          }))
        );
      })
      .catch(() => { /* keep fallback */ });
    return () => { alive = false; };
  }, []);

  const active = PERIODS.find((x) => x.id === period) || PERIODS[0];

  return (
    <section id="pricing" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-bold uppercase tracking-widest text-brand-600">Simple pricing</span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          One plan per school. Grow whenever you need.
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Start free, then pick the tier that fits your size. Pay quarterly, half-yearly or annually —
          switch, upgrade or renew anytime from the admin portal.
        </p>
      </Reveal>

      {/* Billing-term switch — quarterly is shown first. */}
      <Reveal delay={80} className="mt-10 flex justify-center">
        <div
          role="tablist"
          aria-label="Billing period"
          className="inline-flex rounded-2xl border border-slate-200 bg-slate-50 p-1.5 shadow-sm"
        >
          {PERIODS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={period === p.id}
              onClick={() => setPeriod(p.id)}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition sm:px-5 ${
                period === p.id
                  ? "bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-soft"
                  : "text-slate-600 hover:text-brand-600"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p, i) => {
          const amount = p.isTrial ? 0 : p.prices?.[period];
          const saves = p.isTrial ? 0 : savingsPercent(p.prices || {}, period);
          return (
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
                  <span className="text-3xl font-extrabold text-slate-900">{money(amount)}</span>
                  <span className="text-sm font-semibold text-slate-400">
                    / {p.isTrial ? `${p.trialDays || 7} days` : active.short}
                  </span>
                </div>
                <div className="mt-1.5 h-5">
                  {saves > 0 && (
                    <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                      Save {saves}% vs quarterly
                    </span>
                  )}
                </div>
                {p.blurb && (
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-500">{p.blurb}</p>
                )}
                <ul className="mb-7 mt-5 space-y-3">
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
                  className={`mt-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                    p.highlight
                      ? "bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-soft hover:opacity-90"
                      : "border border-slate-300 text-slate-700 hover:border-brand-400 hover:text-brand-600"
                  }`}
                >
                  Get started
                </a>
              </div>
            </Reveal>
          );
        })}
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
