import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Target, 
  Users, 
  MapPin, 
  DollarSign, 
  Sparkles, 
  Download, 
  Bot, 
  Copy, 
  Share2, 
  Plus, 
  CheckCircle,
  HelpCircle,
  TrendingUp,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import ScoreRing from '../components/common/ScoreRing';
import ObjectiveCard from '../components/campaign/ObjectiveCard';
import AudienceCard from '../components/campaign/AudienceCard';
import BudgetCard from '../components/campaign/BudgetCard';
import AdPreview from '../components/campaign/AdPreview';
import CreativeIdeas from '../components/campaign/CreativeIdeas';
import ScoreBreakdown from '../components/campaign/ScoreBreakdown';
import ExportModal from '../components/campaign/ExportModal';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import JargonBadge from '../components/common/JargonBadge';

export default function DashboardPage() {
  const { id } = useParams();
  const { campaigns, activeCampaign, selectActiveCampaign, duplicateCampaign } = useApp();
  const [exportModalOpen, setExportModalOpen] = useState(false);

  // If URL has an ID, use that campaign, else use activeCampaign
  const currentCampaign = id 
    ? campaigns.find(c => c.id === id) || activeCampaign
    : activeCampaign;

  const currencySym = currentCampaign?.currencySymbol || '₹';

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-200">
      
      {/* Top Main Strategy Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Badge variant="emerald" size="xs">
              <CheckCircle className="w-3 h-3" />
              <span>{currentCampaign?.status || 'AI Generated'}</span>
            </Badge>
            <span className="text-xs text-slate-500 font-medium">
              Created {new Date(currentCampaign?.createdAt || Date.now()).toLocaleDateString()}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>{currentCampaign?.businessName || 'Mani Fitness'}</span>
            <span className="text-sm font-normal text-slate-500 hidden sm:inline">
              — Campaign Strategy Blueprint
            </span>
          </h1>

          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            {currentCampaign?.businessDescription?.slice(0, 160) || "AI-optimized Meta Ads campaign blueprint tailored for local customer acquisition."}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => duplicateCampaign(currentCampaign.id)}
            icon={Copy}
          >
            Duplicate
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setExportModalOpen(true)}
            icon={Download}
          >
            Export Blueprint
          </Button>

          <Link to="/coach">
            <Button
              variant="gradient"
              size="sm"
              icon={Bot}
              className="shadow-sm"
            >
              Ask AI Coach
            </Button>
          </Link>
        </div>
      </div>

      {/* 4 Summary Quick Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        
        {/* Objective */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center gap-3.5 hover:border-blue-300 transition-colors">
          <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
            <Target className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold block">
              <JargonBadge term="leads">Objective</JargonBadge>
            </span>
            <h4 className="text-base font-bold text-slate-900 truncate mt-0.5">
              {currentCampaign?.objective?.name || 'LEADS'}
            </h4>
            <span className="text-[10px] text-emerald-700 font-medium">Instant Form</span>
          </div>
        </div>

        {/* Audience */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center gap-3.5 hover:border-purple-300 transition-colors">
          <div className="w-11 h-11 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold block">
              Target Audience
            </span>
            <h4 className="text-base font-bold text-slate-900 truncate mt-0.5">
              {currentCampaign?.audience?.ageRange || '18–35 yrs'}
            </h4>
            <span className="text-[10px] text-indigo-600 font-medium">Local + Interests</span>
          </div>
        </div>

        {/* Location */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center gap-3.5 hover:border-slate-300 transition-colors">
          <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold block">
              Location
            </span>
            <h4 className="text-base font-bold text-slate-900 truncate mt-0.5">
              {currentCampaign?.location?.split(',')[0] || 'Delhi'}
            </h4>
            <span className="text-[10px] text-slate-500">10km Radius</span>
          </div>
        </div>

        {/* Budget */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center gap-3.5 hover:border-emerald-300 transition-colors">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold block">
              Daily Spend
            </span>
            <h4 className="text-base font-bold text-emerald-700 truncate mt-0.5">
              {currencySym}{currentCampaign?.dailyBudget?.toLocaleString()}/day
            </h4>
            <span className="text-[10px] text-slate-500">7-Day Test Phase</span>
          </div>
        </div>
      </div>

      {/* Main Grid Layout: Left Column (Strategy & Creatives) + Right Column (Score & Budget) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 7 Columns */}
        <div className="lg:col-span-7 space-y-6">
          {/* Recommended Objective Section with "Why this?" coach card */}
          <ObjectiveCard
            objective={currentCampaign?.objective}
            businessType={currentCampaign?.businessType}
            goal={currentCampaign?.goal}
          />

          {/* Interactive Meta Feed Ad Preview */}
          <AdPreview
            adCreatives={currentCampaign?.adCreatives}
            businessName={currentCampaign?.businessName}
            businessType={currentCampaign?.businessType}
          />

          {/* 3 Creative Ideas / Formats */}
          <CreativeIdeas creativeIdeas={currentCampaign?.creativeIdeas} />
        </div>

        {/* Right 5 Columns */}
        <div className="lg:col-span-5 space-y-6">
          {/* Score & Diagnostic Breakdown */}
          <ScoreBreakdown score={currentCampaign?.score} />

          {/* Recommended Audience Card with Demographic Chart */}
          <AudienceCard audience={currentCampaign?.audience} />

          {/* Budget & 7-Day Schedule Card */}
          <BudgetCard budget={currentCampaign?.budget} currencySymbol={currencySym} />
        </div>
      </div>

      {/* Export Modal */}
      <ExportModal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        campaign={currentCampaign}
      />
    </div>
  );
}
