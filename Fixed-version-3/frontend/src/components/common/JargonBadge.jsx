import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTermTooltip } from '../../data/glossaryData';
import { HelpCircle, Sparkles } from 'lucide-react';

export default function JargonBadge({ term, children, customExplanation, customTitle }) {
  const { beginnerMode } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const termData = getTermTooltip(term);
  const displayText = children || term;

  if (!beginnerMode && !customExplanation) {
    return <span>{displayText}</span>;
  }

  const title = customTitle || termData?.name || term;
  const explanation = customExplanation || termData?.plainExplanation || termData?.definition || "Marketing term explained in Beginner Mode.";
  const example = termData?.example;
  const whyItMatters = termData?.whyItMatters;

  return (
    <span className="relative inline-block group">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        className="inline-flex items-center gap-1 border-b-2 border-dotted border-indigo-400 text-slate-900 hover:text-indigo-600 hover:border-indigo-600 font-medium transition-colors cursor-help px-0.5 rounded"
      >
        <span>{displayText}</span>
        <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-0.5 font-semibold">
          <Sparkles className="w-2.5 h-2.5" />
          <span>Explain</span>
        </span>
      </button>

      {isOpen && (
        <div 
          className="absolute z-50 bottom-full left-0 mb-2 w-72 sm:w-80 p-3.5 bg-white border border-slate-200 rounded-xl shadow-xl text-left text-xs pointer-events-none sm:pointer-events-auto transition-all animate-in fade-in zoom-in-95 duration-150 text-slate-900"
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
            <div className="font-bold text-indigo-700 flex items-center gap-1.5 text-sm">
              <span>💡</span>
              <span>{title}</span>
            </div>
            <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold border border-indigo-100">
              Beginner Guide
            </span>
          </div>

          <p className="text-slate-700 leading-relaxed mb-2 font-normal">
            {explanation}
          </p>

          {example && (
            <div className="bg-slate-50 rounded-lg p-2 border border-slate-200 mb-2 text-slate-700">
              <span className="text-amber-700 font-bold">Example: </span>
              <span>{example}</span>
            </div>
          )}

          {whyItMatters && (
            <div className="text-[11px] text-slate-500 flex items-start gap-1">
              <span className="text-emerald-700 font-bold shrink-0">Why it matters:</span>
              <span>{whyItMatters}</span>
            </div>
          )}

          <div className="absolute w-3 h-3 bg-white border-slate-200 rotate-45 -bottom-1.5 left-6 border-b border-r" />
        </div>
      )}
    </span>
  );
}
