"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

const MILESTONES = [
  {
    step: "Stage 1",
    label: "App", short: "App",
    title: "Application Form Only",
    detail: "Baseline accuracy using basic income, loan amount, age, and employment details.",
    auc: 0.75498,
    pct: 38,
  },
  {
    step: "Stage 2",
    label: "Bureau", short: "Bur.",
    title: "+ External Credit Bureau",
    detail: "Added external credit bureau debt levels, active loans, and external credit ratings.",
    auc: 0.75966,
    pct: 48,
  },
  {
    step: "Stage 3",
    label: "History", short: "Hist.",
    title: "+ Past Loan Applications",
    detail: "Added approval vs. refusal track record across previous loan applications.",
    auc: 0.76582,
    pct: 58,
  },
  {
    step: "Stage 4",
    label: "Payments", short: "Pay.",
    title: "+ Installment Payment History",
    detail: "Added 13.6M historical installment records tracking late or underpaid bills.",
    auc: 0.77275,
    pct: 68,
  },
  {
    step: "Stage 5",
    label: "Balances", short: "Bal.",
    title: "+ Card & Monthly Balances",
    detail: "Added credit card utilization and 12-month repayment trend shifts.",
    auc: 0.78144,
    pct: 78,
  },
  {
    step: "Stage 6",
    label: "Tuned", short: "Tune",
    title: "+ Tuned Gradient Boosting",
    detail: "Optimized tree regularization and category encoding across 153 engineered features.",
    auc: 0.78928,
    pct: 90,
  },
  {
    step: "Stage 7",
    label: "Final", short: "Final",
    title: "Final Dual-Model Ensemble",
    detail: "Blended LightGBM (43%) + XGBoost (57%) for maximum default detection accuracy.",
    auc: 0.79091,
    pct: 96,
  },
];

export function FeatureProgressionCard() {
  const [activeIdx, setActiveIdx] = useState(MILESTONES.length - 1);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const current = MILESTONES[activeIdx];

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <div className={`glass-card rounded-3xl p-5 flex flex-col justify-between relative h-full ${open ? "z-50" : "z-10"}`}>
      {/* Header with interactive dropdown pill */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Model Accuracy Climb</h2>
          <p className="text-xs text-slate-300/80">
            {current.title} ({(current.auc * 100).toFixed(2)}%)
          </p>
        </div>

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="glass-pill hover:bg-white/15 text-xs text-slate-100 px-3 py-1.5 rounded-full flex items-center gap-1.5 transition"
          >
            <span>{current.label}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-slate-300 transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Floating Popover — overlays card without shifting grid height */}
          {open && (
            <div className="absolute right-0 mt-2 w-80 max-h-80 overflow-y-auto rounded-2xl bg-[#13222a] border border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.75)] p-2 z-50 space-y-1">
              {MILESTONES.map((m, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => {
                      setActiveIdx(idx);
                      setOpen(false);
                    }}
                    className={`w-full text-left rounded-xl p-2.5 transition flex items-start justify-between gap-2 ${
                      selected
                        ? "bg-white/15 text-white"
                        : "hover:bg-white/10 text-slate-200"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold">
                        <span className="text-[10px] uppercase tracking-wider text-emerald-300">
                          {m.step}
                        </span>
                        <span>· {m.title}</span>
                      </div>
                      <p className="text-[11px] leading-snug text-slate-300/85">
                        {m.detail}
                      </p>
                    </div>
                    <div className="flex flex-col items-end flex-shrink-0 gap-1">
                      <span className="font-mono text-[11px] font-semibold text-emerald-300">
                        {(m.auc * 100).toFixed(1)}%
                      </span>
                      {selected && <Check className="w-3.5 h-3.5 text-emerald-300" />}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 7 Vertical Pill Bars */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 items-end h-44 pt-2">
        {MILESTONES.map((m, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={m.label}
              type="button"
              onClick={() => {
                setActiveIdx(idx);
                setOpen(true);
              }}
              className="flex flex-col items-center h-full justify-end gap-1.5 min-w-0 group focus:outline-none"
            >
              <div className="relative w-full h-36 rounded-full bg-white/[0.06] overflow-hidden flex items-end p-0.5 transition group-hover:bg-white/[0.1]">
                <div
                  style={{ height: `${m.pct}%` }}
                  className={`w-full rounded-full transition-all duration-300 flex items-start justify-center pt-2 ${
                    isSelected
                      ? "bg-gradient-to-b from-slate-100 to-slate-300/75 text-slate-950 font-bold shadow"
                      : "bg-white/20 text-slate-200 font-medium group-hover:bg-white/30"
                  }`}
                >
                  <span className="text-[9px] sm:text-[10px] tracking-tight tabular-nums">
                    {(m.auc * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
              <span
                className={`text-[9px] sm:text-[11px] truncate max-w-full flex items-center justify-center gap-0.5 transition ${
                  isSelected ? "text-white font-semibold" : "text-slate-300"
                }`}
              >
                <span className="sm:hidden">{m.short}</span><span className="hidden sm:inline">{m.label}</span>
                {isSelected && <ChevronDown className="w-2.5 h-2.5 flex-shrink-0 text-emerald-300" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PortfolioOverviewCard() {
  const radius = 50;
  const circ = 2 * Math.PI * radius;
  const approveLen = circ * 0.764;
  const reviewLen = circ * 0.134;
  const declineLen = circ * 0.102;

  return (
    <div className="glass-card rounded-3xl p-5 flex flex-col justify-between h-full">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
            How Loans Are Decided
          </h3>
          <p className="text-xs text-slate-300/80 mt-0.5">
            Portfolio routing across 100 applications · 79.1% ROC-AUC
          </p>
        </div>
        <span className="glass-pill text-[11px] font-medium text-slate-200 px-3 py-1 rounded-full whitespace-nowrap flex-shrink-0">
          3 Outcomes
        </span>
      </div>

      {/* Segmented Proportional Allocation Bar */}
      <div className="space-y-2">
        <div className="h-3 w-full rounded-full bg-white/[0.06] p-0.5 flex items-center gap-1 overflow-hidden">
          <div style={{ width: "76.4%" }} className="h-full rounded-full bg-emerald-400" />
          <div style={{ width: "13.4%" }} className="h-full rounded-full bg-amber-300" />
          <div style={{ width: "10.2%" }} className="h-full rounded-full bg-rose-400" />
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-400 px-0.5">
          <span>0%</span>
          <span>100% of Scored Applicants</span>
        </div>
      </div>

      {/* Structured Tier Rows with Pill Badges */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-2xl bg-white/[0.05] border border-white/[0.07]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">Instant Approval</p>
              <p className="text-[11px] text-slate-400 truncate">PD &lt; 14.3% cutoff</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <span className="text-sm sm:text-base font-bold text-white tabular-nums">76.4%</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border bg-emerald-400/15 text-emerald-300 border-emerald-400/25">
              Low Risk
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-2xl bg-white/[0.05] border border-white/[0.07]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-300 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">Human Review</p>
              <p className="text-[11px] text-slate-400 truncate">14.3% – 23.8% PD</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <span className="text-sm sm:text-base font-bold text-white tabular-nums">13.4%</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border bg-amber-300/15 text-amber-200 border-amber-300/25">
              Borderline
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-2xl bg-white/[0.05] border border-white/[0.07]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">Auto-Declined</p>
              <p className="text-[11px] text-slate-400 truncate">PD &gt; 23.8% cutoff</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <span className="text-sm sm:text-base font-bold text-white tabular-nums">10.2%</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border bg-rose-400/15 text-rose-300 border-rose-400/25">
              High Risk
            </span>
          </div>
        </div>
      </div>
    </div>
        <span className="glass-pill flex-shrink-0 whitespace-nowrap text-[11px] text-slate-200 px-3 py-1 rounded-full">
          3 Outcomes
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 my-auto">
        <div className="relative w-32 h-32 flex-shrink-0 flex items-center justify-center">
          <svg className="w-32 h-32 -rotate-90" viewBox="0 0 124 124">
            <circle cx="62" cy="62" r={radius} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="13" />
            <circle
              cx="62"
              cy="62"
              r={radius}
              fill="none"
              stroke="#FACC15"
              strokeWidth="13"
              strokeLinecap="round"
              strokeDasharray={`${approveLen * 0.62} ${circ}`}
            />
            <circle
              cx="62"
              cy="62"
              r={radius}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="13"
              strokeLinecap="round"
              strokeDasharray={`${reviewLen * 1.4} ${circ}`}
              strokeDashoffset={-approveLen * 0.65}
            />
            <circle
              cx="62"
              cy="62"
              r={radius}
              fill="none"
              stroke="#34D399"
              strokeWidth="13"
              strokeLinecap="round"
              strokeDasharray={`${declineLen * 1.1} ${circ}`}
              strokeDashoffset={-(approveLen * 0.65 + reviewLen * 1.45)}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-xl font-bold text-white">79.1%</span>
            <span className="text-[11px] text-slate-300">Accuracy</span>
          </div>
        </div>

        <div className="flex-1 space-y-2.5 text-xs">
          <div>
            <div className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-yellow-400" />
              Instant Approval
            </div>
            <div className="flex items-baseline justify-between mt-0.5">
              <span className="text-base font-bold text-white">76.4%</span>
              <span className="text-[11px] text-emerald-300">Low risk</span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              Human Review
            </div>
            <div className="flex items-baseline justify-between mt-0.5">
              <span className="text-base font-bold text-white mr-2">13.4%</span>
              <span className="text-[11px] text-sky-300">Borderline</span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Auto-Declined
            </div>
            <div className="flex items-baseline justify-between mt-0.5">
              <span className="text-base font-bold text-white">10.2%</span>
              <span className="text-[11px] text-rose-300">High risk</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}