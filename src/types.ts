export interface Persona {
  name: string;
  role: string;
  demographics: string;
  goals: string;
  painPoints: string;
}

export interface RecommendedChannel {
  channelName: string;
  actionableIdea: string;
  recommendedFormat: string;
  frequency: string;
}

export interface ChannelBudget {
  channel: string;
  percentage: number;
  reasoning: string;
}

export interface TimelineWeek {
  weekNumber: number;
  focusName: string;
  deliverables: string[];
}

export interface CampaignBrief {
  campaignTitle: string;
  summary: string;
  creativeDirection: string[];
  targetPersonas: Persona[];
  recommendedChannels: RecommendedChannel[];
  suggestedBudget: ChannelBudget[];
  timelineWeeks: TimelineWeek[];
}

export interface SocialDraft {
  text: string;
  visualDescription: string;
  hashtags: string[];
  mockupTitle: string;
  mockupSubtitle: string;
  suggestedCTA: string;
  tipsForChannel: string;
}

export interface BrainstormTopic {
  title: string;
  description: string;
  pillar: "Educational" | "Authority" | "Promotional" | "Engagement";
  channel: string;
  suggestedDaysOffset: number;
  hookIdea: string;
}

export interface ScheduledPost {
  id: string;
  title: string;
  description: string;
  pillar: string;
  channel: string;
  scheduledDate: string; // YYYY-MM-DD
  status: "Draft" | "Approved" | "Scheduled";
  adCopy?: SocialDraft;
}
