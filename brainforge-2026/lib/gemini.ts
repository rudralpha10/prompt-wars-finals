import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

// Initialize conditionally to avoid build-time errors
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
const model = genAI ? genAI.getGenerativeModel({ model: "gemini-pro" }) : null;

export interface GamePerformanceMetrics {
    reactionTime: number;
    accuracy: number; // 0-100
    mistakes: number;
    score: number;
    difficultyLevel: number;
}

export interface AdaptiveResponse {
    nextDifficulty: number;
    newChallenge: string;
    feedback: string;
    cognitiveInsight: string;
}

export async function generateAdaptiveResponse(input: {
    gameType: string;
    performanceMetrics: GamePerformanceMetrics;
}): Promise<AdaptiveResponse> {
    const { gameType, performanceMetrics } = input;

    const prompt = `
    Analyze the following game performance for a "${gameType}" brain training game:
    - Reaction Time: ${performanceMetrics.reactionTime}ms
    - Accuracy: ${performanceMetrics.accuracy}%
    - Mistakes: ${performanceMetrics.mistakes}
    - Score: ${performanceMetrics.score}
    - Current Difficulty: ${performanceMetrics.difficultyLevel}

    Based on this, act as a cognitive coach and provide:
    1. A recommended next difficulty level (number). If they did well (high accuracy, low mistakes), increase it (max +1). If they struggled, decrease or keep same.
    2. A short, specific "new challenge" or constraint for the next round description.
    3. Brief, encouraging feedback.
    4. A short cognitive insight explaining what skill is being improved.

    Return ONLY raw JSON with this structure, no markdown formatting:
    {
      "nextDifficulty": number,
      "newChallenge": "string",
      "feedback": "string",
      "cognitiveInsight": "string"
    }
  `;

    try {
        if (!model) {
            throw new Error("Gemini model not initialized. Check API key.");
        }
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up markdown code blocks if present to ensure valid JSON parsing
        const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();

        const parsed = JSON.parse(cleanText) as AdaptiveResponse;
        return parsed;
    } catch {
        // Return a safe fallback response in case of API or parsing errors
        return {
            nextDifficulty: performanceMetrics.difficultyLevel,
            newChallenge: "Focus on maintaining consistent accuracy.",
            feedback: "Great effort! Let's keep practicing to build neural pathways.",
            cognitiveInsight: "Repetition is key to neuroplasticity and skill acquisition."
        };
    }
}
