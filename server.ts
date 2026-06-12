import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Helper to safely get Gemini Client
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in the environment secrets.");
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// 1. Generate Campaign Brief strategy
app.post("/api/marketing/brief", async (req, res): Promise<any> => {
  try {
    const { brandName, brandGoal, targetAudience, channels, industry, tone } = req.body;

    if (!brandName || !brandGoal) {
      return res.status(400).json({ error: "brandName and brandGoal are required." });
    }

    const ai = getGeminiClient();
    const prompt = `
      Act as an elite full-service digital marketing agency team. 
      Generate a comprehensive campaign strategy and digital brief for "${brandName}" inside the "${industry || "Generic"}" industry.
      The target audience is "${targetAudience || "General Public"}".
      The primary campaign goal is "${brandGoal}".
      The preferred channels are: ${channels && channels.length ? channels.join(", ") : "All Channels (LinkedIn, Facebook, Instagram, Google Ads, Twitter, TikTok)"}.
      The branding tone is "${tone || "Professional and engaging"}".

      Create an executive plan with target personas, a recommended budget breakdown (summing to 100%), week-by-week timeline milestones, and channel recommendations.
      CRITICAL REQUIREMENT: Ensure any pricing, quotes, cost projections, budgets, or monetary references mentioned are stated in South African Rands (ZAR), using the "R" symbol (e.g., R 150,000, R 500 CPA).
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are the Lead Digital Strategist, Creative Director, and Media Buyer at a premium social media marketing agency. You provide highly creative, realistic, and detailed plans.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["campaignTitle", "summary", "creativeDirection", "targetPersonas", "recommendedChannels", "suggestedBudget", "timelineWeeks"],
          properties: {
            campaignTitle: {
              type: Type.STRING,
              description: "A highly creative, punchy name for the marketing campaign.",
            },
            summary: {
              type: Type.STRING,
              description: "A deep, professional, executive campaign summary (2-3 sentences) detailing the brand hook and positioning.",
            },
            creativeDirection: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly 3 distinct creative visual or content directions or hooks for this campaign.",
            },
            targetPersonas: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "role", "goals", "painPoints", "demographics"],
                properties: {
                  name: { type: Type.STRING, description: "Name/Nickname, e.g. 'Tech-Savvy Tina'" },
                  role: { type: Type.STRING, description: "Description: career, status" },
                  demographics: { type: Type.STRING, description: "Age, location e.g. 'Age 25-34, Urban Centers'" },
                  goals: { type: Type.STRING, description: "What they want to achieve in relation to the company offerings" },
                  painPoints: { type: Type.STRING, description: "Frustrations they run into that our product solves" },
                },
              },
              description: "Two detailed target consumer personas tailored directly for this campaign.",
            },
            recommendedChannels: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["channelName", "actionableIdea", "recommendedFormat", "frequency"],
                properties: {
                  channelName: { type: Type.STRING, description: "Channel name (e.g. LinkedIn, Instagram, TikTok...)" },
                  actionableIdea: { type: Type.STRING, description: "Highly specific content format and copy idea." },
                  recommendedFormat: { type: Type.STRING, description: "Video, Carousel, Static Single Post, Search Ad, Reel, etc." },
                  frequency: { type: Type.STRING, description: "E.g. '3x/week' or 'Daily continuous'" },
                },
              },
              description: "Tailored activities mapped out for each of the selected or recommended channels.",
            },
            suggestedBudget: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["channel", "percentage", "reasoning"],
                properties: {
                  channel: { type: Type.STRING },
                  percentage: { type: Type.INTEGER, description: "Percentage of entire marketing spend. Ensure the total sums to 100." },
                  reasoning: { type: Type.STRING, description: "Short rationale." },
                },
              },
              description: "Clean budget allocation recommendation across channels summing to exactly 100%.",
            },
            timelineWeeks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["weekNumber", "focusName", "deliverables"],
                properties: {
                  weekNumber: { type: Type.INTEGER },
                  focusName: { type: Type.STRING, description: "E.g. 'Setup & Tracking', 'Creative Testing', 'Scale'" },
                  deliverables: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific deliverables for this week." },
                },
              },
              description: "4-week chronological agency roadmap from start to execution phases.",
            },
          },
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Brief generation error:", error);
    res.status(500).json({ error: error.message || "Something went wrong during brief generation." });
  }
});

// 2. Generate Social Media Post copy & Visual mockup specifications
app.post("/api/marketing/copy", async (req, res): Promise<any> => {
  try {
    const { channel, topic, tone, brandContext, targetAudience } = req.body;

    if (!channel || !topic) {
      return res.status(400).json({ error: "channel and topic are required." });
    }

    const ai = getGeminiClient();
    const prompt = `
      Create a high-performing digital marketing post optimized specifically for the "${channel}" platform.
      Topic/Concept: "${topic}"
      Tone of Voice: "${tone || "Professional and persuasive"}"
      Brand/Product Context: "${brandContext || "A leading brand looking to increase conversion and engagement"}"
      Target Persona/Audience: "${targetAudience || "General Target Audience"}"

      Provide copy that is optimized for this channel's nuances (e.g., character count, formatting, tags, call to actions, emoji density).
      Also provide a conceptual visual mockup design outline describing what image/graphic would maximize engagement, along with card title elements for previews.
      CRITICAL REQUIREMENT: If any financial offers, prices, discounts, or monetary numbers are mentioned or inferred, state them in South African Rands (ZAR), using the "R" currency symbol (e.g., R 250, R 999).
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an award-winning social media copywriter and growth marketer. You write copy that stops the scroll, utilizes smart persuasion principles, and fits the formatting conventions of each platform perfectly.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["text", "visualDescription", "hashtags", "mockupTitle", "mockupSubtitle", "suggestedCTA", "tipsForChannel"],
          properties: {
            text: {
              type: Type.STRING,
              description: "The complete formatted post content. Use spacing, line breaks, and emojis matching the channel convention.",
            },
            visualDescription: {
              type: Type.STRING,
              description: "Detailed, artistic, literal design/creative description for an graphic designer or AI image generator. Focus on composition and styling.",
            },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3 to 6 optimized hashtags for searchability.",
            },
            mockupTitle: {
              type: Type.STRING,
              description: "A short, engaging title to place inside the social card image mockup.",
            },
            mockupSubtitle: {
              type: Type.STRING,
              description: "A complementary subtitle or callout line to accompany the image card.",
            },
            suggestedCTA: {
              type: Type.STRING,
              description: "A clear, compelling action prompt (e.g., 'Click the link in bio to download').",
            },
            tipsForChannel: {
              type: Type.STRING,
              description: "A short tip or wisdom on why this copy succeeds on this specific social media channel (e.g., hook timing, LinkedIn algorithm note).",
            },
          },
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Copy generation error:", error);
    res.status(500).json({ error: error.message || "Something went wrong during copy generation." });
  }
});

// 3. Brainstorm Campaign / Content calendar topics
app.post("/api/marketing/topics", async (req, res): Promise<any> => {
  try {
    const { brandName, description, targetAudience, seedTheme } = req.body;

    if (!brandName || !description) {
      return res.status(400).json({ error: "brandName and description are required." });
    }

    const ai = getGeminiClient();
    const prompt = `
      Brainstorm 5 high-impact, custom social media and digital content topics or ideas for "${brandName}".
      Company Description/Offerings: "${description}"
      Target Audience: "${targetAudience || "Broad General Audience"}"
      Primary Theme/Focus (Optional): "${seedTheme || "General engagement, informational"}"

      For each idea, assign it to a logical content marketing pillar:
      - Educational (value, tutorials, tips)
      - Authority/Trust (case studies, founders, expertise)
      - Promotional (offers, value props, conversion)
      - Engagement (entertainment, polls, community interactive hooks)

      Map each idea to a suitable social network or digital distribution channel and suggest when to schedule it (as offset days from today: 1 to 7).
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a creative Lead Content Strategist formulating a balanced social media content mix. You deliver highly original, tailored hooks instead of cliché topics.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            required: ["title", "description", "pillar", "channel", "suggestedDaysOffset", "hookIdea"],
            properties: {
              title: { type: Type.STRING, description: "Punchy, exciting item title." },
              description: { type: Type.STRING, description: "A summary explaining the content angle and core message." },
              pillar: { type: Type.STRING, description: "Must be one of: 'Educational', 'Authority', 'Promotional', 'Engagement'." },
              channel: { type: Type.STRING, description: "E.g., Instagram, LinkedIn, YouTube, TikTok, Facebook." },
              suggestedDaysOffset: { type: Type.INTEGER, description: "An integer between 1 and 7 representing offset from today." },
              hookIdea: { type: Type.STRING, description: "What is the first 2-second visual or conversational hook to draw interest?" },
            },
          },
        },
      },
    });

    const data = JSON.parse(response.text || "[]");
    res.json(data);
  } catch (error: any) {
    console.error("Topics generation error:", error);
    res.status(500).json({ error: error.message || "Something went wrong during brainstorm." });
  }
});

// Vite Middleware & Static Fallback Configuration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Marketing Agency Express-Vite backend listening on port ${PORT}`);
  });
}

startServer();
