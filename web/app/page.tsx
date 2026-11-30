"use client";

import React, { useEffect, useState } from "react";
import {
  Bell,
  Check,
  ShieldCheck,
  TrendingDown,
  Wallet,
  Scale,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";
import ApplicantForm from "./applicant-form";
import { FeatureProgressionCard, PortfolioOverviewCard } from "./model/evaluation";
import type { ApplicantInput } from "./api/score/route";

const PRESETS: (ApplicantInput & { tag: string; shortId: string; bio: string })[] = [
  {
    sk_id_curr: 100001,
    tag: "A+ Credit",
    shortId: "Maya",
    label: "Maya (A+ Credit)",
    bio: "$135k income · $569k loan · Strong credit & zero late bills",
    ext_source_1: 0.75,
    ext_source_2: 0.79,
    ext_source_3: 0.66,
    amt_credit: 568800,
    amt_income_total: 135000,
    amt_annuity: 20560,
    days_employed_years: 6.4,
    inst_12m_late_ratio: 0.0,
    bureau_active_util: 0.18,
    education: "Higher education",
  },
  {
    sk_id_curr: 100005,
    tag: "Steady",
    shortId: "Liam",
    label: "Liam (Steady)",
    bio: "$145k income · $420k loan · Low card debt & 5 yrs at job",
    ext_source_1: 0.56,
    ext_source_2: 0.62,
    ext_source_3: 0.58,
    amt_credit: 420000,
    amt_income_total: 145000,
    amt_annuity: 19200,
    days_employed_years: 4.8,
    inst_12m_late_ratio: 0.04,
    bureau_active_util: 0.28,
    education: "Higher education",
  },
  {
    sk_id_curr: 100013,
    tag: "Verify",
    shortId: "Noah",
    label: "Noah (Needs Review)",
    bio: "$120k income · $780k loan · Some recent late payments",
    ext_source_1: 0.34,
    ext_source_2: 0.41,
    ext_source_3: 0.36,
    amt_credit: 780000,
    amt_income_total: 120000,
    amt_annuity: 42500,
    days_employed_years: 2.1,
    inst_12m_late_ratio: 0.16,
    bureau_active_util: 0.58,
    education: "Secondary",
  },
  {
    sk_id_curr: 100028,
    tag: "Tight",
    shortId: "Zoe",
    label: "Zoe (Tight Budget)",
    bio: "$115k income · $890k loan · High monthly payment burden",
    ext_source_1: 0.29,
    ext_source_2: 0.35,
    ext_source_3: 0.31,
    amt_credit: 890000,
    amt_income_total: 115000,
    amt_annuity: 49000,
    days_employed_years: 1.5,
    inst_12m_late_ratio: 0.22,
    bureau_active_util: 0.68,
    education: "Secondary",
  },
  {
    sk_id_curr: 100042,
    tag: "High Debt",
    shortId: "Cole",
    label: "Cole (High Debt)",
    bio: "$105k income · $1.15M loan · 38% late bills & 88% card usage",
    ext_source_1: 0.18,
    ext_source_2: 0.22,
    ext_source_3: 0.19,
    amt_credit: 1150000,
    amt_income_total: 105000,
    amt_annuity: 68000,
    days_employed_years: 0.8,
    inst_12m_late_ratio: 0.38,
    bureau_active_util: 0.88,
    education: "Secondary",
  },
];

export default function CredifyDashboard() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [applicant, setApplicant] = useState<ApplicantInput>(PRESETS[0]);
  const [showControls, setShowControls] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(applicant),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setResult(data);
      });
    return () => {
      cancelled = true;
    };
  }, [applicant]);

  const pdPct = result ? (result.default_probability * 100).toFixed(2) : "3.24";
  const tier = result?.risk_tier ?? "AUTO_APPROVE";
  const topRisk = result?.risk_drivers?.[0];
  const topProtective = result?.protective_factors?.[0];

  const badgeStyle =
    tier === "AUTO_APPROVE"
      ? "bg-emerald-400 text-slate-950"
      : tier === "MANUAL_REVIEW"
      ? "bg-lime-300 text-slate-950"
      : "bg-rose-400 text-slate-950";

  const badgeText =
    tier === "AUTO_APPROVE"
      ? "approved!"
      : tier === "MANUAL_REVIEW"
      ? "review"
      : "declined";

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-start lg:justify-center p-3 sm:p-6 lg:p-8 overflow-x-hidden">
      <div className="glass-shell w-full max-w-6xl rounded-[32px] p-6 sm:p-8 space-y-6">
        {/* Top Header */}
                <header className="relative flex items-center justify-between gap-3 mb-5 sm:mb-6">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#13242D] border border-white/15 shadow-md flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6" viewBox="0 0 64 64" fill="none">
                <defs>
                  <linearGradient id="credifyLogoHdr" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="55%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#FACC15" />
                  </linearGradient>
                </defs>
                <path
                  d="M44.5 22.5A15.5 15.5 0 1 0 44.5 41.5"
                  stroke="url(#credifyLogoHdr)"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <path
                  d="M27.5 32.5L31.5 36.5L41 26.5"
                  stroke="#F8FAFC"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Credify
            </h1>
            <span className="hidden md:inline-flex glass-pill text-xs text-slate-200/90 px-3 py-1 rounded-full">
              Dual-Model AI · 79.1% Accuracy
            </span>
          </div>

          {/* Desktop Controls */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={() => setShowControls((s) => !s)}
              className="glass-pill hover:bg-white/15 text-xs sm:text-sm text-slate-100 px-4 py-2 rounded-full flex items-center gap-2 whitespace-nowrap transition"
            >
              <SlidersHorizontal className="w-4 h-4 flex-shrink-0" />
              <span>{showControls ? "Hide Controls" : "Simulate Applicant"}</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label="Toggle color theme"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="glass-pill hover:bg-white/15 text-xs text-slate-200 px-3 py-2 rounded-full flex items-center gap-1.5 transition"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-300" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-sky-500" />
                  <span>Dark</span>
                </>
              )}
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-300/80 to-cyan-500/80 border border-white/25 flex items-center justify-center text-xs font-bold text-slate-950 shadow">
              OD
            </div>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="sm:hidden w-10 h-10 rounded-2xl glass-pill flex items-center justify-center text-white hover:bg-white/15 transition"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Mobile Frosted Dropdown Menu */}
          {mobileMenuOpen && (
            <div className="sm:hidden absolute right-0 top-12 z-40 w-64 rounded-2xl bg-[#13222a]/95 backdrop-blur-2xl border border-white/15 shadow-2xl p-3 space-y-2">
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-white/[0.05]">
                <span className="text-[11px] font-medium text-emerald-300">
                  Dual-Model AI · 79.1% Accuracy
                </span>
                <span className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-300/80 to-cyan-500/80 flex items-center justify-center text-[10px] font-bold text-slate-950">
                  OD
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowControls((s) => !s);
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium text-white hover:bg-white/10 transition"
              >
                <span className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-sky-300" />
                  {showControls ? "Hide What-If Controls" : "Simulate Applicant"}
                </span>
                <span className="text-[10px] text-slate-400">Sliders</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTheme((t) => (t === "dark" ? "light" : "dark"));
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium text-white hover:bg-white/10 transition"
              >
                <span className="flex items-center gap-2">
                  {theme === "dark" ? (
                    <>
                      <Sun className="w-4 h-4 text-amber-300" />
                      Switch to Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 text-sky-400" />
                      Switch to Dark Mode
                    </>
                  )}
                </span>
                <span className="text-[10px] text-slate-400">Theme</span>
              </button>
            </div>
          )}
        </header>

        {/* Top 3-Column Bento Row */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Col 1: Validation Climb (5 cols) */}
          <div className="lg:col-span-5">
            <FeatureProgressionCard />
          </div>

          {/* Col 2: 3 Stacked KPI Cards (3 cols) */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-4">
            <div className="glass-card rounded-3xl overflow-hidden p-4 flex items-start gap-3 min-w-0 flex-1">
              <div className="w-11 h-11 flex-shrink-0 rounded-full bg-white/10 flex items-center justify-center text-emerald-300">
                <TrendingDown className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-white">94.5%</div>
                <div className="text-xs font-medium text-slate-200">On-Time Repayment</div>
                <div className="text-[11px] text-slate-300/75">Only 5.5% default risk</div>
              </div>
            </div>

            <div className="glass-card rounded-3xl overflow-hidden p-4 flex items-start gap-3 min-w-0 flex-1">
              <div className="w-11 h-11 flex-shrink-0 rounded-full bg-white/10 flex items-center justify-center text-sky-300">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-white">89.8%</div>
                <div className="text-xs font-medium text-slate-200">Applicants Approved</div>
                <div className="text-[11px] text-slate-300/75">9 in 10 borrowers funded</div>
              </div>
            </div>

            <div className="glass-card rounded-3xl overflow-hidden p-4 flex items-start gap-3 min-w-0 flex-1">
              <div className="w-11 h-11 flex-shrink-0 rounded-full bg-white/10 flex items-center justify-center text-lime-300">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-white">+24.6%</div>
                <div className="text-xs font-medium text-slate-200">Net Portfolio Gain</div>
                <div className="text-[11px] text-slate-300/75">After 4x default loss weight</div>
              </div>
            </div>
          </div>

          {/* Col 3: Portfolio Mix Donut (4 cols) */}
          <div className="lg:col-span-4">
            <PortfolioOverviewCard />
          </div>
        </section>

        {/* Bottom 2-Column Bento Row */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Bottom-Left: Policy Guardrails & Live SHAP Drivers (7 cols) */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 flex flex-col justify-between">
            <h2 className="text-lg font-semibold text-white mb-4">
              SHAP Reason Codes & Policy Guardrails
            </h2>

            <div className="divide-y divide-white/10">
            <div className="divide-y divide-white/10">
              {/* Row 1: Top Risk Driver */}
              <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div className="w-8 h-8 flex-shrink-0 rounded-full border-2 border-lime-300/80 border-t-transparent flex items-center justify-center text-[10px] font-bold text-lime-300">
                    +Risk
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white">
                      {topRisk?.title ?? "Heavy Monthly Installment Burden"}
                    </div>
                    <div className="text-[11px] text-slate-300/85">
                      {topRisk?.description ?? "Annual payments tighten monthly cash flow"} ·{" "}
                      <span className="font-mono text-[10px] text-slate-400">
                        {topRisk?.feature ?? "PAYMENT_RATE"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 pl-11 sm:pl-0 sm:flex-shrink-0">
                  <span className="text-xs text-slate-300 font-mono">
                    {topRisk ? `${topRisk.formatted_value} (${topRisk.shap_impact > 0 ? "+" : ""}${topRisk.shap_impact})` : "9.4% / yr (+0.213)"}
                  </span>
                  <span className="bg-lime-300 text-slate-950 text-xs font-semibold px-3.5 py-1 rounded-full whitespace-nowrap">
                    Increases Risk
                  </span>
                </div>
              </div>

              {/* Row 2: Top Protective Factor */}
              <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div className="w-8 h-8 flex-shrink-0 rounded-full bg-white/15 flex items-center justify-center text-emerald-300">
                    <Check className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white">
                      {topProtective?.title ?? "Strong External Credit Bureau Rating"}
                    </div>
                    <div className="text-[11px] text-slate-300/85">
                      {topProtective?.description ?? "Combined bureau score signals reliable repayment history"} ·{" "}
                      <span className="font-mono text-[10px] text-slate-400">
                        {topProtective?.feature ?? "EXT_SOURCE_MEAN"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 pl-11 sm:pl-0 sm:flex-shrink-0">
                  <span className="text-xs text-slate-300 font-mono">
                    {topProtective ? `${topProtective.formatted_value} (${topProtective.shap_impact})` : "0.73 / 1.00 (-0.315)"}
                  </span>
                  <span className="bg-emerald-400 text-slate-950 text-xs font-semibold px-3.5 py-1 rounded-full whitespace-nowrap">
                    Lowers Risk
                  </span>
                </div>
              </div>

              {/* Row 3: Underwriting Cutoff Check */}
              <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div className="w-8 h-8 flex-shrink-0 rounded-full border-2 border-sky-300/80 border-l-transparent flex items-center justify-center text-[10px] font-bold text-sky-300">
                    PD
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-white">
                      Optimal Underwriting Cutoff Check
                    </div>
                    <div className="text-[11px] text-slate-300/80">
                      {result?.recommended_action ?? "Approve loan automatically at standard pricing"}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 pl-11 sm:pl-0 sm:flex-shrink-0">
                  <span className="text-xs text-slate-300 font-mono">
                    {pdPct}% / 19.0%
                  </span>
                  <span className={`${badgeStyle} text-xs font-semibold px-3.5 py-1 rounded-full whitespace-nowrap`}>
                    {tier === "AUTO_APPROVE" ? "Complete" : tier === "MANUAL_REVIEW" ? "On Going" : "Blocked"}
                  </span>
                </div>
              </div>
            </div>

            {showControls && (
              <ApplicantForm
                value={applicant}
                onChange={setApplicant}
                onReset={() => setApplicant(PRESETS[selectedIdx])}
              />
            )}
          </div>

          {/* Bottom-Right: Applicant Preset Strip + Output Decision Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            {/* Applicant Selector Strip (matches June 2023 date strip) */}
            <div className="glass-card rounded-3xl overflow-hidden p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-base font-semibold text-white">
                    Sample Borrowers
                  </h2>
                  <p className="text-[11px] text-slate-300/80 mt-0.5">
                    {applicant.label === "Custom What-If"
                      ? `Custom sliders · $${(applicant.amt_credit / 1000).toFixed(0)}k loan`
                      : PRESETS[selectedIdx].bio}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    onClick={() => {
                      const next = (selectedIdx - 1 + PRESETS.length) % PRESETS.length;
                      setSelectedIdx(next);
                      setApplicant(PRESETS[next]);
                    }}
                    className="w-7 h-7 rounded-full glass-pill flex items-center justify-center text-slate-200 hover:bg-white/15"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      const next = (selectedIdx + 1) % PRESETS.length;
                      setSelectedIdx(next);
                      setApplicant(PRESETS[next]);
                    }}
                    className="w-7 h-7 rounded-full glass-pill flex items-center justify-center text-slate-200 hover:bg-white/15"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2 text-center">
                {PRESETS.map((p, idx) => {
                  const active = idx === selectedIdx && applicant.label !== "Custom What-If";
                  return (
                    <button
                      key={p.sk_id_curr}
                      onClick={() => {
                        setSelectedIdx(idx);
                        setApplicant(p);
                      }}
                      className={`rounded-2xl py-2.5 px-1 transition flex flex-col items-center gap-1 ${
                        active
                          ? "bg-white/25 border border-white/25 text-white shadow-sm"
                          : "hover:bg-white/10 text-slate-300"
                      }`}
                    >
                      <span className="text-[10px] opacity-80 whitespace-nowrap">{p.tag}</span>
                      <span className="text-sm font-bold">{p.shortId}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Output Card (matches bottom-right Output card) */}
            <div className="glass-card rounded-3xl overflow-hidden p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-semibold text-white">Decision Result</h2>
                <span className="glass-pill text-xs text-slate-200 px-3 py-1 rounded-full">
                  {applicant.label === "Custom What-If"
                    ? "Custom Profile"
                    : `Borrower: ${PRESETS[selectedIdx].shortId}`}
                </span>
              </div>

              <div className="space-y-3.5">
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3 min-w-0">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white">
                      <Scale className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white tabular-nums">{pdPct}%</div>
                      <div className="text-xs text-slate-300">Missed-Payment Risk</div>
                    </div>
                  </div>

                  <span
                    className={`${badgeStyle} text-xs font-semibold px-4 py-1.5 rounded-full shadow-sm`}
                  >
                    {badgeText}
                  </span>
                </div>

                {/* Visual Policy Threshold Gauge */}
                <div className="space-y-1">
                  <div className="relative h-2 w-full rounded-full bg-white/10 overflow-hidden flex">
                    <div className="h-full bg-emerald-400/75" style={{ width: "28%" }} />
                    <div className="h-full bg-lime-300/75" style={{ width: "20%" }} />
                    <div className="h-full bg-rose-400/75" style={{ width: "52%" }} />
                  </div>
                  <div className="relative h-2 -mt-2.5">
                    <div
                      className="w-3 h-3 rounded-full bg-white border-2 border-slate-900 shadow transition-all duration-300 -translate-x-1/2"
                      style={{
                        marginLeft: `${Math.min(98, Math.max(2, Number(pdPct) * 2))}%`,
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-300/80 pt-0.5">
                    <span>0% Safe</span>
                    <span>14.3% Review</span>
                    <span>23.8% Decline</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
