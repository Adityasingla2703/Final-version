import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Toast from '../common/Toast';
import { useApp } from '../../context/AppContext';
import { 
  Menu, 
  X, 
  Sparkles, 
  Plus, 
  Bot, 
  ChevronDown, 
  Home, 
  BookOpen, 
  Info,
  CheckCircle
} from 'lucide-react';
import Button from '../common/Button';

export default function AppLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [campaignDropdownOpen, setCampaignDropdownOpen] = useState(false);
  const { campaigns, activeCampaign, selectActiveCampaign, beginnerMode, toggleBeginnerMode } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
      {/* Toast Notification Container */}
      <Toast />

      {/* Desktop Fixed Sidebar */}
      <div className="hidden md:flex md:shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Drawer Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div 
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white z-10 animate-in slide-in-from-left duration-200">
            <div className="absolute top-3 right-3">
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <Sidebar onCloseMobile={() => setMobileSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Navbar for App Shell */}
        <header className="h-16 bg-white/90 backdrop-blur-xl border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between z-30">
          
          {/* Left: Mobile Toggle & Campaign Switcher */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Campaign Quick Switcher */}
            <div className="relative">
              <button
                onClick={() => setCampaignDropdownOpen(!campaignDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 transition-all shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="max-w-[140px] sm:max-w-[200px] truncate">
                  {activeCampaign?.businessName || "Mani Fitness"}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {campaignDropdownOpen && (
                <div 
                  className="absolute left-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                  onMouseLeave={() => setCampaignDropdownOpen(false)}
                >
                  <div className="px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Switch Campaign ({campaigns.length})
                  </div>
                  <div className="space-y-1 max-h-56 overflow-y-auto">
                    {campaigns.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => {
                          selectActiveCampaign(c.id);
                          setCampaignDropdownOpen(false);
                          navigate('/dashboard');
                        }}
                        className={`w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                          c.id === activeCampaign?.id
                            ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <div className="truncate">
                          <div>{c.businessName}</div>
                          <div className="text-[10px] text-slate-500">{c.objective?.name || 'LEADS'} • {c.location}</div>
                        </div>
                        {c.id === activeCampaign?.id && (
                          <CheckCircle className="w-3.5 h-3.5 text-indigo-600 shrink-0 ml-1.5" />
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-200">
                    <Link
                      to="/create"
                      onClick={() => setCampaignDropdownOpen(false)}
                      className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>New Campaign Wizard</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            
            {/* Beginner Mode Toggle */}
            <button
              onClick={toggleBeginnerMode}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                beginnerMode
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${beginnerMode ? 'text-indigo-600' : 'text-slate-400'}`} />
              <span className="hidden sm:inline">Beginner Mode:</span>
              <span className={`font-bold ${beginnerMode ? 'text-indigo-700' : 'text-slate-500'}`}>
                {beginnerMode ? 'ON' : 'OFF'}
              </span>
            </button>

            {/* AI Coach Quick Link */}
            <Link to="/coach">
              <Button variant="outline" size="sm" icon={Bot} className="hidden sm:inline-flex">
                Ask Coach
              </Button>
            </Link>

            {/* New Campaign Button */}
            <Link to="/create">
              <Button variant="gradient" size="sm" icon={Plus}>
                <span className="hidden sm:inline">New Campaign</span>
                <span className="sm:hidden">Create</span>
              </Button>
            </Link>

            {/* Return to Home */}
            <Link 
              to="/"
              title="Return to Home Landing Page"
              className="p-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors shadow-sm"
            >
              <Home className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* Dynamic Page Outlet with Scroll */}
        <main className="flex-1 overflow-y-auto bg-slate-50 bg-mesh p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
