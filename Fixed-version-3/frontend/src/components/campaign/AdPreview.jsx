import React, { useState } from 'react';
import { 
  Copy, 
  Check, 
  Edit3, 
  RefreshCw, 
  Sparkles, 
  Heart, 
  MessageCircle, 
  Send, 
  Bookmark, 
  MoreHorizontal, 
  ThumbsUp, 
  Share2, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../common/Button';
import Badge from '../common/Badge';

const InstagramIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function AdPreview({ adCreatives, businessName = 'Mani Fitness', businessType = 'Gym' }) {
  const { showToast, updateActiveCampaign } = useApp();
  const [platform, setPlatform] = useState('instagram'); // 'instagram' | 'facebook'
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  const [headline, setHeadline] = useState(adCreatives?.headline || 'Transform Your Body Today');
  const [primaryText, setPrimaryText] = useState(
    adCreatives?.primaryText ||
      `Join Delhi's premier fitness community at Mani Fitness! Train with certified coaches, access luxury equipment, and get a customized plan. Book your FREE 3-day trial pass today.`
  );
  const [cta, setCta] = useState(adCreatives?.cta || 'Sign Up');

  const handleCopy = () => {
    const textToCopy = `HEADLINE: ${headline}\n\nPRIMARY TEXT:\n${primaryText}\n\nCALL TO ACTION: ${cta}\nTARGET URL: ${adCreatives?.displayUrl || 'yourbusiness.com'}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    showToast('Ad copy copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSaveEdit = () => {
    setIsEditing(false);
    updateActiveCampaign({
      adCreatives: {
        ...adCreatives,
        headline,
        primaryText,
        cta
      }
    });
    showToast('Ad copy changes saved to campaign!', 'success');
  };

  const handleRegenerate = () => {
    const freshHeadlines = [
      `Get Fit Faster in ${businessName}`,
      `Limited Spots: Try ${businessName} Free`,
      `Exclusive Offer for ${businessType} Lovers`,
      `Stop Waiting. Start Transforming Today.`
    ];
    const randomHeadline = freshHeadlines[Math.floor(Math.random() * freshHeadlines.length)];
    setHeadline(randomHeadline);
    showToast('AI regenerated a new compelling headline angle!', 'info');
  };

  const imageUrl = adCreatives?.imageUrl || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop";

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
              <span>Interactive Ad Preview</span>
            </h3>
            <Badge variant="cyan" size="xs">
              Live Mockup
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Preview how your sponsored creative appears to mobile users on Meta platforms.
          </p>
        </div>

        {/* Platform Selector & Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Platform Tab Toggle */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setPlatform('instagram')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                platform === 'instagram'
                  ? 'bg-white text-pink-600 border border-pink-200 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </button>
            <button
              onClick={() => setPlatform('facebook')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                platform === 'facebook'
                  ? 'bg-white text-blue-600 border border-blue-200 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FacebookIcon className="w-3.5 h-3.5" />
              <span>Facebook</span>
            </button>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={handleCopy}
            icon={copied ? Check : Copy}
            className={copied ? 'text-emerald-700 border-emerald-300' : ''}
          >
            {copied ? 'Copied' : 'Copy Copy'}
          </Button>

          <Button
            variant={isEditing ? 'gradient' : 'secondary'}
            size="sm"
            onClick={() => (isEditing ? handleSaveEdit() : setIsEditing(true))}
            icon={isEditing ? Check : Edit3}
          >
            {isEditing ? 'Save Changes' : 'Edit Ad'}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleRegenerate}
            icon={RefreshCw}
            title="Generate alternate headline angle"
          >
            Angle
          </Button>
        </div>
      </div>

      {/* Main Grid: Ad Preview Box + Edit Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left/Center: Authentic Mobile Feed Mock (Stays Realistic Dark Social Post) */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="w-full max-w-[390px] bg-[#000000] border border-slate-300 rounded-3xl overflow-hidden shadow-2xl transition-all">
            
            {/* Mock Feed Header */}
            <div className="px-3.5 py-2.5 flex items-center justify-between border-b border-white/10 bg-[#0d1322]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-sky-400 p-0.5">
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-xs font-bold text-sky-400 uppercase">
                    {businessName.slice(0, 2)}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-white tracking-tight">{businessName}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                    Sponsored • <span className="text-sky-400 font-bold">{platform === 'instagram' ? 'Instagram Feed' : 'Facebook Feed'}</span>
                  </span>
                </div>
              </div>
              <button className="text-slate-400 hover:text-white">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>

            {/* Platform Variation 1: Facebook Primary Text on Top */}
            {platform === 'facebook' && (
              <div className="p-3 bg-[#0d1322] border-b border-white/5 text-xs text-slate-200 leading-relaxed font-normal">
                {primaryText}
              </div>
            )}

            {/* Creative Visual Banner */}
            <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden group">
              <img
                src={imageUrl}
                alt="Ad Creative Preview"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              {/* In-Image Value Tag */}
              <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20 text-[10px] font-bold text-white shadow-lg flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-sky-400" />
                <span>Special Offer</span>
              </div>

              {/* Bottom In-Image Badge */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="text-[11px] font-bold text-white/90 drop-shadow-md">
                  {adCreatives?.displayUrl || `${businessName.toLowerCase().replace(/\s+/g, '')}.com/offer`}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-600 text-white font-bold">
                  {cta}
                </span>
              </div>
            </div>

            {/* Call to Action Interactive Bottom Bar */}
            <div className="bg-[#151f33] px-3.5 py-2.5 flex items-center justify-between border-t border-white/10">
              <div className="min-w-0 flex-1 mr-3">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold truncate">
                  {adCreatives?.displayUrl || 'manifitness.in/trial'}
                </div>
                <div className="text-xs font-bold text-white truncate mt-0.5">
                  {headline}
                </div>
              </div>
              <button 
                onClick={handleCopy}
                className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shrink-0 transition-transform active:scale-95 shadow-sm"
              >
                {cta}
              </button>
            </div>

            {/* Social Engagement Actions & Text for Instagram */}
            <div className="p-3 bg-[#0d1322] space-y-2">
              {/* Like / Comment / Share row */}
              <div className="flex items-center justify-between text-slate-300">
                <div className="flex items-center gap-3">
                  <Heart className="w-4 h-4 hover:text-red-500 cursor-pointer transition-colors" />
                  <MessageCircle className="w-4 h-4 hover:text-sky-400 cursor-pointer transition-colors" />
                  <Send className="w-4 h-4 hover:text-sky-400 cursor-pointer transition-colors" />
                </div>
                <Bookmark className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
              </div>

              {/* Instagram Caption under image */}
              {platform === 'instagram' && (
                <div className="text-xs text-slate-200 leading-relaxed">
                  <span className="font-bold text-white mr-1.5">{businessName}</span>
                  <span>{primaryText}</span>
                </div>
              )}

              <div className="text-[10px] text-slate-400 font-medium">
                View 14 comments • Add a comment...
              </div>
            </div>
          </div>
        </div>

        {/* Right: Copy Customizer / Live Editor (Light Theme) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-700 flex items-center gap-1.5 uppercase tracking-wider">
                <Edit3 className="w-3.5 h-3.5 text-indigo-600" />
                <span>Ad Copy Specifications</span>
              </span>
              <span className="text-[10px] text-slate-500 font-medium">
                {isEditing ? 'Editing Mode' : 'Click "Edit Ad" to tweak'}
              </span>
            </div>

            {/* Headline field */}
            <div>
              <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                Headline (Max 40 chars)
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full bg-white text-slate-900 text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="Enter compelling headline"
                />
              ) : (
                <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-900 shadow-sm">
                  {headline}
                </div>
              )}
            </div>

            {/* Primary Text field */}
            <div>
              <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                Primary Text (Ad Body Copy)
              </label>
              {isEditing ? (
                <textarea
                  rows={4}
                  value={primaryText}
                  onChange={(e) => setPrimaryText(e.target.value)}
                  className="w-full bg-white text-slate-900 text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="Enter primary copy..."
                />
              ) : (
                <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 leading-relaxed shadow-sm">
                  {primaryText}
                </div>
              )}
            </div>

            {/* CTA Button field */}
            <div>
              <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                Call To Action (CTA Button)
              </label>
              {isEditing ? (
                <select
                  value={cta}
                  onChange={(e) => setCta(e.target.value)}
                  className="w-full bg-white text-slate-900 text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="Sign Up">Sign Up (High intent)</option>
                  <option value="Book Now">Book Now (Appointment)</option>
                  <option value="Claim Offer">Claim Offer (Promotions)</option>
                  <option value="Learn More">Learn More (Low friction)</option>
                  <option value="Send WhatsApp Message">Send WhatsApp Message (Direct chat)</option>
                  <option value="Shop Now">Shop Now (E-commerce)</option>
                </select>
              ) : (
                <div className="p-2 rounded-lg bg-white border border-slate-200 text-xs font-bold text-indigo-700 flex items-center justify-between shadow-sm">
                  <span>{cta}</span>
                  <Badge variant="neutral" size="xs">Recommended CTA</Badge>
                </div>
              )}
            </div>

            {/* Lead Form Fields Recommendation */}
            {adCreatives?.leadFormFields && (
              <div className="pt-2 border-t border-slate-200">
                <span className="text-[11px] font-semibold text-slate-700 block mb-1.5">
                  Recommended Instant Form Fields:
                </span>
                <div className="flex flex-wrap gap-1">
                  {adCreatives.leadFormFields.map((field, idx) => (
                    <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 font-medium shadow-sm">
                      ✓ {field}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Educational Tip Box */}
          <div className="p-3 bg-indigo-50/80 border border-indigo-200 rounded-xl text-xs text-slate-800 leading-relaxed">
            <span className="font-bold text-indigo-700 block mb-0.5">💡 Coach Tip on Ad Creatives:</span>
            Keep text on your image under 20% of the image area. Meta favors visually clean photos with bright contrast and places the key headline in the caption and button.
          </div>
        </div>
      </div>
    </div>
  );
}
