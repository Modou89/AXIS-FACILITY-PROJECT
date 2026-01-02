
import { GoogleGenAI, Type } from "@google/genai";

// Initialize the Google GenAI client using the API key directly from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateFacilityAudit = async (sector: string, problem: string, lang: 'fr' | 'en') => {
  const prompt = `Act as a senior Facility Management consultant. A potential client in the ${sector} sector says: "${problem}". Provide a professional, concise diagnostic (3 points) and a suggested strategy to reduce OPEX/Risks. Respond in ${lang === 'fr' ? 'French' : 'English'}. Format as JSON.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnostic: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 diagnostic points'
            },
            strategy: {
              type: Type.STRING,
              description: 'Suggested strategy'
            }
          },
          required: ['diagnostic', 'strategy']
        }
      }
    });

    // Directly access the text property of the response object.
    const text = response.text || '{}';
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
