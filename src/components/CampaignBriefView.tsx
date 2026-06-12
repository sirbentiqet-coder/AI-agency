import React, { useState } from "react";
import { CampaignBrief } from "../types";
import { Sparkles, Calendar, Target, DollarSign, Award, ArrowRight, UserCheck, CheckCircle2, ChevronRight, HelpCircle } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

interface CampaignBriefViewProps {
  brief: CampaignBrief | null;
  loading: boolean;
  error: string | null;
  onGenerate: (inputs: {
    brandName: string;
    brandGoal: string;
    targetAudience: string;
    tone: string;
    industry: string;
    channels: string[];
  }) => void;
}

const BRAND_TONES = [
  { id: "Bold & Disruptive", name: "Bold & Disruptive", desc: "For challengers wanting to make a splash" },
  { id: "Warm & Relatable", name: "Warm & Relatable", desc: "Friendly, human-centric, community focused" },
  { id: "Premium & Elegant", name: "Premium & Elegant", desc: "High-end, sophisticated, minimalist" },
  { id: "Educational & Helpful", name: "Educational & Helpful", desc: "Expert, analytical, value-first guide" },
  { id: "Witty & Entertaining", name: "Witty & Entertaining", desc: "Humorous, meme-friendly, highly viral" }
];

const INDUSTRIES = [
  "SaaS & Tech",
  "E-commerce & Retail",
  "Health & Wellness",
  "Professional Services",
  "Real Estate",
  "Creator/Personal Brand",
  "Food & Beverage",
  "Other"
];

const PLATFORMS = ["LinkedIn", "Instagram", "Facebook", "TikTok", "YouTube", "Google Search Ads"];

const BUDGET_COLORS = ["#22d3ee", "#a855f7", "#e11d48", "#3b82f6", "#10b981", "#f59e0b"];

export default function CampaignBriefView({ brief, loading, error, onGenerate }: CampaignBriefViewProps) {
  const [brandName, setBrandName] = useState("");
  const [brandGoal, setBrandGoal] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [tone, setTone] = useState("Bold & Disruptive");
  const [industry, setIndustry] = useState("SaaS & Tech");
  const [selectedChannels, setSelectedChannels] = useState<string[]>(["Instagram", "TikTok"]);

  const toggleChannel = (ch: string) => {
    setSelectedChannels(prev =>
      prev.includes(ch) ? prev.filter(c => c !== ch) : [...prev, ch]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim() || !brandGoal.trim()) return;
    onGenerate({
      brandName,
      brandGoal,
      targetAudience: targetAudience || "General digital consumers",
      tone,
      industry,
      channels: selectedChannels,
    });
  };

  const chartData = brief?.suggestedBudget.map((b) => ({
    name: b.channel,
    value: b.percentage,
    reasoning: b.reasoning
  })) || [];

  return (
    <div id="campaign-brief-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Input Sidebar */}
      <div id="brief-form-panel" className="lg:col-span-4 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-6">
        <div>
          <h2 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
            AI Strategy Room
          </h2>
          <p className="text-xs text-white/50 mt-1">Brief your virtual agency to design an omni-channel blueprint.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Brand Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Brand/Offer Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Acme Tech or Organic Glow"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/25 focus:border-cyan-400 transition-all text-sm font-medium"
            />
          </div>

          {/* Industry Selection */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Industry Category</label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full px-4 py-3 bg-[#0d0d15] border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/25 focus:border-cyan-400 transition-all text-sm appearance-none cursor-pointer"
            >
              {INDUSTRIES.map((ind) => (
                <option key={ind} value={ind} className="bg-[#0d0d15] text-white">{ind}</option>
              ))}
            </select>
          </div>

          {/* Core Campaign Goal */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Primary Campaign Goal</label>
            <input
              type="text"
              required
              placeholder="e.g. Launch a new product, or double demo requests"
              value={brandGoal}
              onChange={(e) => setBrandGoal(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/25 focus:border-cyan-400 transition-all text-sm font-medium"
            />
          </div>

          {/* Target Audience */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Target Audience Overview</label>
            <textarea
              rows={2}
              placeholder="e.g. Marketing directors in midsized companies"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/25 focus:border-cyan-400 transition-all text-sm resize-none font-medium"
            />
          </div>

          {/* Channel Selection */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Distribution Channels</label>
            <div className="grid grid-cols-2 gap-2 mt-1">
              {PLATFORMS.map((ch) => {
                const active = selectedChannels.includes(ch);
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => toggleChannel(ch)}
                    className={`px-3 py-2 text-left rounded-xl text-xs font-bold border transition-all ${
                      active
                        ? "bg-cyan-500/20 text-cyan-200 border-cyan-400 shadow-lg shadow-cyan-500/10"
                        : "bg-white/2 hover:bg-white/5 text-white/70 border-white/10"
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tone & Style selection */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Brand Personality</label>
            <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pr-1">
              {BRAND_TONES.map((t) => {
                const selected = tone === t.id;
                return (
                  <label
                    key={t.id}
                    onClick={() => setTone(t.id)}
                    className={`flex flex-col p-2.5 rounded-xl border cursor-pointer text-left transition-all ${
                      selected
                        ? "bg-gradient-to-r from-purple-900/40 to-blue-900/40 border-purple-500 text-white shadow-xl"
                        : "bg-white/2 hover:bg-white/5 border-white/10 text-white/80"
                    }`}
                  >
                    <span className="text-xs font-bold">{t.name}</span>
                    <span className={`text-[10px] mt-0.5 ${selected ? "text-purple-200" : "text-white/40"}`}>
                      {t.desc}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !brandName.trim() || !brandGoal.trim()}
            className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 disabled:opacity-40 text-black font-extrabold rounded-xl transition-all shadow-xl cursor-pointer text-sm mt-3"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-black" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                <span className="text-black">Modeling Strategy...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-black" />
                <span className="text-black">Generate Campaign Brief</span>
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="p-3 bg-rose-500/15 border border-rose-500/30 rounded-xl text-rose-200 text-xs font-mono">
            {error}
          </div>
        )}
      </div>

      {/* Right Strategy Output Board */}
      <div id="brief-result-panel" className="lg:col-span-8">
        {!brief && !loading ? (
          <div className="h-full flex flex-col items-center justify-center text-center bg-white/5 border border-dashed border-white/15 rounded-2xl p-12 min-h-[500px] backdrop-blur-2xl">
            <div className="w-16 h-16 bg-gradient-to-tr from-cyan-500/10 to-purple-500/10 rounded-2xl flex items-center justify-center text-cyan-400 border border-cyan-500/20 mb-4 shadow-xl">
              <Award className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-black tracking-tight">Your AI Strategy Hub</h3>
            <p className="text-sm text-white/50 max-w-md mt-2">
              Fill out the details in the Creative Strategy panel and unleash our virtual agency team to construct a premium multi-channel campaign plan.
            </p>
          </div>
        ) : loading ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl flex flex-col gap-6 animate-pulse min-h-[500px] justify-between backdrop-blur-2xl">
            <div className="space-y-4">
              <div className="h-4 bg-white/10 rounded-md w-1/4"></div>
              <div className="h-8 bg-white/10 rounded-md w-3/4"></div>
              <div className="h-16 bg-white/10 rounded-md w-full"></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-24 bg-white/5 rounded-xl"></div>
              <div className="h-24 bg-white/5 rounded-xl"></div>
            </div>
            <div className="space-y-3">
              <div className="h-4 bg-white/10 rounded-md w-5/6"></div>
              <div className="h-4 bg-white/10 rounded-md w-4/6"></div>
            </div>
          </div>
        ) : (
          brief && (
            <div className="flex flex-col gap-8">
              {/* Executive Concept */}
              <div className="bg-gradient-to-r from-[#0d0a1b] via-[#050b24] to-[#12081c] border border-white/20 rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 text-[#22d3ee]/5 pointer-events-none">
                  <Award className="w-32 h-32" />
                </div>
                <div className="relative z-10 flex flex-col gap-3">
                  <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold tracking-wider uppercase rounded-full w-fit">
                    Campaign Blueprint
                  </span>
                  <h1 className="text-3xl font-black tracking-tight text-white">{brief.campaignTitle}</h1>
                  <p className="text-white/80 leading-relaxed text-sm max-w-2xl mt-1">
                    {brief.summary}
                  </p>
                </div>
                {/* Bottom aesthetics slider line */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-purple-600"></div>
              </div>

              {/* Grid: Creative directions & Target Personas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Creative Directions */}
                <div className="bg-[#050508]/40 backdrop-blur-2xl border border-white/10 p-6 rounded-2xl shadow-2xl flex flex-col gap-4">
                  <h3 className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400 text-xs flex items-center gap-2 tracking-widest uppercase font-mono">
                    <Target className="w-4 h-4 text-cyan-400" />
                    Creative Direction Hooks
                  </h3>
                  <div className="flex flex-col gap-3">
                    {brief.creativeDirection.map((direction, idx) => (
                      <div key={idx} className="flex gap-3 items-start bg-white/2 border border-white/5 p-3 rounded-xl hover:border-white/10 transition-all">
                        <span className="w-6 h-6 flex items-center justify-center bg-gradient-to-tr from-cyan-500 to-purple-500 text-black rounded-lg text-xs font-bold shrink-0">
                          {idx + 1}
                        </span>
                        <p className="text-xs text-white/85 leading-relaxed font-medium">{direction}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Target Personas */}
                <div className="bg-[#050508]/40 backdrop-blur-2xl border border-white/10 p-6 rounded-2xl shadow-2xl flex flex-col gap-4">
                  <h3 className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-300 text-xs flex items-center gap-2 tracking-widest uppercase font-mono">
                    <UserCheck className="w-4 h-4 text-emerald-400" />
                    Ideal Buyer Personas
                  </h3>
                  <div className="flex flex-col gap-3">
                    {brief.targetPersonas.map((p, idx) => (
                      <div key={idx} className="p-3 border border-white/5 rounded-xl hover:border-cyan-400/30 transition-all flex flex-col gap-1.5 bg-white/2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-bold text-white">{p.name}</span>
                          <span className="text-[9px] font-mono px-2 py-0.5 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-full font-semibold">
                            {p.demographics}
                          </span>
                        </div>
                        <p className="text-[10px] text-purple-300 font-semibold">{p.role}</p>
                        <p className="text-xs text-white/70">
                          <strong className="text-cyan-400">Goals:</strong> {p.goals}
                        </p>
                        <p className="text-xs text-white/70">
                          <strong className="text-purple-400">Pain Points:</strong> {p.painPoints}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recommended Channels Flow */}
              <div className="bg-[#050508]/40 backdrop-blur-2xl border border-white/10 p-6 rounded-2xl shadow-2xl flex flex-col gap-4">
                <h3 className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 text-xs tracking-widest uppercase flex items-center gap-2 font-mono">
                  <ArrowRight className="w-4 h-4 text-cyan-400" />
                  Channel Orchestration
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {brief.recommendedChannels.map((ch, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-white/5 hover:border-white/10 hover:shadow-2xl transition-all flex flex-col gap-2.5 bg-white/2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-300 px-2 py-1 bg-white/5 border border-white/10 rounded-lg">
                          {ch.channelName}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 bg-purple-500/15 text-purple-300 border border-purple-500/20 rounded-md font-semibold font-mono">
                          {ch.frequency} ({ch.recommendedFormat})
                        </span>
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed">
                        {ch.actionableIdea}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Budget Allocation and Timeline */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Budget Recharts */}
                <div className="md:col-span-5 bg-[#050508]/40 backdrop-blur-2xl border border-white/10 p-6 rounded-2xl shadow-2xl flex flex-col justify-between min-h-[340px]">
                  <div>
                    <h3 className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-pink-300 text-xs tracking-widest uppercase flex items-center gap-2 mb-1 font-mono">
                      <DollarSign className="w-4 h-4 text-cyan-400" />
                      Suggested Media Spend
                    </h3>
                    <p className="text-[10px] text-white/50">Targeted allocation calculated across your channels</p>
                  </div>

                  <div className="h-44 relative my-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={chartData}
                          innerRadius={45}
                          outerRadius={65}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={BUDGET_COLORS[index % BUDGET_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{ background: "#050508", opacity: 0.95, borderRadius: "12px", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", fontSize: "11px" }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider font-mono">Spend</span>
                      <span className="text-sm font-black text-[#22d3ee]">Optimized</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    {chartData.map((itm, index) => (
                      <div key={itm.name} className="flex items-center gap-1.5 truncate">
                        <span className="w-2.5 h-2.5 rounded shrink-0" style={{ backgroundColor: BUDGET_COLORS[index % BUDGET_COLORS.length] }}></span>
                        <span className="font-medium text-white/70 truncate">{itm.name}</span>
                        <span className="font-bold text-white shrink-0">{itm.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Week Checklist Timeline */}
                <div className="md:col-span-7 bg-[#050508]/40 backdrop-blur-2xl border border-white/10 p-6 rounded-2xl shadow-2xl flex flex-col gap-4">
                  <h3 className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-amber-300 text-xs tracking-widest uppercase flex items-center gap-2 font-mono">
                    <Calendar className="w-4 h-4 text-amber-400" />
                    Agency Launch Roadmap
                  </h3>
                  <div className="flex flex-col gap-3.5 max-h-[300px] overflow-y-auto pr-1">
                    {brief.timelineWeeks.map((wk, idx) => (
                      <div key={idx} className="flex gap-4 items-start pb-3 border-b border-white/5 last:border-none last:pb-0">
                        <div className="flex flex-col items-center">
                          <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-950 to-amber-950 border border-amber-500/30 text-amber-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                            W{wk.weekNumber}
                          </span>
                          <span className="w-0.5 h-10 bg-white/5 last:hidden"></span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-xs font-bold text-white">{wk.focusName}</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {wk.deliverables.map((del, dIdx) => (
                              <span key={dIdx} className="text-[10px] px-2 py-0.5 bg-white/2 hover:bg-white/5 border border-white/5 text-white/70 rounded-md font-medium">
                                ✓ {del}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
