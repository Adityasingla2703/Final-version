import React, { useState } from 'react';
import { Bot, Sparkles, HelpCircle, MessageSquare, BookOpen, Lightbulb, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ChatPanel from '../components/coach/ChatPanel';
import Badge from '../components/common/Badge';

export default function AICoachPage() {
  const { activeCampaign, campaigns, selectActiveCampaign } = useApp();

  const coachPrinciples = [
    {
      title: "Always Test for 7 Days",
      desc: "Meta Ads requires 48-72 hours in the learning phase to find the cheapest converters."
    },
    {
      title: "Keep Targeting Local",
      desc: "For brick-and-mortar businesses, 80% of leads come from within a 7-10km radius."
    },
    {
      title: "Hook in 3 Seconds",
      desc: "Put your core offer or compelling question in the very first 3 seconds of your video or top of your image."
    }
  ];

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
              <Bot className="w-7 h-7 text-indigo-600" />
              <span>Ask AdPilot AI Coach</span>
            </h1>
            <Badge variant="cyan" size="xs">
              Conversational Engine
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Your personal digital marketing coach. Ask questions about your strategy, budgeting, or Meta terminology in plain English.
          </p>
        </div>

        {/* Campaign Switcher Pill */}
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 text-xs shadow-sm">
          <span className="text-slate-500 px-1 font-medium">Context:</span>
          <select
            value={activeCampaign?.id}
            onChange={(e) => selectActiveCampaign(e.target.value)}
            className="bg-slate-50 text-slate-900 font-bold px-2.5 py-1 rounded-lg border border-slate-200 focus:outline-none focus:border-indigo-500"
          >
            {campaigns.map((c) => (
              <option key={c.id} value={c.id}>
                {c.businessName} ({c.objective?.name || 'LEADS'})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Left Chat Panel (8 cols) + Right Principles Sidebar (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Chat Interface */}
        <div className="lg:col-span-8 h-[650px]">
          <ChatPanel />
        </div>

        {/* Right Info Column */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Active Campaign Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Active Context
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                Score {activeCampaign?.score?.overall || 91}/100
              </span>
            </div>

            <h3 className="text-base font-bold text-slate-900">
              {activeCampaign?.businessName}
            </h3>
            <div className="text-xs text-slate-700 space-y-1.5 pt-1 border-t border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-500">Objective:</span>
                <strong className="text-slate-900">{activeCampaign?.objective?.name || 'LEADS'}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Budget:</span>
                <strong className="text-emerald-700">{activeCampaign?.currencySymbol || '₹'}{activeCampaign?.dailyBudget}/day</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Location:</span>
                <strong className="text-slate-900 truncate max-w-[140px]">{activeCampaign?.location}</strong>
              </div>
            </div>
          </div>

          {/* Core Coaching Rules */}
          <div className="bg-indigo-50/80 border border-indigo-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
              <Lightbulb className="w-4 h-4 text-indigo-600" />
              <span>Core Rules for Beginners</span>
            </div>

            <div className="space-y-2.5">
              {coachPrinciples.map((rule, idx) => (
                <div key={idx} className="text-xs space-y-0.5">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{rule.title}</span>
                  </span>
                  <p className="text-slate-600 text-[11px] pl-5 leading-relaxed">
                    {rule.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
