import React, { useState, useEffect } from "react";
import CampaignBriefView from "./components/CampaignBriefView";
import SocialCopyCreator from "./components/SocialCopyCreator";
import ContentCalendar from "./components/ContentCalendar";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import { CampaignBrief, SocialDraft, BrainstormTopic, ScheduledPost } from "./types";
import { Megaphone, Award, UserCheck, Calendar, LineChart, Sliders, Sparkles, FolderHeart, CreditCard, Lock, CheckCircle, Coins, Crown, X, Receipt } from "lucide-react";

// Pre-populated default brief to make the experience instantly rich and interactive
const DEFAULT_BRIEF: CampaignBrief = {
  campaignTitle: "NovaGlow Launch Campaign",
  summary: "A digital marketing model designed to establish Organic Glow as the leading clean skincare brand for busy modern professionals. The blueprint coordinates educational ingredient transparency with product transformation proofs.",
  creativeDirection: [
    "Transformation Proofs: Contrast high-stress workspace skin profiles against refreshed results.",
    "Eco-Championship: Highlight our verified FSC cardboard and biological vegan ingredients.",
    "The 60-Second Ritual: Dematerialize skin routines into a hyper-easy morning skincare habit."
  ],
  targetPersonas: [
    {
      name: "Corporate Clara",
      role: "Busy Tech Consultant, 28-36",
      demographics: "Age 30, Urban Cities, Mid-to-high income",
      goals: "Wants a healthy vibrant complexion with zero time wasted on complex routines.",
      painPoints: "High-stress lifestyle causing dullness, tired skin. Confused by chemical labels."
    },
    {
      name: "Eco-Conscious Arthur",
      role: "Corporate Sustainability Manager, 26-40",
      demographics: "Age 34, Eco-conscious shopper",
      goals: "Values transparent labeling, zero plastic wastage, and biological ethically sourced actives.",
      painPoints: "Frustrated by fake greenwashed branding and single-use plastic dispensers."
    }
  ],
  recommendedChannels: [
    {
      channelName: "Instagram",
      actionableIdea: "Release high-contrast split carousels showing 14-day progressive transformation results.",
      recommendedFormat: "Carousel & Reels",
      frequency: "3x / Week"
    },
    {
      channelName: "TikTok",
      actionableIdea: "Short funny clips: 'The skincare ritual for people with back-to-back work meetings'.",
      recommendedFormat: "Short vertical Video",
      frequency: "4x / Week"
    },
    {
      channelName: "LinkedIn",
      actionableIdea: "Founder's story addressing the link between stress, corporate wellness, and micro-branding.",
      recommendedFormat: "Longform narrative article",
      frequency: "1x / Week"
    }
  ],
  suggestedBudget: [
    { channel: "Instagram Ads", percentage: 40, reasoning: "Highest concentration of visual-focused product buyers." },
    { channel: "TikTok organic", percentage: 30, reasoning: "Maximum reach potential for viral conversion loops." },
    { channel: "LinkedIn narrative", percentage: 20, reasoning: "High authority acquisition targeting high net-worth earners." },
    { channel: "Google Search Ads", percentage: 10, reasoning: "Direct conversion targeting searches for bio skincare solutions." }
  ],
  timelineWeeks: [
    {
      weekNumber: 1,
      focusName: "Tracking and Creative Mockups Setup",
      deliverables: ["Install GA4 pixels", "Set up Facebook Ads accounts", "Deploy creative hooks check"]
    },
    {
      weekNumber: 2,
      focusName: "Target Audience Validation Tests",
      deliverables: ["Test 3x scroll-stopping copy styles", "Measure baseline CPM values", "Collect engagement feedbacks"]
    },
    {
      weekNumber: 3,
      focusName: "Scale Progressive Campaigns",
      deliverables: ["Shift 25% budget to winning elements", "Introduce founder-led video assets"]
    },
    {
      weekNumber: 4,
      focusName: "Optimized Ad Retargeting",
      deliverables: ["Launch active shopping carts retargeting ads", "Compile week-4 yield report"]
    }
  ]
};

const DEFAULT_SCHEDULED_POSTS: ScheduledPost[] = [
  {
    id: "1",
    title: "10 Skincare Mistakes Corporate Leaders Make",
    description: "Addressing how workspace pollution impacts skin profiles",
    pillar: "Educational",
    channel: "LinkedIn",
    scheduledDate: "", // will be set dynamically to today
    status: "Approved"
  },
  {
    id: "2",
    title: "Eco Beauty Hacks You Actually Need",
    description: "Deconstruct false eco labels",
    pillar: "Authority",
    channel: "Instagram",
    scheduledDate: "", // will be set dynamically to tomorrow
    status: "Scheduled"
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<"brief" | "copywriter" | "calendar" | "analytics">("brief");

  // State Management
  const [brief, setBrief] = useState<CampaignBrief | null>(null);
  const [loadingBrief, setLoadingBrief] = useState(false);
  const [errorBrief, setErrorBrief] = useState<string | null>(null);

  const [draft, setDraft] = useState<SocialDraft | null>(null);
  const [loadingDraft, setLoadingDraft] = useState(false);
  const [errorDraft, setErrorDraft] = useState<string | null>(null);

  const [brainstormTopics, setBrainstormTopics] = useState<BrainstormTopic[]>([]);
  const [loadingBrainstorm, setLoadingBrainstorm] = useState(false);
  const [errorBrainstorm, setErrorBrainstorm] = useState<string | null>(null);

  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>([]);

  // Premium Monetization State
  const [isPremium, setIsPremium] = useState<boolean>(false);
  const [credits, setCredits] = useState<number>(5);
  const [showBilling, setShowBilling] = useState<boolean>(false);

  // Checkout & billing wizard states
  const [selectedPlan, setSelectedPlan] = useState<"refill" | "pro" | "enterprise">("pro");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [isPayLoading, setIsPayLoading] = useState(false);
  const [payStatusText, setPayStatusText] = useState("");
  const [payStep, setPayStep] = useState<"form" | "loading" | "receipt">("form");
  const [receiptTxn, setReceiptTxn] = useState("");

  // Local Copy Form pre-filling target
  const [copyPreFill, setCopyPreFill] = useState<{ topic: string; channel: string } | undefined>(undefined);

  // Load from localstorage or populate defaults
  useEffect(() => {
    const savedBrief = localStorage.getItem("marketing_brief");
    const savedDraft = localStorage.getItem("marketing_draft");
    const savedTopics = localStorage.getItem("marketing_topics");
    const savedPosts = localStorage.getItem("marketing_scheduled_posts");
    
    // Load monetization states
    const savedPremium = localStorage.getItem("marketing_premium");
    if (savedPremium) {
      setIsPremium(savedPremium === "true");
    }
    const savedCredits = localStorage.getItem("marketing_credits");
    if (savedCredits) {
      setCredits(parseInt(savedCredits, 10));
    } else {
      setCredits(5);
      localStorage.setItem("marketing_credits", "5");
    }

    // Dynamically align schedule post dates near today
    const now = new Date();
    const formatter = (offset: number) => {
      const d = new Date(now);
      d.setDate(now.getDate() + offset);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const dd = String(d.getDate()).padStart(2, "0");
      return `${yyyy}-${mm}-${dd}`;
    };

    if (savedBrief) {
      setBrief(JSON.parse(savedBrief));
    } else {
      setBrief(DEFAULT_BRIEF);
    }

    if (savedDraft) {
      setDraft(JSON.parse(savedDraft));
    }

    if (savedTopics) {
      setBrainstormTopics(JSON.parse(savedTopics));
    }

    if (savedPosts) {
      setScheduledPosts(JSON.parse(savedPosts));
    } else {
      const initialPosts = DEFAULT_SCHEDULED_POSTS.map((p, idx) => ({
        ...p,
        scheduledDate: formatter(idx)
      }));
      setScheduledPosts(initialPosts);
      localStorage.setItem("marketing_scheduled_posts", JSON.stringify(initialPosts));
    }
  }, []);

  // Save updates helper
  const saveToStorage = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  // 1. Brief API trigger
  const handleGenerateBrief = async (inputs: {
    brandName: string;
    brandGoal: string;
    targetAudience: string;
    tone: string;
    industry: string;
    channels: string[];
  }) => {
    if (!isPremium && credits <= 0) {
      setShowBilling(true);
      setErrorBrief("No AI generations left. Refill credits or upgrade to unlimited generations.");
      return;
    }
    setLoadingBrief(true);
    setErrorBrief(null);
    try {
      const res = await fetch("/api/marketing/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputs),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Brief generation failed.");
      setBrief(data);
      saveToStorage("marketing_brief", data);

      if (!isPremium) {
        const nextCredits = Math.max(0, credits - 1);
        setCredits(nextCredits);
        localStorage.setItem("marketing_credits", String(nextCredits));
      }
    } catch (err: any) {
      setErrorBrief(err.message || "Something went wrong.");
    } finally {
      setLoadingBrief(false);
    }
  };

  // 2. Social Copy API trigger
  const handleGenerateCopy = async (inputs: {
    channel: string;
    topic: string;
    tone: string;
    brandContext?: string;
    targetAudience?: string;
  }) => {
    if (!isPremium && credits <= 0) {
      setShowBilling(true);
      setErrorDraft("No AI generations left. Refill credits or upgrade to unlimited generations.");
      return;
    }
    setLoadingDraft(true);
    setErrorDraft(null);
    try {
      const res = await fetch("/api/marketing/copy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputs),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Copy draft generation failed.");
      setDraft(data);
      saveToStorage("marketing_draft", data);

      if (!isPremium) {
        const nextCredits = Math.max(0, credits - 1);
        setCredits(nextCredits);
        localStorage.setItem("marketing_credits", String(nextCredits));
      }
    } catch (err: any) {
      setErrorDraft(err.message || "Something went wrong.");
    } finally {
      setLoadingDraft(false);
    }
  };

  // 3. Brainstorm Topics API trigger
  const handleBrainstormTopics = async (inputs: {
    brandName: string;
    description: string;
    seedTheme?: string;
  }) => {
    if (!isPremium && credits <= 0) {
      setShowBilling(true);
      setErrorBrainstorm("No AI generations left. Refill credits or upgrade to unlimited generations.");
      return;
    }
    setLoadingBrainstorm(true);
    setErrorBrainstorm(null);
    try {
      const res = await fetch("/api/marketing/topics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputs),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Brainstorm topics failed.");
      setBrainstormTopics(data);
      saveToStorage("marketing_topics", data);

      if (!isPremium) {
        const nextCredits = Math.max(0, credits - 1);
        setCredits(nextCredits);
        localStorage.setItem("marketing_credits", String(nextCredits));
      }
    } catch (err: any) {
      setErrorBrainstorm(err.message || "Something went wrong.");
    } finally {
      setLoadingBrainstorm(false);
    }
  };

  // 4. Calendar state operations
  const handleSchedulePost = (newPostData: Omit<ScheduledPost, "id" | "status">) => {
    const newPost: ScheduledPost = {
      ...newPostData,
      id: String(Date.now()),
      status: "Scheduled"
    };
    const updated = [...scheduledPosts, newPost];
    setScheduledPosts(updated);
    saveToStorage("marketing_scheduled_posts", updated);
  };

  // Cohesive workflow integration: Topic selection -> pre-fill copy tabs
  const handleSelectTopicToDraftCopy = (topic: BrainstormTopic) => {
    setCopyPreFill({
      topic: `${topic.title} - ${topic.description}`,
      channel: topic.channel
    });
    setActiveTab("copywriter");
  };

  // Payment process simulation state & outcomes for direct monetization
  const handleSimulatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !cardExpiry || !cardCvv || !cardName) {
      return;
    }
    
    setPayStep("loading");
    setPayStatusText("Initializing client payload handshake with ZAR Paygate...");
    
    setTimeout(() => {
      setPayStatusText("Verifying card legitimacy & funds availability (Capitec/FNB/Nedbank routing)...");
    }, 1200);
    
    setTimeout(() => {
      setPayStatusText("Securing GrowthStream cloud seat subscription mapping with active SSL standard keys...");
    }, 2400);

    setTimeout(() => {
      const generatedTxn = "GS-" + Math.floor(100000 + Math.random() * 900000) + "-ZAR";
      setReceiptTxn(generatedTxn);
      
      // Update app state based on plan
      if (selectedPlan === "refill") {
        const updatedCredits = credits + 20;
        setCredits(updatedCredits);
        localStorage.setItem("marketing_credits", String(updatedCredits));
      } else {
        setIsPremium(true);
        localStorage.setItem("marketing_premium", "true");
        // Clear potential credit block errors on tabs
        setErrorBrief(null);
        setErrorDraft(null);
        setErrorBrainstorm(null);
      }
      
      setPayStatusText("Transaction completed successfully!");
      setPayStep("receipt");
    }, 3800);
  };

  const handleResetBillingModal = () => {
    setShowBilling(false);
    setPayStep("form");
    setCardNumber("");
    setCardExpiry("");
    setCardCvv("");
    setCardName("");
  };

  return (
    <div className="min-h-screen bg-[#050508] text-white font-sans flex flex-col justify-between relative overflow-x-hidden">
      {/* Background Mesh Gradients */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-50px] right-[-50px] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Top Glassmorphic Navigation Header */}
      <header className="bg-white/5 backdrop-blur-xl border-b border-white/10 sticky top-0 z-30 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center font-black shadow-lg shadow-indigo-500/20 text-lg">
              🎯
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-black tracking-tight flex items-center gap-2">
                GrowthStream Digital <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-cyan-300">v4.0</span>
              </h1>
              <span className="text-[10px] text-white/50 font-medium uppercase tracking-wider">
                Full-Service virtual marketing team powered by Neural Intelligence
              </span>
            </div>
          </div>

          {/* Quick status bar */}
          <div className="flex flex-wrap items-center gap-3 bg-white/5 border border-white/10 rounded-2xl md:rounded-full px-4 py-2 text-xs text-white/70 backdrop-blur-md">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shrink-0"></span>
              Active Brand: <strong className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-bold">{brief?.campaignTitle ? brief.campaignTitle.split(" ")[0] : "NovaGlow"}</strong>
            </span>
            <span className="text-white/10 hidden sm:inline">|</span>
            <span className="text-[11px] font-medium hidden sm:inline">Scheduled Posts: <strong className="text-purple-400 font-extrabold">{scheduledPosts.length}</strong></span>
            <span className="text-white/10">|</span>
            
            {/* Credit count with upgrade state feedback */}
            <button 
              onClick={() => setShowBilling(true)} 
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold tracking-wider transition-all cursor-pointer ${
                isPremium 
                  ? "bg-cyan-500/10 border border-cyan-400/30 text-cyan-300" 
                  : credits === 0 
                    ? "bg-rose-500/20 border border-rose-500/40 text-rose-300 animate-pulse" 
                    : "bg-purple-500/10 border border-purple-400/30 text-purple-300 hover:bg-purple-500/20"
              }`}
            >
              {isPremium ? (
                <>
                  <Crown className="w-3.5 h-3.5 text-cyan-400" />
                  PRO ACTIVE
                </>
              ) : (
                <>
                  <Coins className="w-3.5 h-3.5 text-purple-400" />
                  {credits} CREDITS
                </>
              )}
            </button>
            
            {!isPremium && (
              <button 
                onClick={() => setShowBilling(true)}
                className="px-3 py-1 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-black text-[10px] tracking-wider uppercase rounded-full shadow-lg shadow-cyan-500/25 transition-all cursor-pointer"
              >
                Upgrade
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Primary Workspace Space */}
      <main className="max-w-7xl mx-auto px-6 py-8 flex-1 w-full flex flex-col gap-8 z-10">
        {/* Workspace Operations Navigation Rail */}
        <div className="flex justify-start border-b border-white/10">
          <div className="flex gap-1.5 -mb-px">
            <button
              onClick={() => setActiveTab("brief")}
              className={`px-5 py-3.5 font-bold text-xs tracking-wider uppercase transition-all border-b-2 flex items-center gap-2 cursor-pointer ${
                activeTab === "brief"
                  ? "border-cyan-400 text-cyan-400 bg-white/5 rounded-t-xl"
                  : "border-transparent text-white/55 hover:text-white hover:bg-white/2"
              }`}
            >
              <Megaphone className="w-4 h-4 shrink-0" />
              Strategy Blueprint
            </button>
            <button
              onClick={() => setActiveTab("copywriter")}
              className={`px-5 py-3.5 font-bold text-xs tracking-wider uppercase transition-all border-b-2 flex items-center gap-2 cursor-pointer ${
                activeTab === "copywriter"
                  ? "border-cyan-400 text-cyan-400 bg-white/5 rounded-t-xl"
                  : "border-transparent text-white/55 hover:text-white hover:bg-white/2"
              }`}
            >
              <Sparkles className="w-4 h-4 shrink-0 animate-bounce" style={{ animationDuration: "3s" }} />
              AI Copywriter & Mock Feed
            </button>
            <button
              onClick={() => setActiveTab("calendar")}
              className={`px-5 py-3.5 font-bold text-xs tracking-wider uppercase transition-all border-b-2 flex items-center gap-2 cursor-pointer ${
                activeTab === "calendar"
                  ? "border-cyan-400 text-cyan-400 bg-white/5 rounded-t-xl"
                  : "border-transparent text-white/55 hover:text-white hover:bg-white/2"
              }`}
            >
              <Calendar className="w-4 h-4 shrink-0" />
              Content Calendar
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`px-5 py-3.5 font-bold text-xs tracking-wider uppercase transition-all border-b-2 flex items-center gap-2 cursor-pointer ${
                activeTab === "analytics"
                  ? "border-cyan-400 text-cyan-400 bg-white/5 rounded-t-xl"
                  : "border-transparent text-white/55 hover:text-white hover:bg-white/2"
              }`}
            >
              <LineChart className="w-4 h-4 shrink-0" />
              Performance Board
            </button>
          </div>
        </div>

        {/* Target View Mount */}
        <div className="flex-1">
          {activeTab === "brief" && (
            <CampaignBriefView
              brief={brief}
              loading={loadingBrief}
              error={errorBrief}
              onGenerate={handleGenerateBrief}
            />
          )}

          {activeTab === "copywriter" && (
            <SocialCopyCreator
              draft={draft}
              loading={loadingDraft}
              error={errorDraft}
              onGenerate={handleGenerateCopy}
              brandContextDefault={brief ? `${brief.campaignTitle} - ${brief.summary}` : ""}
              targetAudienceDefault={brief && brief.targetPersonas.length ? brief.targetPersonas.map(p => p.name).join(", ") : ""}
            />
          )}

          {activeTab === "calendar" && (
            <ContentCalendar
              scheduledPosts={scheduledPosts}
              brainstormTopics={brainstormTopics}
              loading={loadingBrainstorm}
              error={errorBrainstorm}
              onBrainstorm={handleBrainstormTopics}
              onSchedulePost={handleSchedulePost}
              onSelectTopicToDraftCopy={handleSelectTopicToDraftCopy}
              brandNameDefault={brief?.campaignTitle || ""}
              brandDescriptionDefault={brief?.summary || ""}
            />
          )}

          {activeTab === "analytics" && (
            <AnalyticsDashboard
              activeBrief={brief}
              scheduledPosts={scheduledPosts}
            />
          )}
        </div>
      </main>

      {/* Unified Professional footer */}
      <footer className="bg-white/5 backdrop-blur-xl border-t border-white/5 py-8 mt-12 z-10 text-white/30 text-xs">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 font-mono uppercase tracking-widest text-[11px]">
          <div className="flex gap-4 sm:gap-8 flex-wrap justify-center">
            <span>Trust: Fortune 500 Trusted</span>
            <span>Security: SOC2 Compliant</span>
            <span>Uptime: 99.99%</span>
          </div>
          <div className="flex gap-4">
            <span>&copy; 2026 GrowthStream Digital</span>
            <span className="text-white/10">|</span>
            <span className="font-normal border-double border-2 border-white/20 px-1">EST. 2026</span>
          </div>
        </div>
      </footer>

      {/* Interactive Pro Billing & Direct Monetization Modal */}
      {showBilling && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-[#0b0c10] border border-white/10 rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden relative text-left my-8">
            
            {/* Close modal button */}
            <button 
              onClick={handleResetBillingModal}
              className="absolute top-5 right-5 text-white/40 hover:text-white p-1 rounded-full hover:bg-white/5 transition-all cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {payStep === "form" && (
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left side: Plan selection details */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col gap-6 border-b lg:border-b-0 lg:border-r border-white/5">
                  <div>
                    <span className="text-[10px] font-bold font-mono tracking-widest text-cyan-400 uppercase bg-cyan-400/10 border border-cyan-400/20 px-2.5 py-1 rounded-full">
                      GrowthStream Pro Engine
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-white mt-3 tracking-tight">
                      Maximize Your Reach Trajectory
                    </h2>
                    <p className="text-xs text-white/50 mt-1">
                      Choose a subscription package to unlock unhindered AI generation limits and priority marketing models.
                    </p>
                  </div>

                  {/* Plan Options */}
                  <div className="flex flex-col gap-3">
                    {/* Plan Pro */}
                    <div 
                      onClick={() => setSelectedPlan("pro")}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                        selectedPlan === "pro" 
                          ? "border-cyan-400 bg-cyan-400/5 shadow-lg shadow-cyan-400/5" 
                          : "border-white/5 bg-white/2 hover:bg-white/4"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2.5">
                          <Crown className="w-5 h-5 text-cyan-400 shrink-0" />
                          <div>
                            <span className="text-xs font-bold text-white block">Growth Pro Plan</span>
                            <span className="text-[10px] text-white/50">For individual marketers & scaling brands</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-black text-cyan-300 block">R 149</span>
                          <span className="text-[9px] text-white/40">per month</span>
                        </div>
                      </div>
                      <span className="absolute top-2.5 right-2 px-1.5 py-0.5 rounded bg-cyan-400 text-black font-extrabold text-[8px] tracking-wider uppercase">
                        POPULAR
                      </span>
                    </div>

                    {/* Plan Enterprise */}
                    <div 
                      onClick={() => setSelectedPlan("enterprise")}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                        selectedPlan === "enterprise" 
                          ? "border-purple-400 bg-purple-400/5 shadow-lg shadow-purple-400/5" 
                          : "border-white/5 bg-white/2 hover:bg-white/4"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2.5">
                          <Award className="w-5 h-5 text-purple-400 shrink-0" />
                          <div>
                            <span className="text-xs font-bold text-white block">Enterprise Growth</span>
                            <span className="text-[10px] text-white/50">Full virtual agency seat allocations</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-black text-purple-300 block">R 399</span>
                          <span className="text-[9px] text-white/40">per month</span>
                        </div>
                      </div>
                    </div>

                    {/* Plan Refill */}
                    <div 
                      onClick={() => setSelectedPlan("refill")}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                        selectedPlan === "refill" 
                          ? "border-purple-400 bg-purple-400/5 shadow-lg shadow-purple-400/5" 
                          : "border-white/5 bg-white/2 hover:bg-white/4"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2.5">
                          <Coins className="w-5 h-5 text-purple-400 shrink-0" />
                          <div>
                            <span className="text-xs font-bold text-white block">20 Generation Refill</span>
                            <span className="text-[10px] text-white/50">One-off top up without recurring fees</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-black text-purple-300 block">R 45</span>
                          <span className="text-[9px] text-white/40">once-off</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Guaranteed Trust items */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-white/40 font-mono">
                    <span className="flex items-center gap-1"><Lock className="w-3 h-3 text-emerald-400" /> Secure SSL Paygate</span>
                    <span>No hidden fees</span>
                    <span>Instant refilling</span>
                  </div>
                </div>

                {/* Right side: Paygate checkout form */}
                <div className="lg:col-span-5 p-6 sm:p-8 bg-white/2 flex flex-col justify-between gap-6">
                  <div>
                    <h3 className="text-xs font-bold font-mono tracking-wider text-white/80 uppercase">
                      CARD SECURE CHECKOUT
                    </h3>
                    <p className="text-[10px] text-white/45 mt-0.5">
                      Payments processed securely in South African Rands (ZAR).
                    </p>
                  </div>

                  <form onSubmit={handleSimulatePayment} className="flex flex-col gap-4">
                    {/* Cardholder Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-black uppercase text-white/50 tracking-wider">
                        Cardholder name
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. S. Bembo"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="bg-black border border-white/10 rounded-lg p-2.5 text-xs text-white placeholder-white/20 focus:border-cyan-400 focus:outline-none transition-all"
                      />
                    </div>

                    {/* Card Number */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-black uppercase text-white/50 tracking-wider">
                        Card number
                      </label>
                      <div className="relative">
                        <input 
                          type="text" 
                          required
                          placeholder="4000 1234 5678 9010"
                          value={cardNumber}
                          onChange={(e) => {
                            const formatted = e.target.value
                              .replace(/\D/g, "")
                              .replace(/(\d{4})/g, "$1 ")
                              .trim()
                              .substring(0, 19);
                            setCardNumber(formatted);
                          }}
                          className="bg-black border border-white/10 rounded-lg p-2.5 pl-10 text-xs text-white placeholder-white/20 focus:border-cyan-400 focus:outline-none w-full transition-all"
                        />
                        <CreditCard className="w-4 h-4 text-white/30 absolute left-3.5 top-3.5" />
                      </div>
                    </div>

                    {/* Exp & CVV */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-black uppercase text-white/50 tracking-wider">
                          Expiry Date
                        </label>
                        <input 
                          type="text" 
                          required
                          placeholder="MM/YY"
                          value={cardExpiry}
                          onChange={(e) => {
                            const val = e.target.value
                              .replace(/\D/g, "")
                              .replace(/(\d{2})(\d{1,2})?/, "$1/$2")
                              .substring(0, 5);
                            setCardExpiry(val);
                          }}
                          className="bg-black border border-white/10 rounded-lg p-2.5 text-xs text-white placeholder-white/20 focus:border-cyan-400 focus:outline-none text-center transition-all"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-black uppercase text-white/50 tracking-wider">
                          CVV Code
                        </label>
                        <input 
                          type="password" 
                          required
                          placeholder="•••"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                          className="bg-black border border-white/10 rounded-lg p-2.5 text-xs text-white placeholder-white/20 focus:border-cyan-400 focus:outline-none text-center transition-all font-mono"
                        />
                      </div>
                    </div>

                    {/* Cost summary block */}
                    <div className="bg-black/50 border border-white/5 rounded-xl p-3 flex justify-between items-center text-xs mt-2">
                      <span className="text-white/50 font-medium">Total Amount Due</span>
                      <span className="font-extrabold text-white text-sm">
                        {selectedPlan === "pro" && "R 149.00"}
                        {selectedPlan === "enterprise" && "R 399.00"}
                        {selectedPlan === "refill" && "R 45.00"}
                      </span>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 hover:from-cyan-300 hover:to-indigo-500 text-black font-black text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-cyan-400/10 transition-all cursor-pointer mt-2"
                    >
                      Authorize Payment
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* Step: Processing transaction */}
            {payStep === "loading" && (
              <div className="p-12 text-center flex flex-col justify-center items-center min-h-[420px] gap-6 overflow-hidden">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-t-cyan-400 border-white/10 animate-spin"></div>
                  <Coins className="w-6 h-6 text-cyan-400 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div className="flex flex-col gap-2 max-w-md">
                  <h3 className="text-lg font-bold text-white tracking-tight">Processing Secure Authorization</h3>
                  <p className="text-xs text-white/50 font-mono bg-black/40 border border-white/10 px-4 py-2.5 rounded-lg leading-relaxed shadow-inner truncate">
                    {payStatusText}
                  </p>
                </div>
              </div>
            )}

            {/* Step: Invoice Receipt success */}
            {payStep === "receipt" && (
              <div className="p-8 sm:p-12 text-center flex flex-col items-center gap-6 max-h-[80vh] overflow-y-auto">
                {/* Simulated ticket icon */}
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-400/20 rounded-full flex items-center justify-center text-emerald-400 shrink-0">
                  <CheckCircle className="w-8 h-8" />
                </div>

                <div className="flex flex-col gap-1.5 text-center">
                  <h3 className="text-xl font-black text-white">Payment Success!</h3>
                  <p className="text-xs text-white/60">
                    Your {selectedPlan === "refill" ? "20 additional credits top up has" : "Pro premium seat has"} been allocated to your brand workspace.
                  </p>
                </div>

                {/* Printable receipt card */}
                <div className="w-full max-w-sm bg-white text-slate-900 rounded-2xl p-6 text-left flex flex-col gap-4 shadow-2xl relative font-mono text-[10.5px] border border-slate-200">
                  {/* Visual punch holes decorator */}
                  <div className="absolute top-[-8px] inset-x-0 flex justify-between px-6">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <span key={i} className="w-3 h-3 bg-[#0b0c10] rounded-full"></span>
                    ))}
                  </div>

                  <div className="flex justify-between items-start border-b border-dashed border-slate-300 pb-4 mt-2">
                    <div>
                      <span className="font-extrabold text-[12px] block">GROWTHSTREAM LTD</span>
                      <span className="text-[9px] text-slate-500 block">Cape Town HQ, South Africa</span>
                    </div>
                    <span className="p-1 px-1.5 bg-slate-100 rounded text-[9px] font-bold text-slate-700">INVOICE</span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Transaction ID:</span>
                      <span className="font-bold text-slate-800">{receiptTxn}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Authorized Date:</span>
                      <span className="text-slate-800">{new Date().toLocaleDateString("en-ZA")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Customer Name:</span>
                      <span className="font-bold text-slate-800">{cardName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Product SKU:</span>
                      <span className="text-slate-800">
                        {selectedPlan === "pro" && "Growth Pro Monthly Session Subscription"}
                        {selectedPlan === "enterprise" && "Enterprise Space License"}
                        {selectedPlan === "refill" && "20 AI Generation Refill Tokens"}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-b border-dashed border-slate-300 py-3 my-1 flex flex-col gap-1.5">
                    <div className="flex justify-between">
                      <span>Item Base Charge:</span>
                      <span>
                        {selectedPlan === "pro" && "R 129.57"}
                        {selectedPlan === "enterprise" && "R 346.96"}
                        {selectedPlan === "refill" && "R 39.13"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>VAT (15%):</span>
                      <span>
                        {selectedPlan === "pro" && "R 19.43"}
                        {selectedPlan === "enterprise" && "R 52.04"}
                        {selectedPlan === "refill" && "R 5.87"}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-baseline font-bold text-slate-900 text-sm">
                    <span>Paid Total Amount:</span>
                    <span>
                      {selectedPlan === "pro" && "R 149.00"}
                      {selectedPlan === "enterprise" && "R 399.00"}
                      {selectedPlan === "refill" && "R 45.00"}
                    </span>
                  </div>

                  <div className="text-center text-[9px] text-slate-400 mt-2 border-t border-slate-100 pt-3">
                    Thank you for partnering with GrowthStream Digital.
                  </div>
                </div>

                <div className="flex gap-3 mt-2">
                  <button 
                    onClick={handleResetBillingModal}
                    className="px-6 py-2.5 bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-lg shadow-cyan-400/20"
                  >
                    Return to Workspace
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
