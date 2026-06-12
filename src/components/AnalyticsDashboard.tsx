import React from "react";
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";
import { TrendingUp, Award, Share2, DollarSign, Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import { CampaignBrief, ScheduledPost } from "../types";

interface AnalyticsDashboardProps {
  activeBrief: CampaignBrief | null;
  scheduledPosts: ScheduledPost[];
}

const DEFAULT_LINE_DATA = [
  { month: "Jan", reach: 12000, conversionRate: 1.2, costPerAcquisition: 810 },
  { month: "Feb", reach: 18000, conversionRate: 1.5, costPerAcquisition: 720 },
  { month: "Mar", reach: 24000, conversionRate: 1.8, costPerAcquisition: 684 },
  { month: "Apr", reach: 35000, conversionRate: 2.1, costPerAcquisition: 612 },
  { month: "May", reach: 48000, conversionRate: 2.5, costPerAcquisition: 576 },
  { month: "Jun", reach: 60000, conversionRate: 2.9, costPerAcquisition: 522 }
];

export default function AnalyticsDashboard({ activeBrief, scheduledPosts }: AnalyticsDashboardProps) {
  // Generate realistic analytics based on active campaign parameters
  const getSimulatedData = () => {
    if (!activeBrief) return DEFAULT_LINE_DATA;

    // Influence metrics with brand values
    const seed = activeBrief.campaignTitle.length;
    return DEFAULT_LINE_DATA.map((d, index) => {
      const modifier = 1 + (seed % 5) * 0.12 * (index + 1) * 0.4;
      return {
        ...d,
        reach: Math.round(d.reach * modifier),
        conversionRate: parseFloat((d.conversionRate * (1 + modifier * 0.1)).toFixed(2)),
        costPerAcquisition: Math.max(200, Math.round(d.costPerAcquisition / (1 + modifier * 0.05)))
      };
    });
  };

  const simulatedData = getSimulatedData();

  // Highlight KPIs
  const totalSpendManaged = activeBrief 
    ? activeBrief.suggestedBudget.reduce((acc, curr) => acc + (curr.percentage * 2700), 0) // simulated spend factor scaled for ZAR
    : 0;

  const kpis = [
    {
      label: "Simulated Brand Impressions",
      value: activeBrief ? (simulatedData[simulatedData.length - 1].reach * 4.5).toLocaleString() : "94,200",
      change: "+42% lift",
      desc: "Based on multi-channel campaign parameters",
      icon: <Share2 className="w-5 h-5 text-cyan-300" />
    },
    {
      label: "Projected Conversion Rate",
      value: activeBrief ? `${simulatedData[simulatedData.length - 1].conversionRate}%` : "1.8%",
      change: activeBrief ? "+0.9% lift" : "+0.4% lift",
      desc: "Optimized copywriting & target search alignment",
      icon: <TrendingUp className="w-5 h-5 text-emerald-300" />
    },
    {
      label: "Estimated CPA Acquisition",
      value: activeBrief ? `R ${simulatedData[simulatedData.length - 1].costPerAcquisition}` : "R 684",
      change: "-18% cost decrease",
      desc: "Lower spend wastage via active negative lists",
      icon: <DollarSign className="w-5 h-5 text-rose-300" />
    },
    {
      label: "Total Simulated Media Budget",
      value: activeBrief ? `R ${totalSpendManaged.toLocaleString()}` : "R 270,000",
      change: `${activeBrief ? activeBrief.suggestedBudget.length : 6} Channels`,
      desc: "Allocated across targeted demographic groups",
      icon: <Award className="w-5 h-5 text-amber-300" />
    }
  ];

  return (
    <div id="analytics-section" className="flex flex-col gap-8 text-left">
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col justify-between hover:border-cyan-400/30 transition-all">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono font-bold text-white/40 tracking-wider uppercase leading-none">{kpi.label}</span>
              <span className="p-2.5 bg-white/5 border border-white/10 rounded-xl">{kpi.icon}</span>
            </div>
            <div className="mt-4">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-white tracking-tight">{kpi.value}</span>
                <span className="text-[10px] font-mono font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">{kpi.change}</span>
              </div>
              <p className="text-[10px] text-white/50 mt-1.5 leading-snug">{kpi.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Analytical Chart & Budget detail info block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recharts Composite Chart */}
        <div className="lg:col-span-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-5 min-h-[400px]">
          <div>
            <h3 className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Projected Performance Trajectory
            </h3>
            <p className="text-xs text-white/50">Simulating month-over-month brand impressions and CPA efficiency improvements.</p>
          </div>

          <div className="flex-1 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={simulatedData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" fontSize={11} strokeWidth={0} />
                <YAxis yAxisId="left" stroke="#22d3ee" fontSize={11} strokeWidth={0} />
                <YAxis yAxisId="right" orientation="right" stroke="#f43f5e" fontSize={11} strokeWidth={0} />
                <Tooltip
                  contentStyle={{ background: "#050508", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", fontSize: "12px", backdropFilter: "blur(12px)" }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: "11px", paddingTop: "10px", color: "rgba(255,255,255,0.6)" }} />
                <Bar yAxisId="left" dataKey="reach" name="Total Reach Impressions" fill="rgba(34, 211, 238, 0.2)" radius={[4, 4, 0, 0]} stroke="#22d3ee" strokeWidth={1} barSize={28} />
                <Line yAxisId="right" type="monotone" dataKey="costPerAcquisition" name="CPA (R)" stroke="#f43f5e" strokeWidth={2.5} dot={{ r: 4, fill: "#f43f5e", strokeWidth: 0 }} activeDot={{ r: 6 }} />
                <Line yAxisId="right" type="monotone" dataKey="conversionRate" name="Conversion Rate (%)" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4, fill: "#10b981", strokeWidth: 0 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Channel Intelligence Summary */}
        <div className="lg:col-span-4 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-1.5">
            <h3 className="text-xs font-mono font-bold text-cyan-300 tracking-wider uppercase">
              AI Yield Optimizations
            </h3>
            <p className="text-xs text-white/50 leading-relaxed font-normal">
              Based on scheduled posts and active marketing strategy files, here are core campaign recommendations formulated by our Media team:
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-start gap-2.5">
              <span className="text-[13px] pt-0.5 text-cyan-300">💡</span>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-semibold text-cyan-200">Scale Instagram Carousel ads</span>
                <span className="text-[10.5px] text-cyan-100/70 leading-snug">
                  Audience engagement with visual description parameters registers higher dwell time. Recommended 15% budget shift.
                </span>
              </div>
            </div>

            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-2.5">
              <span className="text-[13px] pt-0.5 text-emerald-300">✓</span>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-semibold text-emerald-200">LinkedIn Authority post success</span>
                <span className="text-[10.5px] text-emerald-100/70 leading-snug">
                  Drafting professional updates with clean bulleting increases CTR on lead magnets by an estimated 1.6x.
                </span>
              </div>
            </div>
          </div>

          <div className="p-3 border border-dashed border-white/10 bg-white/2 rounded-xl flex items-center justify-between text-[11px] font-mono font-bold text-white/40 select-none mt-2">
            <span>Optimized Live Sync: Active</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          </div>
        </div>
      </div>
    </div>
  );
}
