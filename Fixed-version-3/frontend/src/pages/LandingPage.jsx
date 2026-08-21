import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Target, 
  Users, 
  TrendingUp, 
  HelpCircle, 
  CheckCircle, 
  ShieldCheck, 
  Zap, 
  Play, 
  Layers, 
  MessageSquare, 
  ChevronRight,
  ChevronDown,
  Award,
  Compass,
  DollarSign,
  Cpu
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import ScoreRing from '../components/common/ScoreRing';
import JargonBadge from '../components/common/JargonBadge';
import { defaultManiFitnessCampaign } from '../data/mockCampaigns';

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(0);

  const steps = [
    { num: '01', title: 'Tell us about your business', desc: 'Answer a few simple questions about your product, service, and location in 60 seconds.' },
    { num: '02', title: 'AI analyzes your goals', desc: 'Our coach algorithm evaluates your category and calculates the optimal Meta campaign objective.' },
    { num: '03', title: 'Get your campaign plan', desc: 'Receive your complete audience targeting, budget allocation, ad copy, and creative ideas.' },
    { num: '04', title: 'Review and improve', desc: 'Understand every decision with "Why this?" coaching notes and beginner-friendly advice.' },
    { num: '05', title: 'Launch manually in Meta Ads', desc: 'Copy your personalized blueprint straight into Meta Ads Manager with total confidence.' }
  ];

  const features = [
    {
      icon: Target,
      title: 'Understand Your Goal',
      description: 'AI helps you choose the right campaign objective (Leads vs Sales vs Messages) so you never waste money on empty clicks.',
      tag: 'Smart Objectives'
    },
    {
      icon: Users,
      title: 'Find Your Audience',
      description: 'Get a practical demographic and local radius recommendation based on who actually buys your product or service.',
      tag: 'Local Radius'
    },
    {
      icon: Zap,
      title: 'Build Your Ad',
      description: 'Generate high-converting headlines, primary body copy, CTAs, and 3 proven creative formats (Images, Reels, Carousels).',
      tag: 'Creative Copy'
    },
    {
      icon: HelpCircle,
      title: 'Learn Before You Spend',
      description: 'Every recommendation includes a simple "Why this?" explanation so you learn marketing principles as you build.',
      tag: 'AI Coaching'
    }
  ];

  const faqs = [
    {
      q: "Do I need any Meta Ads experience to use AdPilot AI?",
      a: "None at all! AdPilot is built specifically for small business owners, freelancers, and beginners who find Meta Ads Manager overwhelming. We translate complicated marketing terminology into plain English."
    },
    {
      q: "Does AdPilot AI connect to my Facebook or credit card?",
      a: "No. This hackathon version is 100% frontend-ready and safe. It creates your full campaign blueprint, ad copy, and targeting recommendations which you can review and copy into Meta Ads Manager manually."
    },
    {
      q: "What is 'Beginner Mode'?",
      a: "Beginner Mode is our proprietary education layer. When active, every technical marketing term (like CTR, CPC, CPM, Lookalike, Pixel) displays an instant tooltip explaining what it means, why it matters, and gives a real-world example."
    },
    {
      q: "Can I use AdPilot for any type of business?",
      a: "Yes! AdPilot includes tailored strategies for Gyms & Fitness, Restaurants & Cloud Kitchens, Clothing & D2C, Salons & Beauty, Real Estate, Local Services, and Coaching."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-100 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-mesh">
        {/* Soft gradient blob background elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto text-center space-y-8">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-indigo-200 shadow-sm animate-in fade-in zoom-in-95 duration-500">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
            <span className="text-xs font-semibold text-slate-700">
              AI-powered Meta Ads for beginners
            </span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-indigo-100 text-indigo-700 font-bold">
              Hackathon Edition
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight max-w-4xl mx-auto leading-[1.1] text-slate-900">
            Run better <span className="text-indigo-600">Meta Ads</span>. <br />
            <span className="text-gradient-ai">Without being a marketing expert.</span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Tell us about your business and your goal. AdPilot AI creates a personalized campaign strategy, explains every decision with <strong className="text-slate-900 font-semibold">"Why this?"</strong> coaching notes, and helps you avoid wasting your ad budget.
          </p>

          {/* Primary & Secondary CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link to="/create">
              <Button variant="gradient" size="lg" className="w-full sm:w-auto shadow-sm text-base">
                <span>Create My Campaign</span>
                <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
            </Link>

            <a href="#how-it-works">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto text-base">
                <Play className="w-4 h-4 mr-1 text-indigo-600" />
                <span>See How It Works</span>
              </Button>
            </a>

            <Link to="/dashboard">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base">
                <span>⚡ Live Demo Dashboard</span>
              </Button>
            </Link>
          </div>

          {/* Trust points */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>No marketing jargon</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Free instant campaign plan</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Beginner coaching included</span>
            </span>
          </div>

          {/* Hero Visual: Live Mock AI Campaign Dashboard Card */}
          <div className="pt-10 max-w-5xl mx-auto">
            <div className="relative rounded-3xl p-1 bg-gradient-to-b from-indigo-200 via-slate-200 to-transparent shadow-xl">
              <div className="bg-white rounded-[22px] p-5 sm:p-8 border border-slate-200 text-left shadow-sm space-y-6">
                
                {/* Dashboard Mock Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                        AI Campaign Strategy Blueprint
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 mt-0.5">
                      Mani Fitness — Delhi Campaign
                    </h3>
                    <p className="text-xs text-slate-500">
                      Status: <strong className="text-emerald-700">AI Generated & Ready</strong> • Goal: <strong className="text-slate-800">Get Leads</strong>
                    </p>
                  </div>

                  <ScoreRing score={91} size={90} strokeWidth={7} label="Campaign Score" showGrade={true} />
                </div>

                {/* 4 Summary Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-blue-50/60 p-3 rounded-xl border border-blue-100">
                    <span className="text-[11px] text-blue-700 block font-semibold">Objective</span>
                    <span className="text-sm font-bold text-slate-900 mt-0.5 block">LEADS</span>
                    <span className="text-[10px] text-emerald-700 font-medium">Instant Form</span>
                  </div>

                  <div className="bg-purple-50/60 p-3 rounded-xl border border-purple-100">
                    <span className="text-[11px] text-purple-700 block font-semibold">Audience</span>
                    <span className="text-sm font-bold text-slate-900 mt-0.5 block">18 – 35 yrs</span>
                    <span className="text-[10px] text-indigo-600 font-medium">Fitness Interests</span>
                  </div>

                  <div className="bg-slate-100/60 p-3 rounded-xl border border-slate-200">
                    <span className="text-[11px] text-slate-600 block font-semibold">Location</span>
                    <span className="text-sm font-bold text-slate-900 mt-0.5 block">Delhi</span>
                    <span className="text-[10px] text-slate-500">10km radius</span>
                  </div>

                  <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-100">
                    <span className="text-[11px] text-emerald-700 block font-semibold">Budget</span>
                    <span className="text-sm font-bold text-emerald-700 mt-0.5 block">₹500/day</span>
                    <span className="text-[10px] text-slate-500">₹15,000/mo</span>
                  </div>
                </div>

                {/* Mini Preview Ad + Coach Reason snippet */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-7 bg-indigo-50/80 border border-indigo-200 p-4 rounded-xl space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      <span>Why did AI choose Leads for Mani Fitness?</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      "Your goal is to get customer enquiries. A Leads campaign collects names and WhatsApp numbers inside Instagram in 2 taps without sending users to a slow website."
                    </p>
                  </div>

                  <div className="md:col-span-5 bg-slate-50 border border-slate-200 p-3.5 rounded-xl space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Ad Headline & Copy Preview
                    </span>
                    <div className="font-bold text-xs text-slate-900">
                      "Transform Your Body Today — Free 3-Day Pass"
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] text-slate-500">CTA: Sign Up</span>
                      <Link to="/dashboard" className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
                        <span>Explore Full Dashboard</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section: "Meta Ads shouldn't feel complicated" */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="cyan" size="sm">
              Engineered for Small Businesses
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Meta Ads shouldn't feel complicated.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Most digital marketing tools give you confusing graphs and jargon. AdPilot AI acts like your personal marketing coach, making every step clear.
            </p>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
                      {item.tag}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <span>AI Coach Guided</span>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 ml-auto" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section: "From confused to campaign-ready" */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="emerald" size="sm">
              Simple 5-Step Process
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              From confused to campaign-ready in 2 minutes.
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Here is how small business owners go from zero marketing knowledge to an optimized Meta campaign.
            </p>
          </div>

          {/* Horizontal Process Steps */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {steps.map((s, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative flex flex-col justify-between space-y-3 group hover:border-indigo-300 transition-colors"
              >
                <div>
                  <span className="text-3xl font-black text-indigo-200 group-hover:text-indigo-600 transition-colors block font-mono">
                    {s.num}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 mt-2 leading-snug">
                    {s.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
                <div className="w-full h-1 rounded-full bg-slate-100 group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-violet-600 transition-all" />
              </div>
            ))}
          </div>

          {/* Hackathon MVP Disclaimer Callout */}
          <div className="max-w-3xl mx-auto p-4 bg-indigo-50/80 border border-indigo-200 rounded-2xl flex items-center gap-3.5 text-xs text-slate-700">
            <ShieldCheck className="w-6 h-6 text-indigo-600 shrink-0" />
            <div>
              <strong className="text-slate-900 font-bold block mb-0.5">Hackathon Prototype Notice:</strong>
              This version provides complete AI strategy recommendations, copy, and audience targeting. You review your blueprint and launch it manually inside Meta Ads Manager without risking unauthorized ad spend.
            </div>
          </div>
        </div>
      </section>

      {/* Beginner Mode Feature Showcase */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="cyan" size="sm">
              Proprietary Feature
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Beginner Mode: <br />
              <span className="text-gradient-ai">No more confusing marketing jargon.</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Ever been confused by words like <strong className="text-slate-900">CTR, CPC, CPM, Pixel, or Lookalikes</strong>? With Beginner Mode active, AdPilot AI automatically highlights every technical term with interactive plain-English tooltips and real-world examples.
            </p>

            <div className="space-y-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs shrink-0">1</span>
                <div>
                  <strong className="text-xs text-slate-900 block">Plain English Definitions</strong>
                  <span className="text-xs text-slate-500">Instead of math formulas, we explain what the number means for your pocket.</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs shrink-0">2</span>
                <div>
                  <strong className="text-xs text-slate-900 block">Practical "Why It Matters" Context</strong>
                  <span className="text-xs text-slate-500">Learn whether a metric is good or bad and what action to take.</span>
                </div>
              </div>
            </div>

            <Link to="/glossary">
              <Button variant="outline" size="md">
                <span>Browse Full Meta Ads Glossary</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          {/* Interactive Tooltip Card Demo */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>Interactive Beginner Mode Preview</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                ACTIVE
              </span>
            </div>

            <p className="text-sm text-slate-800 leading-relaxed">
              "For your campaign in Delhi, we target a high <JargonBadge term="ctr">CTR (Click-Through Rate)</JargonBadge> to maintain a low <JargonBadge term="cpc">CPC (Cost Per Click)</JargonBadge>. Because your goal is customer consultations, a <JargonBadge term="leads">Leads Campaign</JargonBadge> outperforms simple traffic."
            </p>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
              👆 <em>Hover over or tap any dotted underlined badge above to see how Beginner Mode explains terms instantly!</em>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200 bg-slate-50">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
            <p className="text-xs text-slate-500">Everything you need to know about AdPilot AI.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between text-sm font-bold text-slate-900 hover:text-indigo-600 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180 text-indigo-600' : ''}`} />
                </button>

                {openFaq === idx && (
                  <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200 bg-gradient-to-b from-slate-50 to-indigo-50/50">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Ready to build your first winning campaign?
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Join thousands of small business owners who create smarter Meta Ads without wasting their marketing budget.
          </p>
          <div className="pt-2">
            <Link to="/create">
              <Button variant="gradient" size="lg" className="shadow-sm text-base">
                <span>Start Free Campaign Wizard</span>
                <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
