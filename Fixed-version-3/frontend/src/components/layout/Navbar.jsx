import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Compass, HelpCircle, Layers, ArrowRight, Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../common/Button';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { beginnerMode, toggleBeginnerMode } = useApp();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200 py-3.5 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-sky-500 p-0.5 shadow-sm transition-all">
            <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
              <Compass className="w-5 h-5 text-indigo-600 group-hover:rotate-45 transition-transform duration-300" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-slate-900">AdPilot</span>
              <span className="text-xs font-bold px-1.5 py-0.2 rounded bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm">AI</span>
            </div>
            <span className="text-[10px] text-slate-500 hidden sm:block font-medium tracking-wide">Meta Ads Coach for Beginners</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
            How It Works
          </a>
          <a href="#features" className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
            Features
          </a>
          <Link to="/glossary" className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-sky-600" />
            <span>Glossary</span>
          </Link>
          <Link to="/history" className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-indigo-600" />
            <span>Demo Campaigns</span>
          </Link>
        </nav>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          
          {/* Beginner Mode Toggle Button */}
          <button
            onClick={toggleBeginnerMode}
            title="Toggle Beginner Mode: shows simple explanations for marketing terms"
            className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              beginnerMode
                ? 'bg-indigo-50 text-indigo-700 border-indigo-200 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Sparkles className={`w-3.5 h-3.5 ${beginnerMode ? 'text-indigo-600' : 'text-slate-400'}`} />
            <span>Beginner Mode:</span>
            <span className={`font-bold ${beginnerMode ? 'text-indigo-700' : 'text-slate-500'}`}>
              {beginnerMode ? 'ON' : 'OFF'}
            </span>
          </button>

          {/* Create Campaign CTA */}
          <Link to="/create">
            <Button variant="gradient" size="sm" className="hidden sm:inline-flex shadow-sm">
              <span>Create My Campaign</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>

          {/* Quick Dashboard Link for Demo */}
          <Link to="/dashboard" className="hidden lg:inline-flex">
            <Button variant="secondary" size="sm">
              Demo Dashboard
            </Button>
          </Link>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-700 hover:text-slate-900 p-2 rounded-xl bg-white border border-slate-200 shadow-sm"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-3 pb-6 bg-white/98 backdrop-blur-2xl border-b border-slate-200 mt-2 space-y-3 animate-in slide-in-from-top-4 duration-200 shadow-lg">
          <div className="flex flex-col space-y-1">
            <a 
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-700 hover:text-slate-900 px-3 py-2.5 rounded-lg hover:bg-slate-100"
            >
              How It Works
            </a>
            <a 
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-700 hover:text-slate-900 px-3 py-2.5 rounded-lg hover:bg-slate-100"
            >
              Features
            </a>
            <Link 
              to="/glossary"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-700 hover:text-slate-900 px-3 py-2.5 rounded-lg hover:bg-slate-100 flex items-center gap-2"
            >
              <HelpCircle className="w-4 h-4 text-sky-600" />
              <span>Glossary (Simple Definitions)</span>
            </Link>
            <Link 
              to="/history"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-700 hover:text-slate-900 px-3 py-2.5 rounded-lg hover:bg-slate-100 flex items-center gap-2"
            >
              <Layers className="w-4 h-4 text-indigo-600" />
              <span>Campaign History</span>
            </Link>
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2.5">
            <button
              onClick={toggleBeginnerMode}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium border ${
                beginnerMode
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>Beginner Mode (Jargon Tooltips)</span>
              </span>
              <span className="font-bold">{beginnerMode ? 'ENABLED' : 'DISABLED'}</span>
            </button>

            <Link to="/create" onClick={() => setMobileMenuOpen(false)} className="w-full">
              <Button variant="gradient" size="md" className="w-full">
                Create My Campaign
              </Button>
            </Link>
            <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="w-full">
              <Button variant="secondary" size="md" className="w-full">
                Open Demo Dashboard
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
