import React, { useState } from 'react';
import { Users, MapPin, Sparkles, ChevronDown, ChevronUp, Tag, BarChart3 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, Cell } from 'recharts';
import JargonBadge from '../common/JargonBadge';
import Badge from '../common/Badge';

export default function AudienceCard({ audience }) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!audience) return null;

  const chartData = audience.ageBreakdown || [
    { group: '18-24', percentage: 38, count: '190k' },
    { group: '25-34', percentage: 46, count: '240k' },
    { group: '35-44', percentage: 16, count: '90k' }
  ];

  const barColors = ['#3b82f6', '#4f46e5', '#8b5cf6'];

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm relative overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Target Audience
              </span>
              <Badge variant="purple" size="xs">
                {audience.strategy || 'Local + Interests'}
              </Badge>
            </div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900 mt-0.5">
              {audience.title || 'Recommended Audience'}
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

      {/* Grid of Key Attributes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
          <span className="text-[11px] text-slate-500 block font-medium">Location</span>
          <span className="text-sm font-bold text-slate-900 flex items-center gap-1 mt-0.5 truncate">
            <MapPin className="w-3.5 h-3.5 text-purple-600 shrink-0" />
            <span className="truncate">{audience.location}</span>
          </span>
        </div>

        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
          <span className="text-[11px] text-slate-500 block font-medium">Age Range</span>
          <span className="text-sm font-bold text-slate-900 mt-0.5 block">
            {audience.ageRange}
          </span>
        </div>

        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
          <span className="text-[11px] text-slate-500 block font-medium">Gender</span>
          <span className="text-sm font-bold text-slate-900 mt-0.5 block">
            {audience.gender || 'All'}
          </span>
        </div>

        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
          <span className="text-[11px] text-slate-500 block font-medium">Est. Market Size</span>
          <span className="text-sm font-bold text-purple-700 mt-0.5 block truncate">
            {audience.estimatedSize || '350k – 600k'}
          </span>
        </div>
      </div>

      {/* Interests Chips */}
      <div className="mb-4">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2 font-medium">
          <Tag className="w-3.5 h-3.5 text-purple-600" />
          <span>Recommended Targeting Interests:</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {audience.interests?.map((interest, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-lg bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold"
            >
              + {interest}
            </span>
          ))}
        </div>
      </div>

      {/* Expandable Chart & "Why this audience?" */}
      {isExpanded && (
        <div className="pt-4 border-t border-slate-200 space-y-4 animate-in fade-in duration-150">
          
          {/* Recharts Demographic Distribution */}
          <div>
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-purple-600" />
                Age Demographic Distribution (% Share)
              </span>
              <span className="text-[11px] text-slate-400">Illustrative AI breakdown</span>
            </div>

            <div className="h-36 w-full bg-slate-50 rounded-xl p-2 border border-slate-200">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 25, left: 15, bottom: 5 }}>
                  <XAxis type="number" domain={[0, 60]} hide />
                  <YAxis type="category" dataKey="group" stroke="#64748b" fontSize={11} tickLine={false} width={45} />
                  <RechartsTooltip
                    cursor={{ fill: 'rgba(0, 0, 0, 0.04)' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-white border border-slate-200 p-2.5 rounded-lg text-xs shadow-xl text-slate-900">
                            <p className="font-bold text-slate-900">Age {data.group}</p>
                            <p className="text-purple-700 font-semibold">{data.percentage}% of audience (~{data.count})</p>
                            {data.intent && <p className="text-slate-500 text-[10px] mt-0.5">{data.intent}</p>}
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="percentage" radius={[0, 6, 6, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Coach Explanation */}
          <div className="p-3.5 rounded-xl bg-purple-50/80 border border-purple-200">
            <div className="flex items-center gap-2 text-xs font-bold text-purple-700 mb-1">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>Why this audience strategy?</span>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed">
              {audience.whyExplanation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
