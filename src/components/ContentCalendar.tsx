import React, { useState } from "react";
import { BrainstormTopic, ScheduledPost } from "../types";
import { Sparkles, Calendar, Plus, Clock, MessageSquare, ChevronRight, HelpCircle, Check, ArrowRight, Zap, RefreshCw } from "lucide-react";

interface ContentCalendarProps {
  scheduledPosts: ScheduledPost[];
  brainstormTopics: BrainstormTopic[];
  loading: boolean;
  error: string | null;
  onBrainstorm: (inputs: { brandName: string; description: string; targetAudience?: string; seedTheme?: string }) => void;
  onSchedulePost: (post: Omit<ScheduledPost, "id" | "status">) => void;
  onSelectTopicToDraftCopy: (topic: BrainstormTopic) => void;
  brandNameDefault?: string;
  brandDescriptionDefault?: string;
}

const PILLAR_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  Educational: { bg: "bg-cyan-500/10 border-cyan-500/30", text: "text-cyan-300 font-mono", label: "Value / Guide" },
  Authority: { bg: "bg-emerald-500/10 border-emerald-500/30", text: "text-emerald-300 font-mono", label: "Trust / Case Study" },
  Promotional: { bg: "bg-amber-500/10 border-amber-500/30", text: "text-amber-300 font-mono", label: "Offer / LeadGen" },
  Engagement: { bg: "bg-rose-500/10 border-rose-500/30", text: "text-rose-300 font-mono", label: "Interactive / Poll" }
};

export default function ContentCalendar({
  scheduledPosts,
  brainstormTopics,
  loading,
  error,
  onBrainstorm,
  onSchedulePost,
  onSelectTopicToDraftCopy,
  brandNameDefault = "",
  brandDescriptionDefault = ""
}: ContentCalendarProps) {
  const [brandName, setBrandName] = useState(brandNameDefault);
  const [description, setDescription] = useState(brandDescriptionDefault);
  const [seedTheme, setSeedTheme] = useState("");

  // Sync state with default on updates
  React.useEffect(() => {
    if (brandNameDefault) setBrandName(brandNameDefault);
    if (brandDescriptionDefault) setDescription(brandDescriptionDefault);
  }, [brandNameDefault, brandDescriptionDefault]);

  const handleBrainstormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim() || !description.trim()) return;
    onBrainstorm({
      brandName,
      description,
      seedTheme: seedTheme || "Engagement & Product benefits"
    });
  };

  // Generate 7 upcoming days formatted beautifully
  const getCalendarDays = () => {
    const days = [];
    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const now = new Date();

    for (let i = 0; i < 7; i++) {
      const targetDate = new Date(now);
      targetDate.setDate(now.getDate() + i);

      const yyyy = targetDate.getFullYear();
      const mm = String(targetDate.getMonth() + 1).padStart(2, "0");
      const dd = String(targetDate.getDate()).padStart(2, "0");
      const dateKey = `${yyyy}-${mm}-${dd}`;

      days.push({
        dateString: dateKey,
        dayName: weekdays[targetDate.getDay()],
        dayNum: targetDate.getDate(),
        monthLabel: targetDate.toLocaleString("default", { month: "short" }),
        isToday: i === 0,
        posts: scheduledPosts.filter((p) => p.scheduledDate === dateKey)
      });
    }
    return days;
  };

  const calendarDays = getCalendarDays();

  const handleAddTopicToCalendar = (topic: BrainstormTopic) => {
    const now = new Date();
    const targetDate = new Date(now);
    targetDate.setDate(now.getDate() + (topic.suggestedDaysOffset || 1));

    const yyyy = targetDate.getFullYear();
    const mm = String(targetDate.getMonth() + 1).padStart(2, "0");
    const dd = String(targetDate.getDate()).padStart(2, "0");
    const dateKey = `${yyyy}-${mm}-${dd}`;

    onSchedulePost({
      title: topic.title,
      description: topic.description,
      pillar: topic.pillar,
      channel: topic.channel,
      scheduledDate: dateKey
    });
  };

  return (
    <div id="content-calendar-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Input Sidebar */}
      <div id="calendar-brainstorm-panel" className="lg:col-span-4 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-5">
        <div>
          <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-cyan-400" />
            AI Calendar Planner
          </h2>
          <p className="text-xs text-white/50 mt-1">
            Instantly hatch a balanced 7-day social strategy matching core marketing pillars.
          </p>
        </div>

        <form onSubmit={handleBrainstormSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Brand/product Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Organic Glow skincare"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/25 focus:border-cyan-400 transition-all text-sm font-medium"
            />
          </div>

          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Company Bio / Offerings</label>
            <textarea
              required
              rows={3}
              placeholder="List what you do and sell. E.g. We formulate organic skincare oils."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/25 focus:border-cyan-400 transition-all text-sm resize-none font-medium"
            />
          </div>

          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-[10px] font-bold text-cyan-300 tracking-wider uppercase font-mono">Campaign Core Theme (Optional)</label>
            <input
              type="text"
              placeholder="e.g. Summer launch, educational value"
              value={seedTheme}
              onChange={(e) => setSeedTheme(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/25 focus:border-cyan-400 transition-all text-sm font-medium"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !brandName.trim() || !description.trim()}
            className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 disabled:opacity-40 text-black font-extrabold rounded-xl transition-all shadow-xl cursor-pointer text-sm mt-1"
          >
            {loading ? (
              <>
                <RefreshCw className="animate-spin h-4 w-4 text-black" />
                <span className="text-black">Brainstorming Content Pillars...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-black" />
                <span className="text-black">Brainstorm Content Pillars</span>
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="p-3 bg-rose-500/15 border border-rose-500/30 rounded-xl text-rose-200 text-xs font-mono">
            {error}
          </div>
        )}

        {/* Informative explanation of pillars */}
        <div className="bg-white/2 border border-white/5 p-4 rounded-xl flex flex-col gap-2.5 text-left">
          <span className="text-[10px] uppercase font-extrabold tracking-wider text-cyan-300 flex items-center gap-1 font-mono">
            <Zap className="w-3.5 h-3.5 text-cyan-400 shrink-0" /> Supporting 4 Pillars
          </span>
          <p className="text-[11px] text-white/60 leading-relaxed font-medium">
            Virtual Lead agency produces ideas mapping evenly into **Educational** (authority value), **Authority** (trust triggers), **Promotional** (conversion offers), and **Engagement** (viral context hooks).
          </p>
        </div>
      </div>

      {/* Right Content Sheet Grid (Schedules & Brainstorms) */}
      <div id="calendar-workspace-panel" className="lg:col-span-8 flex flex-col gap-8">
        {/* Calendar visual roadmap panel */}
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-5 text-left">
          <div>
            <h3 className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-cyan-400" />
              Active Weekly Schedule
            </h3>
            <p className="text-xs text-white/50">Scheduled publications for upcoming chronological calendar slots.</p>
          </div>

          {/* Grid of days */}
          <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
            {calendarDays.map((day) => (
              <div
                key={day.dateString}
                className={`flex flex-col gap-2.5 p-3 rounded-xl border min-h-[120px] transition-all relative ${
                  day.isToday
                    ? "bg-cyan-500/10 border-cyan-400/30 shadow-lg shadow-cyan-500/5 text-white"
                    : "bg-white/2 border-white/5 hover:bg-white/5 text-white/80"
                }`}
              >
                {/* Day header label keys */}
                <div className="flex justify-between items-center select-none">
                  <div className="flex flex-col leading-none">
                    <span className={`text-[10px] font-bold font-mono ${day.isToday ? "text-cyan-300" : "text-white/40"}`}>
                      {day.dayName}
                    </span>
                    <span className="text-white/30 text-[9px] mt-0.5">{day.monthLabel}</span>
                  </div>
                  <span className={`text-base font-extrabold tracking-tight ${day.isToday ? "text-cyan-300" : "text-white/70"}`}>
                    {day.dayNum}
                  </span>
                </div>

                {/* Day's scheduled items list */}
                <div className="flex flex-col gap-1.5 max-h-[140px] overflow-y-auto pr-0.5">
                  {day.posts.length === 0 ? (
                    <span className="text-[9px] text-white/30 italic font-medium mt-1">Empty Slot</span>
                  ) : (
                    day.posts.map((post) => {
                      const pillStyle = PILLAR_STYLES[post.pillar] || { bg: "bg-white/5 border-white/10", text: "text-white/70 font-mono", label: "General" };
                      return (
                        <div
                          key={post.id}
                          className={`p-1.5 rounded-lg border flex flex-col gap-1 ${pillStyle.bg} border-white/15 transition-all shadow-xs text-left`}
                        >
                          <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-wider">
                            <span className={pillStyle.text}>{post.channel}</span>
                            <span className="text-white/40">Slot</span>
                          </div>
                          <span className="text-[9px] text-white font-bold leading-tight line-clamp-2 truncate">
                            {post.title}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Brainstorm ideas list container */}
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-5 text-left">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                AI Strategy Playbook Drafts
              </h3>
              <p className="text-xs text-white/50">Creative concepts ready for copywriting and platform preview scheduling.</p>
            </div>
            {brainstormTopics.length > 0 && (
              <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full font-mono">
                5 Fresh Hooks
              </span>
            )}
          </div>

          {brainstormTopics.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center p-10 border border-dashed border-white/10 bg-white/2 rounded-2xl">
              <span className="text-2xl mb-2">💡</span>
              <p className="text-xs text-white/50 max-w-sm mt-1">
                No active session brainstorming topics. Enter details in the sidebar to generate custom strategic hooks.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {brainstormTopics.map((topic, idx) => {
                const style = PILLAR_STYLES[topic.pillar] || { bg: "bg-white/5 border-white/10", text: "text-white/70 font-mono", label: topic.pillar };
                return (
                  <div
                    key={idx}
                    className="p-4 border border-white/10 rounded-xl hover:border-cyan-400/30 hover:shadow-cyan-500/5 transition-all flex flex-col justify-between gap-4 bg-white/2"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black uppercase text-cyan-300 tracking-wider font-mono">
                          {topic.channel}
                        </span>
                        <span className={`text-[9px] px-2 py-0.5 border rounded-full font-bold uppercase tracking-wider ${style.bg} ${style.text}`}>
                          {style.label}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white leading-snug">{topic.title}</h4>
                      <p className="text-[11px] text-white/60 leading-relaxed font-normal">{topic.description}</p>
                      <div className="mt-1 flex flex-col gap-1 bg-black/40 p-2.5 border border-white/10 rounded-lg">
                        <span className="text-[9px] font-extrabold uppercase text-white/40 tracking-wide font-mono">Scroll Stop Hook Idea:</span>
                        <p className="text-[10.5px] text-white/90 leading-relaxed italic">"{topic.hookIdea}"</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-white/5">
                      <span className="text-[9px] font-semibold text-white/40 flex items-center gap-1 font-mono">
                        📅 Schedule d+{topic.suggestedDaysOffset} days
                      </span>
                      <div className="flex gap-2 shrink-0">
                        <button
                          onClick={() => handleAddTopicToCalendar(topic)}
                          className="px-2.5 py-1 text-[10px] font-bold bg-white/5 border border-white/10 text-white hover:bg-white/10 rounded-md transition-all cursor-pointer"
                        >
                          Schedule
                        </button>
                        <button
                          onClick={() => onSelectTopicToDraftCopy(topic)}
                          className="px-2.5 py-1 text-[10px] font-semibold bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-300 rounded-md transition-all flex items-center gap-1 cursor-pointer border border-cyan-400/20"
                        >
                          Draft Copy
                          <ArrowRight className="w-3 h-3 text-cyan-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
