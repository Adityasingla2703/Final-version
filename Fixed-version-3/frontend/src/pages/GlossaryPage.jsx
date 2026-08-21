import React, { useState } from 'react';
import { BookOpen, Search, Sparkles, HelpCircle, CheckCircle, Tag, Lightbulb } from 'lucide-react';
import { glossaryData } from '../data/glossaryData';
import Badge from '../components/common/Badge';

export default function GlossaryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Metrics', 'Objectives', 'Targeting', 'Creatives', 'Structure', 'Tracking', 'Budgeting'];

  const filteredTerms = glossaryData.filter(item => {
    const matchesSearch = 
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.plainExplanation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
              <BookOpen className="w-7 h-7 text-indigo-600" />
              <span>Meta Ads, explained simply.</span>
            </h1>
            <Badge variant="cyan" size="xs">
              Beginner Dictionary
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Every digital marketing acronym translated into human language with real-world examples.
          </p>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-3 justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search term (e.g. CTR, Pixel, Leads)..."
            className="w-full bg-white text-slate-900 text-xs pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Terms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTerms.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between space-y-3 group hover:shadow-md transition-all"
          >
            <div>
              {/* Top Row: Category & Acronym */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xl font-black text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">
                  {item.term}
                </span>
                <Badge variant="cyan" size="xs">
                  {item.category}
                </Badge>
              </div>

              {/* Full Name */}
              <h3 className="text-xs font-bold text-slate-700">
                {item.name}
              </h3>

              {/* Plain English Explanation */}
              <p className="text-xs text-slate-600 mt-2 leading-relaxed font-normal">
                {item.plainExplanation}
              </p>

              {/* Example Box */}
              {item.example && (
                <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <span className="text-[10px] font-bold text-amber-700 block mb-0.5 uppercase tracking-wider">
                    Example:
                  </span>
                  <p className="text-[11px] text-slate-700 leading-relaxed">
                    {item.example}
                  </p>
                </div>
              )}
            </div>

            {/* Why It Matters & Benchmarks */}
            <div className="pt-3 border-t border-slate-200 space-y-1.5 text-[11px]">
              {item.whyItMatters && (
                <div className="text-slate-600">
                  <strong className="text-emerald-700 font-semibold">Why it matters: </strong>
                  <span>{item.whyItMatters}</span>
                </div>
              )}
              {item.goodBenchmark && (
                <div className="text-slate-500 text-[10px]">
                  <strong className="text-indigo-600 font-semibold">Benchmark: </strong>
                  <span>{item.goodBenchmark}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
