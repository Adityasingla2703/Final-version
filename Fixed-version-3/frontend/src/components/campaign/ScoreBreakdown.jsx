import React from 'react';
import { Award, CheckCircle, AlertTriangle, Lightbulb, TrendingUp, ShieldAlert, Sparkles } from 'lucide-react';
import ScoreRing from '../common/ScoreRing';
import Badge from '../common/Badge';

export default function ScoreBreakdown({ score }) {
  if (!score) return null;

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-6">
      
      {/* Top Header with ScoreRing */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200">
        <ScoreRing score={score.overall || 91} size={110} strokeWidth={8} label="Campaign Readiness Score" />
        
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex-1">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 mb-1">
            <Award className="w-4 h-4 text-emerald-600" />
            <span>AI Campaign Verdict</span>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed font-normal">
            {score.verdict || "Strong campaign foundation with high conversion potential."}
          </p>
        </div>
      </div>

      {/* Sub-scores Progress Bars */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />
          Component Score Diagnostic
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {score.breakdown?.map((item, idx) => (
            <div key={idx} className="bg-slate-50 rounded-xl p-3 border border-slate-200">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold text-slate-900">{item.name}</span>
                <span className="font-bold text-indigo-700">{item.score}/100</span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden mb-1.5">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    item.score >= 90
                      ? 'bg-gradient-to-r from-indigo-600 to-emerald-600'
                      : 'bg-gradient-to-r from-indigo-600 to-violet-600'
                  }`}
                  style={{ width: `${item.score}%` }}
                />
              </div>

              <p className="text-[10px] text-slate-500 truncate">
                {item.tip}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2-Column: What can improve? VS Potential Mistakes to Avoid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        
        {/* What Can Improve */}
        <div className="bg-indigo-50/80 rounded-xl p-4 border border-indigo-200 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
            <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>Actionable AI Recommendations</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-800">
            {score.improvements?.map((imp, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 border border-indigo-200">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{imp}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Mistakes to Avoid */}
        <div className="bg-rose-50/80 rounded-xl p-4 border border-rose-200 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-rose-700">
            <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
            <span>Common Beginner Mistakes to Avoid</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-800">
            {score.mistakesToAvoid?.map((mistake, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{mistake}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
