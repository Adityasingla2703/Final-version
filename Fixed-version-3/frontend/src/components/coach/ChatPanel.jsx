import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  Copy, 
  Check, 
  RotateCcw, 
  MessageSquare, 
  Lightbulb,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { askAICoach, coachInitialPrompts } from '../../services/coachService';
import Button from '../common/Button';
import Badge from '../common/Badge';

export default function ChatPanel({ campaignOverride = null, isFloating = false }) {
  const { activeCampaign, showToast } = useApp();
  const currentCampaign = campaignOverride || activeCampaign;

  const [messages, setMessages] = useState([
    {
      id: 'msg-welcome',
      sender: 'ai',
      text: `Hello! I am **AdPilot Coach**, your personal Meta Ads marketing advisor. 

I have analyzed **${currentCampaign?.businessName || 'your business'}** (${currentCampaign?.objective?.name || 'LEADS'} campaign in ${currentCampaign?.location || 'your area'}).

How can I help you understand or improve your campaign today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      followUps: [
        "Why did you choose Leads?",
        "Is ₹500/day enough budget?",
        "What is CTR vs CPC?",
        "How do I launch this in Meta Ads Manager?"
      ]
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (queryText) => {
    const textToSend = (queryText || inputQuery).trim();
    if (!textToSend || isTyping) return;

    // Add user message
    const userMsg = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    try {
      const response = await askAICoach(textToSend, currentCampaign);
      const aiMsg = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: response.text,
        followUps: response.followUps || [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      console.error(e);
      showToast('Error connecting to coach engine', 'error');
    } finally {
      setIsTyping(false);
    }
  };

  const handleCopyMessage = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showToast('Coach answer copied!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'ai',
        text: `Conversation restarted! Ask me anything about budgeting, audience targeting, or ad creatives for **${currentCampaign?.businessName}**.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        followUps: [
          "Why did AI choose Leads?",
          "Is ₹500/day enough budget?",
          "What is CTR vs CPC?"
        ]
      }
    ]);
  };

  // Small, safe Markdown formatter for AI text. It intentionally supports only
  // bold, italic, and inline code used by the Coach UI; it never injects HTML.
  const renderInlineMarkdown = (value) => {
    const tokens = String(value || '').split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
    return tokens.map((token, index) => {
      if (token.startsWith('**') && token.endsWith('**')) {
        return <strong key={index} className="text-slate-900 font-bold">{token.slice(2, -2)}</strong>;
      }
      if (token.startsWith('*') && token.endsWith('*')) {
        return <em key={index} className="text-indigo-600 font-medium">{token.slice(1, -1)}</em>;
      }
      if (token.startsWith('`') && token.endsWith('`')) {
        return <code key={index} className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-indigo-700 font-mono text-[11px]">{token.slice(1, -1)}</code>;
      }
      return <React.Fragment key={index}>{token}</React.Fragment>;
    });
  };

  const formatText = (content) => {
    return String(content || '').split('\n\n').map((paragraph, pIdx) => {
      if (paragraph.includes('\n- ') || paragraph.startsWith('- ')) {
        const items = paragraph.split('\n- ').map(item => item.replace(/^- /, ''));
        return (
          <ul key={pIdx} className="space-y-1.5 my-2">
            {items.map((item, iIdx) => (
              <li key={iIdx} className="flex items-start gap-1.5 text-xs text-slate-700">
                <span className="text-brand-cyan mt-0.5">•</span>
                <span>{renderInlineMarkdown(item)}</span>
              </li>
            ))}
          </ul>
        );
      }

      return (
        <p key={pIdx} className="text-xs text-slate-700 leading-relaxed mb-2">
          {renderInlineMarkdown(paragraph)}
        </p>
      );
    });
  };

  return (
    <div className={`flex flex-col h-full bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden ${isFloating ? '' : 'min-h-[580px]'}`}>
      
      {/* Chat Header */}
      <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-violet-600 p-0.5 shadow-sm">
            <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-indigo-600" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-slate-900">AdPilot AI Coach</h3>
              <Badge variant="cyan" size="xs">Live AI</Badge>
            </div>
            <p className="text-[11px] text-slate-500">
              Context: <strong className="text-slate-900">{currentCampaign?.businessName}</strong> ({currentCampaign?.objective?.name || 'LEADS'})
            </p>
          </div>
        </div>

        <button
          onClick={handleResetChat}
          className="p-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 transition-colors shadow-sm"
          title="Restart Conversation"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Suggested Prompt Chips */}
      <div className="p-3 bg-slate-50/50 border-b border-slate-200 overflow-x-auto flex gap-1.5 scrollbar-none">
        {coachInitialPrompts.slice(0, 4).map((item, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(item.query)}
            className="px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-[11px] font-semibold text-slate-700 hover:text-indigo-700 whitespace-nowrap transition-all shrink-0 flex items-center gap-1 shadow-sm"
          >
            <Sparkles className="w-3 h-3 text-indigo-600" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/30">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {/* AI Avatar */}
            {msg.sender === 'ai' && (
              <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5">
                <Bot className="w-4 h-4" />
              </div>
            )}

            {/* Bubble */}
            <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-3.5 text-xs shadow-sm relative group ${
              msg.sender === 'user'
                ? 'bg-indigo-600 text-white font-medium rounded-br-none'
                : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'
            }`}>
              
              {/* Message Content */}
              <div>{msg.sender === 'ai' ? formatText(msg.text) : msg.text}</div>

              {/* Timestamp & Copy Button */}
              <div className={`flex items-center justify-between text-[10px] mt-2 pt-1.5 border-t ${
                msg.sender === 'user' ? 'border-indigo-500 text-indigo-100' : 'border-slate-100 text-slate-400'
              }`}>
                <span>{msg.timestamp}</span>

                {msg.sender === 'ai' && (
                  <button
                    onClick={() => handleCopyMessage(msg.id, msg.text)}
                    className="text-slate-400 hover:text-slate-700 p-0.5 rounded"
                    title="Copy response"
                  >
                    {copiedId === msg.id ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                )}
              </div>

              {/* Follow-up suggestion chips */}
              {msg.followUps && msg.followUps.length > 0 && (
                <div className="mt-3 pt-2 border-t border-slate-100 space-y-1.5">
                  <span className="text-[10px] font-bold text-indigo-700 flex items-center gap-1">
                    <Lightbulb className="w-3 h-3 text-indigo-600" />
                    <span>Suggested Next Questions:</span>
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {msg.followUps.map((fu, fIdx) => (
                      <button
                        key={fIdx}
                        onClick={() => handleSendMessage(fu)}
                        className="text-[10px] px-2 py-0.5 rounded bg-slate-50 hover:bg-indigo-50 border border-slate-200 text-slate-700 hover:text-indigo-700 transition-colors font-medium"
                      >
                        {fu}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Avatar */}
            {msg.sender === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700 shrink-0 mt-0.5">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white p-3 rounded-2xl rounded-bl-none border border-slate-200 shadow-sm flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-violet-600 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-sky-500 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
      >
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder={`Ask anything about ${currentCampaign?.businessName || 'your campaign'}...`}
          className="flex-1 bg-white text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
        />
        <Button
          type="submit"
          variant="gradient"
          size="sm"
          disabled={!inputQuery.trim() || isTyping}
          icon={Send}
        >
          Send
        </Button>
      </form>
    </div>
  );
}
