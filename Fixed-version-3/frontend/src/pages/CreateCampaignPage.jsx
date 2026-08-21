import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Target, 
  Users, 
  DollarSign, 
  CheckSquare, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Zap, 
  Info, 
  HelpCircle,
  ShoppingBag,
  MessageCircle,
  Eye,
  Gift,
  Tag,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

export default function CreateCampaignPage() {
  const navigate = useNavigate();
  const { setGenerationFormTemp, showToast, settings } = useApp();
  const currencySym = settings?.currencySymbol || '₹';

  const [step, setStep] = useState(1);

  // Form State
  const [formData, setFormData] = useState({
    businessName: '',
    businessType: 'Gym',
    productService: '',
    businessDescription: '',
    websiteUrl: '',
    goal: 'Get Leads',
    location: 'Delhi, India',
    ageRange: '18–35',
    gender: 'All',
    customerDescription: '',
    interests: ['Fitness & Wellness', 'Gym Workout', 'Weight Loss'],
    dailyBudget: 500
  });

  const businessTypes = [
    'Gym',
    'Restaurant',
    'Clothing',
    'Beauty & Salon',
    'Education',
    'Real Estate',
    'E-commerce',
    'Local Service',
    'Other'
  ];

  const goals = [
    {
      id: 'Get Leads',
      title: 'Get Leads',
      desc: 'Collect customer names, phone numbers, and consultations via instant forms.',
      icon: Target,
      tag: 'Most Popular for Local'
    },
    {
      id: 'Get More Sales',
      title: 'Get More Sales',
      desc: 'Drive direct online purchases and checkouts on your e-commerce website.',
      icon: ShoppingBag,
      tag: 'Best for E-commerce'
    },
    {
      id: 'Get More Messages',
      title: 'Get More Messages',
      desc: 'Start direct conversations on WhatsApp, Instagram DM, or Messenger.',
      icon: MessageCircle,
      tag: 'Fast 1-on-1 Deals'
    },
    {
      id: 'Get Website Visitors',
      title: 'Get Website Visitors',
      desc: 'Send high-intent traffic to read your articles, view portfolios, or browse products.',
      icon: Eye,
      tag: 'Traffic Growth'
    },
    {
      id: 'Increase Awareness',
      title: 'Increase Awareness',
      desc: 'Show your brand to the maximum number of local residents to build recognition.',
      icon: Zap,
      tag: 'Brand Reach'
    },
    {
      id: 'Promote an Offer',
      title: 'Promote an Offer',
      desc: 'Highlight limited-time discount codes, grand openings, or seasonal specials.',
      icon: Gift,
      tag: 'Urgent Action'
    }
  ];

  const interestSuggestionsByType = {
    Gym: ['Fitness & Wellness', 'Gym Workout', 'Weight Loss', 'CrossFit', 'Healthy Lifestyle'],
    Restaurant: ['Food Delivery', 'Healthy Food', 'Gourmet Dining', 'Zomato', 'Swiggy'],
    Clothing: ['Online Shopping', 'Fashion Accessories', 'Saree & Ethnic', 'Streetwear'],
    'Beauty & Salon': ['Skin Care', 'Hair Styling', 'Cosmetics', 'Spa & Wellness'],
    Education: ['Higher Education', 'Online Courses', 'Exam Prep', 'Skill Training'],
    'Real Estate': ['Property Investment', 'Luxury Apartments', 'Home Loan', 'Interior Design'],
    'E-commerce': ['Online Shopping', 'Amazon', 'Gadgets', 'Trending Products'],
    'Local Service': ['Home Improvement', 'Cleaning Services', 'Local Business', 'Repair'],
    Other: ['Small Business', 'Local Community', 'Shopping']
  };

  const handleAutofillDemo = () => {
    setFormData({
      businessName: 'Mani Fitness',
      businessType: 'Gym',
      productService: 'Premium Gym Memberships & Personal Training',
      businessDescription: 'High-end fitness center located in South Delhi offering certified trainers, strength equipment, and customized nutrition plans.',
      websiteUrl: 'https://manifitness.in',
      goal: 'Get Leads',
      location: 'Delhi (South & Central, +10 km radius)',
      ageRange: '18–35',
      gender: 'All',
      customerDescription: 'People looking to lose weight, build muscle, or find a supportive workout community in Delhi.',
      interests: ['Fitness & Wellness', 'Gym Workout', 'Weight Loss', 'Healthy Lifestyle'],
      dailyBudget: 500
    });
    showToast('Autofilled demo data for Mani Fitness!', 'success');
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => {
      const exists = prev.interests.includes(interest);
      const updated = exists 
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests: updated };
    });
  };

  const handleNext = () => {
    if (step === 1 && !formData.businessName.trim()) {
      showToast('Please enter your business name to proceed', 'error');
      return;
    }
    if (step < 5) {
      setStep(prev => prev + 1);
    }
  };

  const handleGenerate = () => {
    setGenerationFormTemp(formData);
    navigate('/generating');
  };

  const stepLabels = [
    { num: 1, label: 'Business' },
    { num: 2, label: 'Goal' },
    { num: 3, label: 'Audience' },
    { num: 4, label: 'Budget' },
    { num: 5, label: 'Review' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      {/* Top Header & Demo Autofill Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Create Campaign Blueprint
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Answer 5 quick questions. AdPilot AI will build your complete Meta Ads strategy.
          </p>
        </div>

        {/* 1-Click Autofill Demo Button */}
        <Button
          variant="secondary"
          size="sm"
          onClick={handleAutofillDemo}
          className="border-indigo-200 text-indigo-700 hover:bg-indigo-50 shadow-sm shrink-0 font-semibold"
        >
          <Sparkles className="w-4 h-4 text-indigo-600 mr-1.5 animate-pulse" />
          <span>⚡ Autofill Demo (Mani Fitness)</span>
        </Button>
      </div>

      {/* Progress Wizard Indicator */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
        <div className="grid grid-cols-5 gap-2">
          {stepLabels.map((s) => {
            const isCompleted = step > s.num;
            const isCurrent = step === s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => isCompleted && setStep(s.num)}
                disabled={!isCompleted && !isCurrent}
                className={`flex flex-col items-center text-center p-2 rounded-xl transition-all ${
                  isCurrent
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm font-bold'
                    : isCompleted
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-pointer font-semibold'
                    : 'text-slate-400 opacity-60 cursor-not-allowed'
                }`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mb-1 ${
                  isCurrent
                    ? 'bg-indigo-600 text-white'
                    : isCompleted
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 border border-slate-200 text-slate-400'
                }`}>
                  {isCompleted ? '✓' : s.num}
                </span>
                <span className="text-[11px] font-semibold truncate w-full hidden sm:block">
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Wizard Form Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm min-h-[420px] flex flex-col justify-between text-slate-900">
        
        {/* STEP 1: Tell us about your business */}
        {step === 1 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Step 1 of 5</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">Tell us about your business</h2>
              <p className="text-xs text-slate-500">This helps our AI coach understand your industry context.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  Business Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  placeholder="e.g. Mani Fitness"
                  className="w-full bg-white text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  Business Category / Type
                </label>
                <select
                  value={formData.businessType}
                  onChange={(e) => {
                    const newType = e.target.value;
                    setFormData({
                      ...formData,
                      businessType: newType,
                      interests: interestSuggestionsByType[newType] || interestSuggestionsByType.Other
                    });
                  }}
                  className="w-full bg-white text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
                >
                  {businessTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                Main Product / Service You Want to Advertise
              </label>
              <input
                type="text"
                value={formData.productService}
                onChange={(e) => setFormData({ ...formData, productService: e.target.value })}
                placeholder="e.g. Premium Gym Memberships & Personal Training"
                className="w-full bg-white text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                Short Business Description
              </label>
              <textarea
                rows={3}
                value={formData.businessDescription}
                onChange={(e) => setFormData({ ...formData, businessDescription: e.target.value })}
                placeholder="e.g. High-end gym in South Delhi with certified trainers, steam sauna, and customized workout programs."
                className="w-full bg-white text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                Website or Instagram URL <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <input
                type="url"
                value={formData.websiteUrl}
                onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                placeholder="e.g. https://instagram.com/manifitness"
                className="w-full bg-white text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
              />
            </div>
          </div>
        )}

        {/* STEP 2: What do you want your ads to achieve? */}
        {step === 2 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Step 2 of 5</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">What do you want your ads to achieve?</h2>
              <p className="text-xs text-slate-500">Select your primary business objective. Our AI coach will align Meta's algorithm to this goal.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {goals.map((g) => {
                const Icon = g.icon;
                const isSelected = formData.goal === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, goal: g.id })}
                    className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between space-y-3 ${
                      isSelected
                        ? 'bg-indigo-50/90 border-2 border-indigo-600 text-slate-900 shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                        isSelected ? 'bg-indigo-600 text-white' : 'bg-white text-indigo-600 border border-slate-200'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold ${
                        isSelected ? 'bg-indigo-100 text-indigo-700 border-indigo-200' : 'bg-white border-slate-200 text-slate-500'
                      }`}>
                        {g.tag}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{g.title}</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{g.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: Who are you trying to reach? */}
        {step === 3 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Step 3 of 5</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">Who are you trying to reach?</h2>
              <p className="text-xs text-slate-500">Specify your location, age group, and lifestyle interests.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  Business Location & Radius
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g. Delhi (South Delhi + 10km radius)"
                  className="w-full bg-white text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  Target Age Range
                </label>
                <select
                  value={formData.ageRange}
                  onChange={(e) => setFormData({ ...formData, ageRange: e.target.value })}
                  className="w-full bg-white text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
                >
                  <option value="18–35">18 – 35 (Young Adults / High Mobility)</option>
                  <option value="22–45">22 – 45 (Working Professionals & Spenders)</option>
                  <option value="25–55">25 – 55 (Established Homeowners & Families)</option>
                  <option value="18–65+">18 – 65+ (Broad Demographic)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                Target Gender
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['All', 'Men', 'Women'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setFormData({ ...formData, gender: g })}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      formData.gender === g
                        ? 'bg-indigo-50 border-indigo-600 text-indigo-700 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Interest Tags Assistance */}
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                Targeting Interests (Click to toggle suggestions)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(interestSuggestionsByType[formData.businessType] || interestSuggestionsByType.Other).map((interest) => {
                  const isSelected = formData.interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => handleInterestToggle(interest)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-indigo-50 border-indigo-300 text-indigo-700 shadow-sm'
                          : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <span>{isSelected ? '✓' : '+'}</span>
                      <span>{interest}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Set your budget */}
        {step === 4 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Step 4 of 5</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">Set your advertising budget</h2>
              <p className="text-xs text-slate-500">Control your test spend. Start small to validate your ad creative.</p>
            </div>

            {/* Budget Slider & Displays */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 font-medium">Selected Daily Budget</span>
                  <div className="text-3xl font-black text-emerald-700 mt-0.5">
                    {currencySym}{formData.dailyBudget.toLocaleString()}<span className="text-sm font-normal text-slate-500">/day</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs text-slate-500 font-medium">Estimated 30-Day Total</span>
                  <div className="text-xl font-bold text-slate-900 mt-0.5">
                    {currencySym}{(formData.dailyBudget * 30).toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Slider Input */}
              <input
                type="range"
                min="200"
                max="5000"
                step="50"
                value={formData.dailyBudget}
                onChange={(e) => setFormData({ ...formData, dailyBudget: Number(e.target.value) })}
                className="w-full accent-indigo-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />

              <div className="flex justify-between text-[11px] text-slate-500">
                <span>{currencySym}200/day (Minimum Test)</span>
                <span>{currencySym}500/day (Recommended)</span>
                <span>{currencySym}5,000/day (Scale)</span>
              </div>
            </div>

            {/* Educational Tip Card */}
            <div className="p-4 bg-indigo-50/80 border border-indigo-200 rounded-xl space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>Tip from AdPilot Coach</span>
              </div>
              <p className="text-xs text-slate-800 leading-relaxed">
                "Start with a test budget, learn from your results over 7 days, and then scale what works. Spending {currencySym}{formData.dailyBudget}/day allows Meta's algorithm to exit the learning phase safely."
              </p>
            </div>

            <div className="flex items-center gap-2 text-[10px] text-slate-500">
              <Info className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Illustrative AI projection — not a guaranteed outcome.</span>
            </div>
          </div>
        )}

        {/* STEP 5: Review your campaign */}
        {step === 5 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Step 5 of 5</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">Review your campaign inputs</h2>
              <p className="text-xs text-slate-500">Check your parameters before AdPilot AI compiles your full strategy.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="text-[11px] text-slate-500 block font-medium">Business Name & Category</span>
                <span className="text-sm font-bold text-slate-900 mt-0.5 block">{formData.businessName} ({formData.businessType})</span>
                <span className="text-xs text-slate-500 mt-0.5 block truncate">{formData.productService || 'N/A'}</span>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="text-[11px] text-slate-500 block font-medium">Primary Goal</span>
                <span className="text-sm font-bold text-indigo-700 mt-0.5 block">{formData.goal}</span>
                <span className="text-xs text-slate-500">Meta Objective optimization</span>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="text-[11px] text-slate-500 block font-medium">Audience & Location</span>
                <span className="text-sm font-bold text-slate-900 mt-0.5 block">{formData.location}</span>
                <span className="text-xs text-slate-500">{formData.ageRange} • {formData.gender}</span>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="text-[11px] text-slate-500 block font-medium">Budget Plan</span>
                <span className="text-sm font-bold text-emerald-700 mt-0.5 block">
                  {currencySym}{formData.dailyBudget}/day
                </span>
                <span className="text-xs text-slate-500">7-Day Test: {currencySym}{formData.dailyBudget * 7}</span>
              </div>
            </div>

            {formData.interests?.length > 0 && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[11px] text-slate-500 block font-medium mb-1.5">Target Interests:</span>
                <div className="flex flex-wrap gap-1">
                  {formData.interests.map((i, idx) => (
                    <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-indigo-700 font-semibold">
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Wizard Navigation Footer */}
        <div className="pt-6 border-t border-slate-200 flex items-center justify-between mt-6">
          {step > 1 ? (
            <Button
              variant="secondary"
              size="md"
              onClick={() => setStep(prev => prev - 1)}
              icon={ArrowLeft}
            >
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <Button
              variant="gradient"
              size="md"
              onClick={handleNext}
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          ) : (
            <Button
              variant="gradient"
              size="lg"
              onClick={handleGenerate}
              className="shadow-sm"
            >
              <Sparkles className="w-5 h-5 mr-2 text-white animate-pulse" />
              <span>Generate Campaign with AI</span>
            </Button>
          )}
        </div>

      </div>
    </div>
  );
}
