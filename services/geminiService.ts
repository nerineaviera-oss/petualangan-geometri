import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key is missing. AI features will not work.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const askGeminiTutor = async (userQuestion: string): Promise<string> => {
  const client = getClient();
  if (!client) {
    return "Maaf, Si Pintar sedang istirahat (API Key hilang).";
  }

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuestion,
      config: {
        systemInstruction: "Kamu adalah 'Si Pintar', asisten guru yang ramah dan ceria untuk anak kelas 2 SD. Kamu menjelaskan tentang matematika (bangun datar dan bangun ruang) dengan bahasa yang sangat sederhana, penuh semangat, dan mudah dimengerti anak kecil. Gunakan emoji. Jawabanmu harus singkat (maksimal 3 kalimat). Jika ditanya hal di luar matematika dasar, arahkan kembali ke topik belajar dengan sopan.",
      }
    });
    
    return response.text || "Maaf, Si Pintar tidak bisa menjawab sekarang.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Waduh, ada masalah koneksi. Coba tanya lagi ya!";
  }
};