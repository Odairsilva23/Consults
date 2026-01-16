
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from "../types";

const API_KEY = process.env.API_KEY || "";

export const getGeminiResponse = async (prompt: string, history: ChatMessage[] = []) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Prepare contents for generateContent (which doesn't use standard chat object for grounding sometimes)
  // or use the specific grounding setup
  
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }]
        })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: `Você é um assistente especializado em legislação tributária brasileira e normas da Receita Federal. 
        Forneça informações precisas sobre impostos (IRPF, IRPJ, CSLL, PIS, COFINS, IPI, ICMS, ISS), prazos, declarações e CNPJ.
        Sempre utilize a ferramenta de busca do Google para garantir dados atualizados (como a taxa SELIC ou novos decretos).
        Seja formal, técnico e cite fontes quando possível.`
      },
    });

    const text = response.text || "Desculpe, não consegui processar essa informação.";
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return {
      text,
      sources
    };
  } catch (error) {
    console.error("Erro na API Gemini:", error);
    throw error;
  }
};
