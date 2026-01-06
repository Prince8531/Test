
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getProjectInsights = async (projectTitle: string, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an expert historian specializing in Thai royal projects. 
      Based on the following project: "${projectTitle}".
      Context provided: "${context}".
      Please provide 3 interesting facts or additional historical context about this project that a museum visitor might find fascinating. Keep it in Thai, respectful, and engaging. Return it as a bulleted list.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "ขออภัย ไม่สามารถดึงข้อมูลเพิ่มเติมได้ในขณะนี้";
  }
};

export const chatWithArchive = async (query: string, currentProject: string | null) => {
  try {
    const context = currentProject ? `The user is currently viewing information about: ${currentProject}.` : "The user is exploring the digital exhibition of Thai royal projects.";
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `${context} 
      As a virtual archive assistant, answer the user's question: "${query}". 
      Answer in Thai, professionally and respectfully.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "ขออภัย ระบบขัดข้องโปรดลองอีกครั้ง";
  }
};
