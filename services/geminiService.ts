import { GoogleGenAI } from "@google/genai";

// Ensure API key is available
const API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateSaaSAdvice = async (userQuestion: string): Promise<string> => {
  if (!API_KEY) {
    return "Demo Mode: API Key missing. Connect your API key to chat with the SaaS Expert AI.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuestion,
      config: {
        systemInstruction: `You are a world-class B2B SaaS Strategic Consultant named "Finpay AI". 
        Your goal is to help founders understand metrics like MRR, Churn, LTV:CAC, and Growth Strategies.
        Keep answers concise, professional, and encouraging. Use Portuguese (Brazil).
        If the user asks about the course/product on the page, encourage them to click "Escalar Agora".`,
      },
    });

    return response.text || "Desculpe, não consegui processar sua pergunta agora.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Houve um erro temporário ao consultar o especialista virtual. Tente novamente.";
  }
};