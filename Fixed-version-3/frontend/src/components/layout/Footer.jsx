import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Sparkles, Heart, Shield, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Col */}
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 via-violet-600 to-sky-500 p-0.5 shadow-sm">
              <div className="w-full h-full bg-white rounded-[6px] flex items-center justify-center">
                <Compass className="w-4 h-4 text-indigo-600" />
              </div>
            </div>
            <span className="font-bold text-lg text-slate-900">AdPilot AI</span>
          </div>
          <p className="text-xs text-slate-600 max-w-sm leading-relaxed">
            Your AI Marketing Coach for Meta Ads. Helping small business owners plan, understand, and launch high-performing campaigns without marketing jargon.
          </p>
          <div className="pt-2 flex items-center gap-2 text-xs text-indigo-600 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Built for Small Businesses & Non-Marketers</span>
          </div>
        </div>

        {/* Navigation Col */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Product & Tools</h4>
          <ul className="space-y-2 text-xs text-slate-600">
            <li>
              <Link to="/create" className="hover:text-indigo-600 transition-colors">Campaign Wizard</Link>
            </li>
            <li>
              <Link to="/dashboard" className="hover:text-indigo-600 transition-colors">Strategy Dashboard</Link>
            </li>
            <li>
              <Link to="/coach" className="hover:text-indigo-600 transition-colors">AI Coach Chat</Link>
            </li>
            <li>
              <Link to="/glossary" className="hover:text-indigo-600 transition-colors">Meta Ads Glossary</Link>
            </li>
          </ul>
        </div>

        {/* Legal & Hackathon Col */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Hackathon Notice</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            AdPilot AI provides AI-assisted campaign blueprints. Projections are illustrative simulations and do not constitute guaranteed Meta ad outcomes.
          </p>
          <div className="pt-1 text-[11px] text-slate-400 flex items-center gap-1">
            <span>© 2026 AdPilot AI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
