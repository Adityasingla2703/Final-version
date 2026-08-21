import React from 'react';
import { Image, Video, Layers, Sparkles, Film, ArrowRight, Play } from 'lucide-react';
import Badge from '../common/Badge';

export default function CreativeIdeas({ creativeIdeas }) {
  if (!creativeIdeas || creativeIdeas.length === 0) return null;

  const getIcon = (type) => {
    if (type.toLowerCase().includes('reel') || type.toLowerCase().includes('video')) {
      return <Video className="w-5 h-5 text-amber-600" />;
    }
    if (type.toLowerCase().includes('carousel')) {
      return <Layers className="w-5 h-5 text-purple-600" />;
    }
    return <Image className="w-5 h-5 text-indigo-600" />;
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
              <Film className="w-5 h-5 text-amber-600" />
              <span>Recommended Creative Formats & Angles</span>
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Test these 3 proven Meta ad formats to identify your business's highest converting hook.
          </p>
        </div>
        <Badge variant="amber" size="xs">
          Multi-Format Strategy
        </Badge>
      </div>

      {/* Grid of 3 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {creativeIdeas.map((idea, index) => (
          <div
            key={idea.id || index}
            className="bg-slate-50 rounded-xl p-4 border border-slate-200 hover:border-amber-300 transition-all flex flex-col justify-between space-y-3 group"
          >
            <div>
              {/* Card Header with Icon and Badge */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center">
                  {getIcon(idea.type)}
                </div>
                <Badge variant={index === 1 ? 'amber' : index === 2 ? 'purple' : 'emerald'} size="xs">
                  {idea.badge || 'Format'}
                </Badge>
              </div>

              {/* Title & Type */}
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">
                {idea.type}
              </span>
              <h4 className="text-sm font-bold text-slate-900 mt-0.5 group-hover:text-amber-700 transition-colors">
                {idea.title}
              </h4>

              {/* Hook Box */}
              <div className="mt-2.5 p-2.5 rounded-lg bg-white border border-slate-200 text-xs">
                <span className="text-[10px] uppercase font-bold text-amber-700 block mb-0.5 flex items-center gap-1">
                  <span>⚡</span>
                  <span>The 3-Second Hook:</span>
                </span>
                <p className="italic text-slate-800 font-medium leading-relaxed">
                  {idea.hook}
                </p>
              </div>

              {/* Visual Direction */}
              <div className="mt-3 text-xs text-slate-600 space-y-1">
                <span className="text-[11px] font-bold text-amber-700 block">
                  Visual Direction:
                </span>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {idea.visualDirection}
                </p>
              </div>
            </div>

            {/* Bottom Recommendation Outline */}
            <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-[11px]">
              <span className="text-slate-500 font-medium">CTA: <strong className="text-slate-900">{idea.recommendedCta || 'Sign Up'}</strong></span>
              <span className="text-amber-700 font-bold flex items-center gap-0.5 text-[10px]">
                <span>Recommended</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
