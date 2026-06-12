import React, { useState } from "react";
import { SocialDraft } from "../types";
import { Sparkles, Copy, Check, Info, RefreshCw, Send, AlertCircle, Heart, MessageCircle, Share2, ThumbsUp, SendHorizontal, MoreHorizontal, Bookmark } from "lucide-react";

interface SocialCopyCreatorProps {
  draft: SocialDraft | null;
  loading: boolean;
  error: string | null;
  onGenerate: (inputs: {
    channel: string;
    topic: string;
    tone: string;
    brandContext?: string;
    targetAudience?: string;
  }) => void;
  brandContextDefault?: string;
  targetAudienceDefault?: string;
}

const PLATFORMS = [
  { id: "Instagram", name: "Instagram", accent: "bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white" },
  { id: "LinkedIn", name: "LinkedIn", accent: "bg-blue-600 text-white" },
  { id: "TikTok", name: "TikTok", accent: "bg-stone-900 border border-teal-400 text-white" },
  { id: "Facebook", name: "Facebook", accent: "bg-blue-700 text-white" }
];

const TONES = [
  "Professional & authoritative",
  "Scroll-stopping & bold",
  "Playful & witty",
  "Educational & structured",
  "Urgent & high-converting"
];

// Simple mock branding info
const USER_ACCOUNTS: Record<string, { handle: string; name: string; avatar: string }> = {
  Instagram: { handle: "growthstream.digital", name: "GrowthStream Digital", avatar: "🤖" },
  LinkedIn: { handle: "growthstream-digital", name: "GrowthStream Digital", avatar: "💼" },
  TikTok: { handle: "@growthstream.digital", name: "GrowthStream Digital", avatar: "⚡" },
  Facebook: { handle: "growthstream.digital", name: "GrowthStream Digital", avatar: "🏢" }
};

export default function SocialCopyCreator({
  draft,
  loading,
  error,
  onGenerate,
  brandContextDefault = "",
  targetAudienceDefault = ""
}: SocialCopyCreatorProps) {
  const [channel, setChannel] = useState("Instagram");
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Scroll-stopping & bold");
  const [brandContext, setBrandContext] = useState(brandContextDefault);
  const [targetAudience, setTargetAudience] = useState(targetAudienceDefault);
  const [copied, setCopied] = useState(false);

  // Sync default when briefs change
  React.useEffect(() => {
    if (brandContextDefault) setBrandContext(brandContextDefault);
    if (targetAudienceDefault) setTargetAudience(targetAudienceDefault);
  }, [brandContextDefault, targetAudienceDefault]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    onGenerate({
      channel,
      topic,
      tone,
      brandContext: brandContext || "Premium growth startup",
      targetAudience: targetAudience || "High value digital consumers"
    });
  };

  const copyToClipboard = () => {
    if (!draft) return;
    const cleanHashtags = draft.hashtags.map(t => t.startsWith("#") ? t : `#${t}`).join(" ");
    const fullText = `${draft.text}\n\n${cleanHashtags}\n\nCTA: ${draft.suggestedCTA}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentAccount = USER_ACCOUNTS[channel] || { handle: "brand", name: "My Brand", avatar: "✨" };

  return (
    <div id="social-creator-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Input Panel */}
      <div id="copy-form-panel" className="lg:col-span-5 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-5">
        <div>
          <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            AI Interactive Copywriter
          </h2>
          <p className="text-xs text-white/50 mt-1">
            Produce targeted ad copy and simulated mocks with native layout parameters.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Channel selector */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Target Network</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1">
              {PLATFORMS.map((plat) => {
                const active = channel === plat.id;
                return (
                  <button
                    key={plat.id}
                    type="button"
                    onClick={() => setChannel(plat.id)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-bold border text-center transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      active
                        ? "bg-gradient-to-r from-cyan-500/25 to-purple-500/25 text-cyan-300 border-cyan-400 shadow-xl"
                        : "bg-white/2 hover:bg-white/5 text-white/75 border-white/10"
                    }`}
                  >
                    <span>{plat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Core Concept / Value proposition */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Post Topic or Big Idea</label>
            <textarea
              required
              rows={3}
              placeholder="What are we promoting? e.g., 'Free 7-day marketing trial' or '3 mistakes founders make with email lists'"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/25 focus:border-cyan-400 transition-all text-sm resize-none font-medium"
            />
          </div>

          {/* Persuasive Tone choice */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Tone & Call to Action</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-4 py-3 bg-[#0d0d15] border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/25 focus:border-cyan-400 transition-all text-sm appearance-none cursor-pointer font-medium"
            >
              {TONES.map((t) => (
                <option key={t} value={t} className="bg-[#0d0d15] text-white">{t}</option>
              ))}
            </select>
          </div>

          {/* Advanced Brand Context syncing */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Brand Context</label>
              {brandContextDefault && (
                <span className="text-[9px] text-[#22d3ee] font-mono tracking-widest uppercase bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/25">Synced</span>
              )}
            </div>
            <input
              type="text"
              placeholder="e.g. A premium clean skincare line for sensitive skin"
              value={brandContext}
              onChange={(e) => setBrandContext(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/25 focus:border-cyan-400 transition-all text-xs font-medium"
            />
          </div>

          {/* Target audience */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Post Target Persona</label>
            <input
              type="text"
              placeholder="e.g. Busy career moms, or tech startup marketing managers"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/25 focus:border-cyan-400 transition-all text-xs font-medium"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !topic.trim()}
            className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 disabled:opacity-40 text-black font-extrabold rounded-xl transition-all shadow-xl cursor-pointer text-sm mt-1"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 stroke-black fill-none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                <span className="text-black">Drafting Copy Hooks & Visuals...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-black" />
                <span className="text-black">Generate & Simulate Post</span>
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="p-3 bg-rose-500/15 border border-rose-500/30 rounded-xl text-rose-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {draft && (
          <div className="bg-white/2 p-4 border border-white/5 rounded-2xl flex flex-col gap-3">
            <div className="flex items-center gap-1.5 text-cyan-300 text-[10px] font-bold uppercase tracking-wider font-mono">
              <Info className="w-3.5 h-3.5 text-cyan-400" />
              Copywriting Strategy Tip
            </div>
            <p className="text-xs text-white/70 leading-relaxed italic">{draft.tipsForChannel}</p>
          </div>
        )}
      </div>

      {/* Right Interaction/Simulated Feed Panel */}
      <div id="simulated-feed-panel" className="lg:col-span-7 flex flex-col gap-6">
        {!draft && !loading ? (
          <div className="h-full flex flex-col items-center justify-center text-center bg-white/5 border border-dashed border-white/15 rounded-2xl p-12 min-h-[500px]">
            <div className="w-16 h-16 bg-gradient-to-tr from-cyan-500/10 to-purple-500/10 rounded-2xl flex items-center justify-center text-cyan-400 mb-4 border border-cyan-500/20">
              <Send className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Live Mock Feed Simulator</h3>
            <p className="text-xs text-white/50 max-w-sm mt-2">
              Generate ad copy on the left to see what it will look like inside a live, platform-native interactive mockup card representation.
            </p>
          </div>
        ) : loading ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-5 animate-pulse min-h-[500px] justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-full"></div>
              <div className="space-y-2 flex-1">
                <div className="h-3 bg-white/20 rounded w-1/3"></div>
                <div className="h-3 bg-white/10 rounded w-1/5"></div>
              </div>
            </div>
            <div className="h-44 bg-white/5 rounded-xl w-full"></div>
            <div className="space-y-2">
              <div className="h-3.5 bg-white/10 rounded w-5/6"></div>
              <div className="h-3.5 bg-white/10 rounded w-full"></div>
              <div className="h-3.5 bg-white/5 rounded w-2/3"></div>
            </div>
          </div>
        ) : (
          draft && (
            <div className="flex flex-col gap-6">
              {/* Header Actions */}
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-widest">
                  Live Preview: {channel} format
                </span>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-300 text-xs font-semibold rounded-lg border border-cyan-400/30 transition-all cursor-pointer font-mono"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Content & Tags
                    </>
                  )}
                </button>
              </div>

              {/* LIVE SOCIAL POST RENDERING BLOCK */}
              <div id="social-mockup-wrapper" className="flex justify-center w-full">
                {/* 1. INSTAGRAM PREMIUM POST */}
                {channel === "Instagram" && (
                  <div className="w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
                    {/* User bar */}
                    <div className="px-3.5 py-3 flex items-center justify-between border-b border-white/10 bg-white/2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-sm ring-1 ring-white/20 shadow-sm shrink-0">
                          {currentAccount.avatar}
                        </span>
                        <div className="flex flex-col text-left">
                          <span className="text-xs font-bold text-white leading-tight">
                            {currentAccount.handle}
                          </span>
                          <span className="text-[9px] text-[#22d3ee] font-mono leading-none mt-0.5">Sponsored</span>
                        </div>
                      </div>
                      <MoreHorizontal className="w-4 h-4 text-white/50 cursor-pointer" />
                    </div>

                    {/* Image Block with Gradient Title overlay */}
                    <div className="aspect-square bg-gradient-to-br from-[#0c0d1b] via-[#151939] to-[#04050a] flex flex-col justify-between p-6 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none"></div>
                      <span className="text-[9px] font-mono font-extrabold uppercase tracking-widest text-[#22d3ee] w-fit text-left">
                        {currentAccount.name}
                      </span>
                      <div className="flex flex-col gap-1 z-10 text-left">
                        <h2 className="text-xl sm:text-2xl font-black text-white leading-tight font-sans tracking-tight">
                          {draft.mockupTitle}
                        </h2>
                        <p className="text-xs sm:text-sm text-cyan-200 font-medium">
                          {draft.mockupSubtitle}
                        </p>
                      </div>
                      <div className="flex justify-between items-center z-10 pt-4 border-t border-white/10">
                        <span className="text-[10px] text-purple-300 font-bold lowercase tracking-wider font-mono">
                          #marketing #growth
                        </span>
                        <span className="px-3 py-1 bg-white/10 hover:bg-white/20 backdrop-blur-md text-[9px] text-white font-extrabold tracking-widest uppercase rounded-full border border-white/25 transition-all cursor-pointer">
                          Learn More
                        </span>
                      </div>
                    </div>

                    {/* Action Panel */}
                    <div className="px-3.5 py-3 flex justify-between items-center border-b border-white/10 bg-white/1">
                      <div className="flex items-center gap-4 text-white/70">
                        <Heart className="w-5 h-5 cursor-pointer text-white/40 hover:text-rose-500 hover:scale-110 active:scale-95 transition-all" />
                        <MessageCircle className="w-5 h-5 cursor-pointer" />
                        <Share2 className="w-5 h-5 cursor-pointer" />
                      </div>
                      <Bookmark className="w-5 h-5 text-white/40 cursor-pointer" />
                    </div>

                    {/* Caption block */}
                    <div className="px-3.5 py-3.5 flex flex-col gap-2.5 text-left bg-white/2">
                      <div className="text-xs text-white/80 leading-relaxed whitespace-pre-line font-normal">
                        <strong className="text-white mr-1.5">{currentAccount.handle}</strong> {draft.text}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {draft.hashtags.map(tg => (
                          <span key={tg} className="text-[11px] font-bold text-cyan-300">
                            {tg.startsWith("#") ? tg : `#${tg}`}
                          </span>
                        ))}
                      </div>
                      <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-lg text-[11px] text-cyan-300 font-bold flex items-center gap-1.5 mt-1">
                        <SendHorizontal className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
                        <span>Action: {draft.suggestedCTA}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. LINKEDIN PROFESSIONAL UPDATE */}
                {channel === "LinkedIn" && (
                  <div className="w-full bg-white/5 backdrop-blur-2xl border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col p-4 text-left">
                    {/* Author block */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <span className="w-11 h-11 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-xl shadow-sm shrink-0 font-bold text-cyan-400">
                          {currentAccount.avatar}
                        </span>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-white hover:text-cyan-300 hover:underline cursor-pointer">
                            {currentAccount.name}
                          </span>
                          <span className="text-[10px] text-white/50">Professional Platform Creator • Promoted</span>
                          <span className="text-[10px] text-white/40">1d • 🌐</span>
                        </div>
                      </div>
                      <MoreHorizontal className="w-5 h-5 text-white/50 cursor-pointer" />
                    </div>

                    {/* Feed Post Text Body */}
                    <div className="pt-3 pb-4 text-xs.5 text-white/80 leading-relaxed font-normal whitespace-pre-wrap">
                      {draft.text}
                      <div className="flex flex-wrap gap-1 mt-3">
                        {draft.hashtags.map(tg => (
                          <span key={tg} className="text-[11px] font-bold text-cyan-300 hover:underline cursor-pointer">
                            {tg.startsWith("#") ? tg : `#${tg}`}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Shared professional graphic mockup card preview layout */}
                    <div className="border border-white/10 rounded-xl overflow-hidden bg-white/2 hover:bg-white/5 cursor-pointer transition-all flex flex-col">
                      <div className="h-44 bg-gradient-to-br from-[#0a0d18] to-[#201535] flex flex-col justify-center p-6 relative">
                        <div className="text-[10px] font-mono uppercase font-bold tracking-widest text-cyan-400 mb-1">{currentAccount.name} PRO</div>
                        <h2 className="text-lg font-bold text-white tracking-tight leading-snug">{draft.mockupTitle}</h2>
                        <p className="text-xs text-white/60 mt-1">{draft.mockupSubtitle}</p>
                      </div>
                      <div className="p-3 border-t border-white/10 flex justify-between items-center bg-white/1">
                        <div className="flex flex-col truncate pr-4">
                          <span className="text-xs font-bold text-white truncate">{draft.suggestedCTA}</span>
                          <span className="text-[10px] text-cyan-400 font-mono truncate">growthstream.co.za</span>
                        </div>
                        <button className="px-4 py-1.5 border border-cyan-400 text-cyan-300 hover:bg-cyan-500/20 rounded-full font-bold text-[11px] shrink-0 transition-all">
                          Register
                        </button>
                      </div>
                    </div>

                    {/* Bottom Status panel */}
                    <div className="flex items-center justify-between text-[11px] text-white/40 pt-3 pb-2 border-b border-white/5">
                      <span className="flex items-center gap-1">
                        👍 💡 ❤️ 142 Likes
                      </span>
                      <span>8 comments • 3 shares</span>
                    </div>

                    {/* Footer Interactions */}
                    <div className="grid grid-cols-4 gap-1 text-[11.5px] font-semibold text-white/60 pl-1 pt-2.5">
                      <button className="flex items-center gap-1 py-1 hover:bg-white/5 rounded cursor-pointer justify-center hover:text-cyan-350">
                        <ThumbsUp className="w-4 h-4" /> <span>Like</span>
                      </button>
                      <button className="flex items-center gap-1 py-1 hover:bg-white/5 rounded cursor-pointer justify-center">
                        <MessageCircle className="w-4 h-4" /> <span>Comment</span>
                      </button>
                      <button className="flex items-center gap-1 py-1 hover:bg-white/5 rounded cursor-pointer justify-center">
                        <Share2 className="w-4 h-4" /> <span>Share</span>
                      </button>
                      <button className="flex items-center gap-1 py-1 hover:bg-white/5 rounded cursor-pointer justify-center">
                        <SendHorizontal className="w-4 h-4" /> <span>Send</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* 3. TIKTOK MOBILE PLAYER CONCEPT */}
                {channel === "TikTok" && (
                  <div className="w-full max-w-sm bg-black border border-stone-850 rounded-3xl overflow-hidden shadow-2xl h-[540px] flex relative font-sans text-white">
                    {/* Status panel */}
                    <div className="absolute top-0 inset-x-0 p-4 flex justify-between items-center z-20 text-[11px] font-bold text-white/80 bg-gradient-to-b from-black/60 to-transparent">
                      <span>9:41</span>
                      <div className="flex gap-4">
                        <span className="border-b-2 border-white pb-0.5">Following</span>
                        <span className="text-white/40">For You</span>
                      </div>
                      <span>⚡</span>
                    </div>

                    {/* Dark full vertical backdrop visual theme card representation */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-stone-950 via-[#101335] to-stone-900 flex flex-col justify-center items-center p-8 text-center select-none">
                      <div className="absolute top-28 w-16 h-16 rounded-full border border-teal-500/20 bg-teal-500/5 flex items-center justify-center animate-bounce text-2xl">
                        🎬
                      </div>
                      <div className="z-10 mt-12">
                        <span className="text-[9px] px-2 py-0.5 bg-rose-500 text-white tracking-widest font-extrabold uppercase rounded mb-2 inline-block">Trending</span>
                        <h2 className="text-xl font-extrabold tracking-tight leading-snug">{draft.mockupTitle}</h2>
                        <p className="text-xs text-white/60 mt-1 max-w-[220px] mx-auto">{draft.mockupSubtitle}</p>
                      </div>
                    </div>

                    {/* Right vertical action float overlay keys */}
                    <div className="absolute right-4 bottom-20 flex flex-col gap-5 items-center z-20 text-center">
                      <div className="relative">
                        <span className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-lg">🤖</span>
                        <span className="absolute -bottom-1 left-3.5 w-4.5 h-4.5 rounded-full bg-rose-500 text-[10px] font-black text-white flex items-center justify-center">+</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5 cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-stone-900/60 backdrop-blur-md flex items-center justify-center hover:bg-stone-800/80">
                          <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                        </div>
                        <span className="text-[10px] p-0.5 font-semibold">14.1K</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5 cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-stone-900/60 backdrop-blur-md flex items-center justify-center hover:bg-stone-800/80 font-bold">
                          <MessageCircle className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-[10px] p-0.5 font-semibold">284</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5 cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-stone-900/60 backdrop-blur-md flex items-center justify-center hover:bg-stone-800/80">
                          <Share2 className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-[10px] p-0.5 font-semibold">89</span>
                      </div>
                    </div>

                    {/* Bottom overlay copy description keys */}
                    <div className="absolute bottom-4 inset-x-0 px-4 pt-12 z-20 flex flex-col gap-1.5 bg-gradient-to-t from-black via-black/80 to-transparent text-left">
                      <span className="text-xs font-bold font-sans">
                        {currentAccount.handle} <span className="text-[11px] text-[#22d3ee] font-mono">• ad 👑</span>
                      </span>
                      <p className="text-[11px] text-white/90 leading-relaxed font-normal truncate max-w-[260px]">
                        {draft.text}
                      </p>
                      <div className="flex gap-1.5 flex-wrap">
                        {draft.hashtags.map(tg => (
                          <span key={tg} className="text-[10.5px] font-bold text-teal-300">
                            {tg.startsWith("#") ? tg : `#${tg}`}
                          </span>
                        ))}
                      </div>
                      {/* Interactive anchor overlay */}
                      <div className="mt-2.5 p-2 bg-gradient-to-r from-teal-500 to-indigo-500 rounded-lg flex items-center justify-between text-[11px] font-bold">
                        <span className="flex items-center gap-1 text-white">
                          🔥 Promo: {draft.suggestedCTA}
                        </span>
                        <span className="px-2.5 py-1 bg-white text-black uppercase tracking-wider rounded text-[9px] font-black">Join</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. FACEBOOK MARKETING BANNER */}
                {channel === "Facebook" && (
                  <div className="w-full bg-white/5 backdrop-blur-2xl border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col text-white text-left">
                    <div className="p-4 pb-3 flex flex-col gap-3 bg-white/2">
                      {/* Author Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="w-9 h-9 rounded-full bg-cyan-500 text-black text-base flex items-center justify-center font-bold">
                            🏢
                          </span>
                          <div className="flex flex-col">
                            <span className="text-xs font-bold text-white hover:underline cursor-pointer">
                              {currentAccount.name}
                            </span>
                            <span className="text-[10px] text-white/50 flex items-center gap-1 font-semibold">
                              Sponsored • Paid ad • 🌐
                            </span>
                          </div>
                        </div>
                        <MoreHorizontal className="w-4 h-4 text-white/50 cursor-pointer" />
                      </div>

                      {/* Post copy block */}
                      <p className="text-xs.5 leading-relaxed text-white/80">
                        {draft.text}
                        <span className="flex flex-wrap gap-1 mt-2 font-bold text-cyan-300">
                          {draft.hashtags.map(t => (t.startsWith("#") ? t : `#${t}`)).join(" ")}
                        </span>
                      </p>
                    </div>

                    {/* Interactive horizontal layout graphic card representation */}
                    <div className="border-t border-b border-white/10 bg-gradient-to-tr from-[#05060b] to-[#1e1530] h-44 flex flex-col justify-between p-5 relative overflow-hidden text-white cursor-pointer hover:opacity-95 transition-all">
                      <span className="text-[9px] font-mono font-extrabold uppercase tracking-wide px-2 py-0.5 bg-cyan-505 bg-cyan-500 text-black rounded w-fit">Featured Ad</span>
                      <div className="flex flex-col gap-0.5">
                        <h2 className="text-lg font-bold leading-tight">{draft.mockupTitle}</h2>
                        <p className="text-xs text-white/60">{draft.mockupSubtitle}</p>
                      </div>
                      <span className="text-[10px] text-cyan-400 font-mono">growthstream.co.za/solutions</span>
                    </div>

                    {/* Sponsored CTAs panel */}
                    <div className="px-4 py-3 border-b border-white/10 flex justify-between items-center bg-white/1">
                      <div className="flex flex-col truncate pr-4">
                        <span className="text-[10px] text-white/40 uppercase font-black leading-none font-mono tracking-widest">GrowthStream Digital</span>
                        <span className="text-xs font-bold text-white mt-1 truncate">{draft.suggestedCTA}</span>
                      </div>
                      <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-md font-bold text-xs text-white transition-all shrink-0 cursor-pointer">
                        Send Message
                      </button>
                    </div>

                    {/* Share Reactions bar */}
                    <div className="px-4 py-2 text-[11px] text-white/40 flex justify-between items-center border-b border-white/5 bg-white/1 leading-none">
                      <span className="flex items-center gap-1">
                        👍❤️💡 214 Likes
                      </span>
                      <span>48 Comments • 9 Shares</span>
                    </div>

                    {/* Action Feed Interaction */}
                    <div className="grid grid-cols-3 py-1.5 text-[11.5px] font-bold text-white/60 bg-white/2">
                      <button className="flex items-center gap-1 py-1.5 hover:bg-white/5 rounded justify-center cursor-pointer">
                        👍 <span>Like</span>
                      </button>
                      <button className="flex items-center gap-1 py-1.5 hover:bg-white/5 rounded justify-center cursor-pointer">
                        💬 <span>Comment</span>
                      </button>
                      <button className="flex items-center gap-1 py-1.5 hover:bg-white/5 rounded justify-center cursor-pointer">
                        ↪️ <span>Share</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Design Prompt & Guidelines Panel */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-4 text-left">
                <h4 className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">
                  Creative Assets Guide
                </h4>
                <div className="bg-white/2 border border-white/5 rounded-xl p-4 flex flex-col gap-2">
                  <span className="text-xs font-bold text-cyan-300 font-mono">Art Direction / Image Generation Prompt:</span>
                  <p className="text-xs text-white/80 leading-relaxed font-mono bg-black/40 p-3 border border-white/10 rounded-lg">
                    {draft.visualDescription}
                  </p>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
