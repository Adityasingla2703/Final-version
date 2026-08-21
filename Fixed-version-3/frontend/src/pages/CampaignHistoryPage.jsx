import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  History, 
  Search, 
  Filter, 
  Plus, 
  ExternalLink, 
  Copy, 
  Trash2, 
  Eye, 
  Sparkles, 
  Calendar, 
  Target, 
  MapPin, 
  DollarSign,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

export default function CampaignHistoryPage() {
  const navigate = useNavigate();
  const { campaigns, selectActiveCampaign, duplicateCampaign, deleteCampaign, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const filteredCampaigns = campaigns.filter(c => {
    const matchesSearch = 
      c.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.businessType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = 
      filterCategory === 'All' || 
      c.objective?.name?.toLowerCase() === filterCategory.toLowerCase() ||
      c.businessType.toLowerCase() === filterCategory.toLowerCase();

    return matchesSearch && matchesFilter;
  });

  const handleView = (id) => {
    selectActiveCampaign(id);
    navigate(`/campaign/${id}`);
  };

  const handleDuplicate = (id) => {
    const dup = duplicateCampaign(id);
    navigate(`/campaign/${dup.id}`);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteCampaign(id);
    }
  };

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Campaign History
            </h1>
            <Badge variant="cyan" size="xs">
              {campaigns.length} Saved
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage, duplicate, and review your previous AI-generated Meta Ads campaign blueprints.
          </p>
        </div>

        <Link to="/create">
          <Button variant="gradient" size="sm" icon={Plus}>
            Create New Campaign
          </Button>
        </Link>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-3 justify-between">
        
        {/* Search input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by business, type, or city..."
            className="w-full bg-white text-slate-900 text-xs pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none">
          {['All', 'Leads', 'Sales', 'Messages', 'Gym', 'Restaurant', 'Clothing'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                filterCategory === cat
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Campaigns Grid */}
      {filteredCampaigns.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCampaigns.map((camp) => (
            <div
              key={camp.id}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 group relative hover:shadow-md transition-all"
            >
              <div>
                {/* Top Row: Business Type + Score Badge */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <Badge variant="cyan" size="xs">
                    {camp.businessType}
                  </Badge>
                  
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center gap-1">
                    <span>Score:</span>
                    <span>{camp.score?.overall || 90}/100</span>
                  </span>
                </div>

                {/* Business Name */}
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {camp.businessName}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                  {camp.businessDescription || "AI-crafted Meta campaign strategy."}
                </p>

                {/* Quick Details Chips */}
                <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-200 text-xs text-slate-700">
                  <div className="flex items-center gap-1.5 truncate">
                    <Target className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span className="truncate">{camp.objective?.name || 'LEADS'}</span>
                  </div>

                  <div className="flex items-center gap-1.5 truncate">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-semibold text-emerald-700">{camp.currencySymbol || '₹'}{camp.dailyBudget}/day</span>
                  </div>

                  <div className="flex items-center gap-1.5 truncate col-span-2 text-[11px] text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                    <span className="truncate">{camp.location}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                <Button
                  variant="gradient"
                  size="sm"
                  onClick={() => handleView(camp.id)}
                  icon={Eye}
                  className="flex-1"
                >
                  View Strategy
                </Button>

                <button
                  onClick={() => handleDuplicate(camp.id)}
                  title="Duplicate Campaign"
                  className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 transition-colors shadow-sm"
                >
                  <Copy className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleDelete(camp.id, camp.businessName)}
                  title="Delete Campaign"
                  className="p-2 rounded-xl bg-slate-50 hover:bg-rose-50 border border-slate-200 text-slate-500 hover:text-rose-600 transition-colors shadow-sm"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-2xl p-12 border border-slate-200 shadow-sm text-center max-w-md mx-auto space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto text-slate-400">
            <History className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No campaigns found</h3>
          <p className="text-xs text-slate-500">
            Try adjusting your search filters or start a new campaign blueprint with our AI wizard.
          </p>
          <Link to="/create">
            <Button variant="gradient" size="sm" icon={Plus}>
              Create New Campaign
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
