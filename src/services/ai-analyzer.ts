// src/services/ai-analyzer.ts
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export interface AIProfileAnalysis {
  gamingClass: string;
  vibeDescription: string;
  hiddenTrait: string;
  abyssalAdvice: string;
}

export async function generateAIAnalysis(
  vibeData: any,
  achievementData: any,
  socialData: any,
  journeyData: any
): Promise<AIProfileAnalysis> {
  const prompt = `
    You are the "Steam Abyss Oracle", a witty, slightly sarcastic, but deeply insightful AI that analyzes Steam gaming profiles. 
    Your goal is to generate a unique, personalized summary based on the raw data provided. 
    Be creative, use gaming terminology, and lean into a "dark fantasy / mysterious abyss" theme, but keep it fun and shareable.

    Here is the user's data:
    - Account Age: ${vibeData.accountAgeDays} days
    - Total Games: ${vibeData.totalGames}
    - Total Playtime: ${vibeData.totalPlaytimeHours.toFixed(1)} hours
    - Backlog Ratio: ${vibeData.backlogRatio.toFixed(0)}% (games with 0 playtime)
    - Top Game Dominance: ${vibeData.topGameDominance.toFixed(0)}% of time spent in one game
    - Masochist Score: ${achievementData.totalMasochistAchievements} rare achievements (<5% global unlock)
    - Avg Completion: ${achievementData.averageCompletion.toFixed(0)}%
    - Total Friends: ${socialData.totalFriends}
    - Social Classification: ${socialData.classification}
    - Dormant Friends: ${socialData.dormantPercentage.toFixed(0)}%
    - Golden Era: ${journeyData.goldenEra ? journeyData.goldenEra.label : 'Unknown'}
    - Current Reality: ${journeyData.currentReality.overallContrast}

    Based on this data, generate a JSON object with exactly these 4 fields:
    1. "gamingClass": A highly creative, 2-4 word title (e.g., "The Backlog Necromancer", "The Cozy Completionist", "The Dormant Warlord").
    2. "vibeDescription": A 2-3 sentence witty roast or summary of their playstyle.
    3. "hiddenTrait": A 1-sentence observation about a contradiction or unique pattern in their data.
    4. "abyssalAdvice": A short, thematic piece of advice for their gaming future.
  `;

  try {
    // Use gemini-1.5-flash (or gemini-2.0-flash) for maximum speed and high rate limits
    const model = genAI.getGenerativeModel({ 
      model: "gemini-helium", 
      generationConfig: {
        responseMimeType: "application/json", // Forces strict JSON output natively
        temperature: 0.7,
      }
    });

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // Clean up any accidental markdown wrappers (Gemini is usually perfect, but this is a safe fallback)
    const cleanJson = responseText.replace(/^```json\n?|\n?```$/g, '').trim();
    
    return JSON.parse(cleanJson) as AIProfileAnalysis;
  } catch (error) {
    console.error("Gemini AI Analysis failed:", error);
    
    // Graceful fallback to deterministic data if AI fails
    return {
      gamingClass: vibeData.gamingClass || "The Enigma",
      vibeDescription: vibeData.vibeDescription || "The Abyss could not read your soul.",
      hiddenTrait: "Your data is a mystery to the machine.",
      abyssalAdvice: "The API is dormant. Try again later.",
    };
  }
}