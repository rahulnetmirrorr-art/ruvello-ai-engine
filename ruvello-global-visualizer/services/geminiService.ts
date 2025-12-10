import { GoogleGenAI } from "@google/genai";
import { Stone, StoneCategory, Surface } from "../types";

const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const generateStoneVisualization = async (
  file: File,
  stone: Stone,
  surfaces: Surface[]
): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key is missing. Please check your environment configuration.");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Construct the prompt based on user selection
    const surfaceString = surfaces.join(', ');
    const prompt = `Using this uploaded interior photo, apply ${stone.name} (${stone.category}) material to the following surfaces: ${surfaceString}. Keep all furniture, lighting, and camera angle exactly the same. Create a photorealistic result with proper texture, lighting, and reflections appropriate for polished stone surfaces.`;

    const imagePart = await fileToGenerativePart(file);

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          imagePart,
          { text: prompt }
        ]
      },
    });

    // Extract the generated image
    // The model typically returns the generated image in the candidates
    const parts = response.candidates?.[0]?.content?.parts;
    
    if (!parts) {
      throw new Error("No content generated.");
    }

    // Look for inlineData which represents the image
    const generatedImagePart = parts.find(part => part.inlineData);
    
    if (generatedImagePart && generatedImagePart.inlineData) {
      return `data:${generatedImagePart.inlineData.mimeType || 'image/png'};base64,${generatedImagePart.inlineData.data}`;
    }
    
    throw new Error("The API response did not contain a valid image.");

  } catch (error) {
    console.error("Gemini API Error:", error);
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("An unexpected error occurred during generation.");
  }
};
