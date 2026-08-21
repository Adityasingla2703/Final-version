import React, { useState } from 'react';
import { Target, ChevronDown, ChevronUp, Sparkles, CheckCircle, HelpCircle, ArrowRight } from 'lucide-react';
import JargonBadge from '../common/JargonBadge';
import Badge from '../common/Badge';

export default function ObjectiveCard({ objective, businessType, goal }) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!objective) return null;

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm relative overflow-hidden">
      {/* Top accent gradient */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-sky-500" />

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Recommended Objective
              </span>
              <Badge variant="emerald" size="xs">
                <CheckCircle className="w-3 h-3" />
                <span>{objective.badge || 'Recommended'}</span>
              </Badge>
            </div>
            <h3 className="text-2xl font-black tracking-tight text-slate-900 mt-0.5 flex items-center gap-2">
              <JargonBadge term={objective.name}>
                {objective.name}
              </JargonBadge>
            </h3>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
          title={isExpanded ? "Collapse explanation" : "Expand explanation"}
        >
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Summary */}
      <p className="text-sm text-slate-700 leading-relaxed mb-4 font-normal">
        {objective.summary}
      </p>

      {/* Expandable "Why did AI choose this?" Coach Section */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-slate-200 space-y-3 animate-in fade-in duration-150">
          <div className="p-3.5 rounded-xl bg-indigo-50/80 border border-indigo-200">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 mb-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Why did AI choose this for your business?</span>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed">
              {objective.whyExplanation}
            </p>
          </div>

          {objective.alternateConsidered && (
            <div className="flex items-start gap-2 text-xs text-slate-600 bg-slate-50 rounded-xl p-3 border border-slate-200">
              <span className="text-slate-500 font-semibold shrink-0">Alternative evaluated:</span>
              <span>
                <strong className="text-slate-800">{objective.alternateConsidered}</strong> — {objective.whyNotAlternate}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
