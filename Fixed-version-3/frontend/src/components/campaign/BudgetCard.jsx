import React, { useState } from 'react';
import { IndianRupee, DollarSign, Calendar, Sparkles, ChevronDown, ChevronUp, AlertCircle, TrendingUp, Info } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip as RechartsTooltip } from 'recharts';
import JargonBadge from '../common/JargonBadge';
import Badge from '../common/Badge';

export default function BudgetCard({ budget, currencySymbol = '₹' }) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!budget) return null;

  const allocationChartData = [
    { day: 'Day 1', spend: budget.dailySpend, stage: 'Learning Phase', note: 'Auction calibration' },
    { day: 'Day 2', spend: budget.dailySpend, stage: 'Learning Phase', note: 'Initial signal discovery' },
    { day: 'Day 3', spend: budget.dailySpend, stage: 'Creative Split', note: 'Testing Reel vs Photo' },
    { day: 'Day 4', spend: budget.dailySpend, stage: 'Creative Split', note: 'Optimizing clicks' },
    { day: 'Day 5', spend: budget.dailySpend, stage: 'Creative Split', note: 'Identifying winning hook' },
    { day: 'Day 6', spend: budget.dailySpend, stage: 'Scaling Winner', note: 'Funnel consolidation' },
    { day: 'Day 7', spend: budget.dailySpend, stage: 'Scaling Winner', note: 'Baseline cost stabilization' }
  ];

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm relative overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Budget & Schedule
              </span>
              <Badge variant="emerald" size="xs">
                7-Day Test Strategy
              </Badge>
            </div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900 mt-0.5">
              {currencySymbol}{budget.dailySpend?.toLocaleString()}/day
              <span className="text-xs font-normal text-slate-500 ml-2">
                (~{currencySymbol}{budget.monthlySpend?.toLocaleString()}/month)
              </span>
            </h3>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
        >
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* 3 Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
          <span className="text-[11px] text-slate-500 block font-medium">Daily Spend</span>
          <span className="text-lg font-bold text-emerald-700 mt-0.5 block">
            {currencySymbol}{budget.dailySpend?.toLocaleString()}
          </span>
          <span className="text-[10px] text-slate-500">Fixed daily auction cap</span>
        </div>

        <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
          <span className="text-[11px] text-slate-500 block font-medium">7-Day Test Total</span>
          <span className="text-lg font-bold text-slate-900 mt-0.5 block">
            {currencySymbol}{(budget.dailySpend * 7)?.toLocaleString()}
          </span>
          <span className="text-[10px] text-indigo-600 font-medium">Initial calibration cost</span>
        </div>

        <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
          <span className="text-[11px] text-slate-500 block font-medium">Monthly Horizon</span>
          <span className="text-lg font-bold text-slate-900 mt-0.5 block">
            {currencySymbol}{budget.monthlySpend?.toLocaleString()}
          </span>
          <span className="text-[10px] text-slate-500">Projected 30-day run</span>
        </div>
      </div>

      {/* Illustrative Projections Box */}
      {budget.illustrativeProjections && (
        <div className="bg-emerald-50/40 rounded-xl p-4 border border-emerald-200 mb-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-emerald-800 flex items-center gap-1.5">
              <span>📊</span>
              <span>Estimated Daily Performance Benchmarks</span>
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold border border-emerald-200">
              AI Projection
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            <div className="p-2 rounded-lg bg-white border border-slate-200">
              <span className="text-[10px] text-slate-500 block font-medium">Impressions</span>
              <span className="text-xs font-bold text-slate-900">{budget.illustrativeProjections.estimatedImpressions}</span>
            </div>
            <div className="p-2 rounded-lg bg-white border border-slate-200">
              <span className="text-[10px] text-slate-500 block font-medium">Link Clicks</span>
              <span className="text-xs font-bold text-slate-900">{budget.illustrativeProjections.estimatedClicks}</span>
            </div>
            <div className="p-2 rounded-lg bg-white border border-slate-200">
              <span className="text-[10px] text-slate-500 block font-medium">Est. Results</span>
              <span className="text-xs font-bold text-emerald-700">{budget.illustrativeProjections.estimatedLeads}</span>
            </div>
            <div className="p-2 rounded-lg bg-white border border-slate-200">
              <span className="text-[10px] text-slate-500 block font-medium">
                <JargonBadge term="cpc">Est. Cost/Result</JargonBadge>
              </span>
              <span className="text-xs font-bold text-slate-900">{budget.illustrativeProjections.estimatedCPL}</span>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="flex items-start gap-1.5 text-[10px] text-slate-600 pt-1">
            <Info className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
            <span>{budget.illustrativeProjections.disclaimer || "Illustrative AI projection — not a guarantee. Actual results depend on creative quality and market demand."}</span>
          </div>
        </div>
      )}

      {/* Expandable Schedule & Why */}
      {isExpanded && (
        <div className="pt-4 border-t border-slate-200 space-y-4 animate-in fade-in duration-150">
          
          {/* 7-Day Roadmap Timeline */}
          <div>
            <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5 mb-2.5">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              7-Day Smart Learning Phase Roadmap
            </span>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
              {budget.allocation?.map((phase, idx) => (
                <div key={idx} className="bg-slate-50 rounded-xl p-3 border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold text-emerald-700 mb-1">
                      <span>{phase.name}</span>
                      <span className="text-slate-900">{currencySymbol}{phase.amount}</span>
                    </div>
                    <p className="font-semibold text-slate-900 mb-0.5">{phase.focus}</p>
                    <p className="text-[11px] text-slate-500">{phase.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Coach Explanation */}
          <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 mb-1">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Why this budget recommendation?</span>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed">
              {budget.whyExplanation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
