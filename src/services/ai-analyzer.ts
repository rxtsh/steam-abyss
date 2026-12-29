import Groq from 'groq-sdk';
import type { VibeCheckResult } from './vibe-check';
import type { AchievementAnalysisResult } from './achievements';
import type { SocialConstellationResult } from './social';
import type { JourneyResult } from './journey';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export interface AIProfileAnalysis {
  gamingClass: string;
  vibeDescription: string;
  hiddenTrait: string;
  abyssalAdvice: string;
  phase2Review: string;
  phase3Review: string;
  phase4Review: string;
  phase5Review: string;
  phase6Review: string;
}

export async function generateAIAnalysis(
  vibeData: VibeCheckResult,
  achievementData: AchievementAnalysisResult,
  socialData: SocialConstellationResult,
  journeyData: JourneyResult
): Promise<AIProfileAnalysis> {
  const prompt = `
    You are the "Steam Abyss Oracle", a razor-sharp, genuinely funny, Spotify Wrapped style roast writer who analyzes Steam profiles.
    Your job is to make the user laugh out loud at their own gaming habits while keeping it punchy and easy to read.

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

    Based on this data, generate a JSON object with exactly these 9 fields:
    1. "gamingClass": A funny, punchy 2 to 4 word title (e.g., "The Backlog Hoarder", "One Game Prisoner").
    2. "vibeDescription": A 2 sentence funny roast of their overall playstyle.
    3. "hiddenTrait": A 1 sentence funny observation about a contradiction in their stats.
    4. "abyssalAdvice": A short, witty piece of advice for their gaming future.
    5. "phase2Review": A 1 to 2 sentence funny roast of their achievements and completion rate.
    6. "phase3Review": A 1 to 2 sentence funny roast of their friend list and dormant friends.
    7. "phase4Review": A 1 to 2 sentence funny roast of their golden era and current gaming habits.
    8. "phase5Review": A 1 to 2 sentence Spotify Wrapped style summary of their past year on Steam.
    9. "phase6Review": A 2 sentence explanation of why their playstyle DNA looks the way it does based on their focus, backlog hoarding, completion, and social stats.

    Writing rules:
    - Write like a witty friend roasting them, not a formal AI.
    - Keep every field short, punchy, and easy to skim.
    - Avoid em-dashes, excessive hyphens, and cliché AI phrases.
  `;

  try {
    const completion = await groq.chat.completions.create({
      model: 'openai/gpt-oss-20b',
      messages: [
        {
          role: 'system',
          content: 'You respond strictly with valid JSON matching the requested schema.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    });

    const responseText = completion.choices[0]?.message?.content ?? '';
    const cleanJson = responseText.replace(/^```json\n?|\n?```$/g, '').trim();

    return JSON.parse(cleanJson) as AIProfileAnalysis;
  } catch (error) {
    console.error('Groq AI Analysis failed:', error);

    return {
      gamingClass: vibeData.gamingClass || 'The Enigma',
      vibeDescription: vibeData.vibeDescription || 'The Abyss could not read your soul.',
      hiddenTrait: 'Your data is a mystery to the machine.',
      abyssalAdvice: 'The API is dormant. Try again later.',
      phase2Review: 'Your trophy case remains sealed for now.',
      phase3Review: 'Your constellation is quiet in the dark.',
      phase4Review: 'The timeline waits for another reading.',
      phase5Review: 'Another year of promising yourself you will clear the backlog.',
      phase6Review: 'Your numbers tell a story of selective obsession and quiet nights.',
    };
  }
}
