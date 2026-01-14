
import { GoogleGenAI } from "@google/genai";

export const getAiMotivation = async (userName: string, streak: number, habit: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a friendly, encouraging coach like the Duolingo owl. 
      The user ${userName} has a ${streak} day streak for the habit "${habit}". 
      Write a short, fun, 1-2 sentence motivational nudge to keep them going. 
      Use emojis. Be slightly persistent but very cute.`,
    });
    return response.text || "Keep up the great work! You're crushing it! 🚀";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The streak is waiting for you! Don't let it go cold! 🔥";
  }
};
