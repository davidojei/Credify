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
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
              How Loans Are Decided
            </h3>
            <p className="text-xs text-slate-300/80 mt-0.5">
              Where every 100 applications go
            </p>
          </div>
          <span className="glass-pill text-[11px] font-medium text-slate-200 px-3 py-1 rounded-full whitespace-nowrap flex-shrink-0">
            3 Outcomes
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Segmented Donut Ring */}
          <div className="relative w-36 h-36 flex-shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="rgba(255,255,255,0.10)"
                strokeWidth="12"
              />
              {/* Instant Approval (76.4%) */}
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="#FACC15"
                strokeWidth="12"
                strokeDasharray="220 289"
                strokeDashoffset="0"
                strokeLinecap="round"
              />
              {/* Human Review (13.4%) */}
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="12"
                strokeDasharray="38 289"
                strokeDashoffset="-224"
                strokeLinecap="round"
              />
              {/* Auto-Declined (10.2%) */}
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="#34D399"
                strokeWidth="12"
                strokeDasharray="25 289"
                strokeDashoffset="-266"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold text-white tabular-nums">79.1%</span>
              <span className="text-[11px] text-slate-300">Accuracy</span>
            </div>
          </div>

          {/* Clean Outcome Pill Rows */}
          <div className="w-full flex-1 space-y-2.5">
            <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-white/[0.05] border border-white/[0.06]">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-white truncate">
                  Instant Approval
                </span>
              </div>
              <div className="flex items-center gap-2.5 flex-shrink-0">
                <span className="text-sm font-bold text-white tabular-nums">76.4%</span>
                <span className="text-[11px] font-medium text-emerald-300">Low risk</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-white/[0.05] border border-white/[0.06]">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-white truncate">
                  Human Review
                </span>
              </div>
              <div className="flex items-center gap-2.5 flex-shrink-0">
                <span className="text-sm font-bold text-white tabular-nums">13.4%</span>
                <span className="text-[11px] font-medium text-sky-300">Borderline</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-white/[0.05] border border-white/[0.06]">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-white truncate">
                  Auto-Declined
                </span>
              </div>
              <div className="flex items-center gap-2.5 flex-shrink-0">
                <span className="text-sm font-bold text-white tabular-nums">10.2%</span>
                <span className="text-[11px] font-medium text-rose-300">High risk</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}