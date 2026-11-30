"use client";

import React from "react";
import { SlidersHorizontal, RotateCcw } from "lucide-react";
import type { ApplicantInput } from "./api/score/route";

interface Props {
  value: ApplicantInput;
  onChange: (next: ApplicantInput) => void;
  onReset: () => void;
}

export default function ApplicantForm({ value, onChange, onReset }: Props) {
  const update = (key: keyof ApplicantInput, num: number) => {
    onChange({ ...value, label: "Custom What-If", [key]: num });
  };

  return (
    <div className="glass-card rounded-2xl p-4 mt-3 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
          <SlidersHorizontal className="w-3.5 h-3.5 text-sky-400" />
          What-If Underwriting Controls
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-[11px] text-slate-300 hover:text-white glass-pill px-2.5 py-1 rounded-full transition"
        >
          <RotateCcw className="w-3 h-3" /> Reset Preset
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Bureau Score Mean (EXT_1..3)</span>
            <span className="font-semibold text-white">
              {((value.ext_source_1 + value.ext_source_2 + value.ext_source_3) / 3).toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min={0.05}
            max={0.92}
            step={0.01}
            value={(value.ext_source_1 + value.ext_source_2 + value.ext_source_3) / 3}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              onChange({
                ...value,
                label: "Custom What-If",
                ext_source_1: v,
                ext_source_2: v,
                ext_source_3: v,
              });
            }}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </label>

        <label className="space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>12M Late Installment Ratio</span>
            <span className="font-semibold text-white">
              {Math.round(value.inst_12m_late_ratio * 100)}%
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={0.8}
            step={0.02}
            value={value.inst_12m_late_ratio}
            onChange={(e) => update("inst_12m_late_ratio", parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </label>

        <label className="space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Requested Loan (AMT_CREDIT)</span>
            <span className="font-semibold text-white">
              ${(value.amt_credit / 1000).toFixed(0)}k
            </span>
          </div>
          <input
            type="range"
            min={100000}
            max={1800000}
            step={25000}
            value={value.amt_credit}
            onChange={(e) => update("amt_credit", parseFloat(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
        </label>

        <label className="space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Active Bureau Utilization</span>
            <span className="font-semibold text-white">
              {Math.round(value.bureau_active_util * 100)}%
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={1.2}
            step={0.05}
            value={value.bureau_active_util}
            onChange={(e) => update("bureau_active_util", parseFloat(e.target.value))}
            className="w-full accent-lime-400 cursor-pointer"
          />
        </label>
      </div>
    </div>
  );
}
