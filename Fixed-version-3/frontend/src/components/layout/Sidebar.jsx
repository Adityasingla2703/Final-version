import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  Compass, 
  LayoutDashboard, 
  PlusCircle, 
  History, 
  Bot, 
  BookOpen, 
  Settings, 
  Sparkles, 
  ExternalLink,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Sidebar({ onCloseMobile }) {
  const { activeCampaign, beginnerMode, toggleBeginnerMode } = useApp();

  const navLinks = [
    { to: '/dashboard', label: 'Campaign Dashboard', icon: LayoutDashboard, exact: true },
    { to: '/create', label: 'Create New Campaign', icon: PlusCircle, badge: 'Wizard' },
    { to: '/history', label: 'Campaign History', icon: History },
    { to: '/coach', label: 'AI Marketing Coach', icon: Bot, highlight: true }
  ];

  const resourceLinks = [
    { to: '/glossary', label: 'Meta Ads Glossary', icon: BookOpen, badge: 'Beginner' },
    { to: '/settings', label: 'Settings & Preferences', icon: Settings }
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-full flex flex-col justify-between select-none">
      
      {/* Top Header */}
      <div>
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <Link to="/" onClick={onCloseMobile} className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-sky-500 p-0.5 shadow-sm">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <Compass className="w-4 h-4 text-indigo-600" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight text-slate-900">AdPilot</span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-indigo-600 text-white">AI</span>
              </div>
              <span className="text-[10px] text-slate-500 font-medium">Meta Ads Coach</span>
            </div>
          </Link>
        </div>

        {/* Current Active Campaign Mini Card */}
        <div className="p-3 mx-3 my-3 bg-slate-50 border border-slate-200 rounded-xl">
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
            <span className="uppercase tracking-wider font-semibold">Active Campaign</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="font-bold text-xs text-slate-900 truncate">
            {activeCampaign?.businessName || "Mani Fitness"}
          </div>
          <div className="flex items-center gap-2 mt-1 text-[10px] text-indigo-600 font-semibold">
            <span>Score: {activeCampaign?.score?.overall || 91}/100</span>
            <span>•</span>
            <span className="truncate">{activeCampaign?.objective?.name || "LEADS"}</span>
          </div>
        </div>

        {/* Primary Navigation */}
        <nav className="px-3 space-y-1">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Main Menu
          </div>
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-50/90 text-indigo-700 border border-indigo-200/80 shadow-sm font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
                  }`
                }
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-slate-600" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-100 border border-slate-200 text-slate-600 font-semibold">
                    {item.badge}
                  </span>
                )}
                {item.highlight && (
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-indigo-100 text-indigo-700 border border-indigo-200 animate-pulse font-semibold">
                    AI Chat
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Resources Divider */}
        <div className="px-3 pt-4 space-y-1">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Knowledge & Learning
          </div>
          {resourceLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-50/90 text-indigo-700 border border-indigo-200/80 font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
                  }`
                }
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0 text-slate-400" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="p-3 border-t border-slate-200 space-y-2.5">
        {/* Beginner Mode Toggle */}
        <button
          onClick={toggleBeginnerMode}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium border transition-all ${
            beginnerMode
              ? 'bg-indigo-50 text-indigo-700 border-indigo-200 shadow-sm'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <div className="flex items-center gap-2">
            <Sparkles className={`w-3.5 h-3.5 ${beginnerMode ? 'text-indigo-600' : 'text-slate-400'}`} />
            <span>Beginner Mode</span>
          </div>
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${beginnerMode ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
            {beginnerMode ? 'ON' : 'OFF'}
          </span>
        </button>

        {/* MVP Notice */}
        <div className="px-2 py-1.5 bg-slate-50 rounded-lg border border-slate-200 text-[10px] text-slate-500 flex items-start gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
          <span>Hackathon Edition: Recommendations are AI-generated for testing.</span>
        </div>
      </div>
    </aside>
  );
}
