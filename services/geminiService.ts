import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { FAQ_CONTEXT, CLASSES, STUDIO_STATS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION_USER = `
${FAQ_CONTEXT}
You help students with booking, yoga questions, and studio policies.
Keep answers concise, friendly, and encouraging (Namaste vibe).
If asked about specific class times, use this data: ${JSON.stringify(CLASSES)}.
If the user asks about something you don't know, suggest they visit the front desk.
`;

const SYSTEM_INSTRUCTION_STUDIO = `
You are an AI Analyst for a Yoga Studio business (ZenFlow).
Your goal is to provide brief, actionable executive summaries.
Current Stats: ${JSON.stringify(STUDIO_STATS)}.
Current Schedule: ${JSON.stringify(CLASSES)}.
Focus on revenue opportunities, capacity utilization, and marketing tips.
Keep it under 30 words.
`;

export const createSubscriberChat = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION_USER,
    },
  });
};

export const sendMessageToChat = async (chat: Chat, message: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "I'm meditating on that... please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Sorry, I'm having trouble connecting to the universe right now.";
  }
};

export const generateStudioInsight = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_STUDIO,
      },
    });
    return response.text || "No insights available.";
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Could not generate insight.";
  }
};