import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, CheckCircle2, Loader2, Compass, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { generateCampaign } from '../services/campaignService';
import { defaultManiFitnessCampaign } from '../data/mockCampaigns';

export default function AIAnalysisPage() {
  const navigate = useNavigate();
  const { generationFormTemp, saveNewCampaign, showToast } = useApp();

  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const generationStartedRef = useRef(false);

  const steps = [
    "Understanding your business model & category...",
    "Analyzing your primary campaign goal...",
    "Building your high-intent local audience...",
    "Planning 7-day budget & schedule allocation...",
    "Generating headlines, copy & creative hooks...",
    "Finalizing AI readiness score & coaching notes..."
  ];

  // Keep the visual progress animation independent from the network request.
  // The previous implementation put saveNewCampaign/showToast in the dependency
  // list. Those functions are recreated by AppContext on every render, so the
  // 450ms step animation caused the generation effect to clean itself up and mark
  // the in-flight request as cancelled. The API returned 200, but navigation never
  // happened, leaving this screen stuck on the final step.
  useEffect(() => {
    const stepInterval = setInterval(() => {
      setActiveStepIndex((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 450);

    return () => clearInterval(stepInterval);
  }, []);

  useEffect(() => {
    let isCancelled = false;

    if (generationStartedRef.current) return undefined;
    generationStartedRef.current = true;

    const runGeneration = async () => {
      const formPayload = generationFormTemp || {
        businessName: "Mani Fitness",
        businessType: "Gym",
        productService: "Premium Gym Memberships & Personal Training",
        businessDescription: "High-end fitness center located in South Delhi offering certified trainers, strength equipment, and customized nutrition plans.",
        goal: "Get Leads",
        location: "Delhi, India (10km radius)",
        ageRange: "18–35",
        dailyBudget: 500
      };

      try {
        const result = await generateCampaign(formPayload);
        if (isCancelled) return;

        saveNewCampaign(result);
        navigate('/dashboard');
      } catch (error) {
        if (isCancelled) return;

        console.error('Campaign generation failed:', error);
        showToast(error.message || 'Unable to generate campaign. Please try again.', 'error');
        navigate('/create');
      }
    };

    runGeneration();

    return () => {
      isCancelled = true;
    };
    // saveNewCampaign/showToast are intentionally excluded because AppContext
    // recreates those functions on each render; including them cancels this
    // request whenever the progress UI updates.
  }, [generationFormTemp, navigate]);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center max-w-xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Animated Glowing AI Orb */}
      <div className="relative flex items-center justify-center">
        {/* Outer glowing rings */}
        <div className="absolute w-44 h-44 rounded-full bg-indigo-500/10 animate-ping [animation-duration:3s]" />
        <div className="absolute w-36 h-36 rounded-full bg-sky-500/10 animate-pulse [animation-duration:2s]" />
        
        {/* Central Core Orb */}
        <div className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-indigo-500 via-indigo-600 to-sky-400 p-1 shadow-md">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center shadow-inner">
            <Compass className="w-12 h-12 text-indigo-600 animate-spin-slow" />
          </div>
        </div>
      </div>

      {/* Main Title */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-semibold text-indigo-700">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AdPilot AI Engine</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          AdPilot is building your campaign...
        </h2>
        <p className="text-xs text-slate-500">
          Synthesizing audience targeting, budget allocation, and creative angles.
        </p>
      </div>

      {/* Step by Step Checklist */}
      <div className="w-full bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left space-y-2.5">
        {steps.map((stepText, idx) => {
          const isDone = idx < activeStepIndex;
          const isCurrent = idx === activeStepIndex;

          return (
            <div
              key={idx}
              className={`flex items-center gap-3 text-xs p-2 rounded-xl transition-all ${
                isCurrent
                  ? 'bg-indigo-50 text-indigo-900 font-semibold border border-indigo-200 shadow-sm'
                  : isDone
                  ? 'text-emerald-700 font-semibold'
                  : 'text-slate-400 opacity-60'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : isCurrent ? (
                <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0" />
              ) : (
                <span className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center text-[10px] text-slate-400 shrink-0">
                  {idx + 1}
                </span>
              )}
              <span className="truncate">{stepText}</span>
            </div>
          );
        })}
      </div>

      <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
        <ShieldCheck className="w-4 h-4 text-indigo-600" />
        <span>Aligning recommendations with Meta best practices.</span>
      </div>
    </div>
  );
}
