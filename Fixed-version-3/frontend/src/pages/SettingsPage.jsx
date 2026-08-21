import React, { useState } from 'react';
import { Settings, Sparkles, DollarSign, MapPin, Globe, RotateCcw, Download, ShieldCheck, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

export default function SettingsPage() {
  const { settings, updateSettings, beginnerMode, toggleBeginnerMode, resetAllData, campaigns, showToast } = useApp();

  const [currency, setCurrency] = useState(settings?.currency || 'INR');
  const [currencySymbol, setCurrencySymbol] = useState(settings?.currencySymbol || '₹');
  const [defaultLocation, setDefaultLocation] = useState(settings?.defaultLocation || 'India');

  const currencies = [
    { code: 'INR', symbol: '₹', name: 'Indian Rupee (INR ₹)' },
    { code: 'USD', symbol: '$', name: 'US Dollar (USD $)' },
    { code: 'EUR', symbol: '€', name: 'Euro (EUR €)' },
    { code: 'GBP', symbol: '£', name: 'British Pound (GBP £)' },
    { code: 'AED', symbol: 'AED', name: 'UAE Dirham (AED)' }
  ];

  const handleSavePreferences = (e) => {
    e.preventDefault();
    updateSettings({
      currency,
      currencySymbol,
      defaultLocation
    });
  };

  const handleExportAll = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(campaigns, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `adpilot-all-campaigns-backup.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('All campaigns exported successfully!', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16 animate-in fade-in duration-200">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
          <Settings className="w-7 h-7 text-indigo-600" />
          <span>Settings & Preferences</span>
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Configure your default currency, Beginner Mode features, and campaign storage.
        </p>
      </div>

      {/* Main Settings Form */}
      <form onSubmit={handleSavePreferences} className="space-y-6">
        
        {/* Beginner Mode Section */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-900">Beginner Mode (Education Layer)</h3>
              </div>
              <p className="text-xs text-slate-500 max-w-lg leading-relaxed">
                When enabled, AdPilot AI highlights marketing abbreviations (CTR, CPC, CPM, Lookalikes) with instant plain-English explanations.
              </p>
            </div>

            <button
              type="button"
              onClick={toggleBeginnerMode}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                beginnerMode
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200 shadow-sm'
                  : 'bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              {beginnerMode ? 'ENABLED (ON)' : 'DISABLED (OFF)'}
            </button>
          </div>
        </div>

        {/* Business Preferences */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Globe className="w-4 h-4 text-indigo-600" />
            <span>Regional & Currency Preferences</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                Default Currency
              </label>
              <select
                value={currency}
                onChange={(e) => {
                  const selected = currencies.find(c => c.code === e.target.value);
                  setCurrency(selected.code);
                  setCurrencySymbol(selected.symbol);
                }}
                className="w-full bg-white text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
              >
                {currencies.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                Default Location / Country
              </label>
              <input
                type="text"
                value={defaultLocation}
                onChange={(e) => setDefaultLocation(e.target.value)}
                placeholder="e.g. India"
                className="w-full bg-white text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
              />
            </div>
          </div>

          <div className="pt-2">
            <Button type="submit" variant="gradient" size="sm" icon={Check}>
              Save Preferences
            </Button>
          </div>
        </div>

        {/* Data & Reset Actions */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-indigo-600" />
            <span>Data Management & Backup</span>
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            All campaign plans are safely stored in your browser's local storage. You can export a JSON backup or reset to default demo campaigns anytime.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleExportAll}
              icon={Download}
            >
              Export All Campaigns (.json)
            </Button>

            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                if (window.confirm('Reset all campaigns to default demo data (Mani Fitness, Urban Bites, StyleHub)?')) {
                  resetAllData();
                }
              }}
              icon={RotateCcw}
            >
              Reset to Demo Data
            </Button>
          </div>
        </div>

        {/* About Box */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-2">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>AdPilot AI — Hackathon Prototype Version 1.0</span>
          </div>
          <p className="leading-relaxed">
            AdPilot AI helps small business owners who don't understand Meta Ads navigate marketing with an AI Coach. Structure and service layers are modularly ready to connect with a Gemini/OpenAI backend.
          </p>
        </div>

      </form>
    </div>
  );
}
