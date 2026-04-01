import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const analyzeImage = async (filePath: string) => {
  try {
    const base64ImageFile = fs.readFileSync(filePath, {
      encoding: "base64",
    });

    
    const ext = path.extname(filePath).toLowerCase();
    let mimeType = "image/jpeg";
    if (ext === ".png") mimeType = "image/png";
    if (ext === ".webp") mimeType = "image/webp";

    const contents = [
      {
        inlineData: {
          mimeType,
          data: base64ImageFile,
        },
      },
      {
        text: `
        Analyze the image and return ONLY a JSON object.
        Do not include explanation.

        Format:
        {
          "name": "food name",
          "calories": number
        }
        `,
      },
    ];

    const config = {
      responseMimeType: "application/json",
      responseJsonSchema: {
        type: "object",
        properties: {
          name: { type: "string" },
          calories: { type: "number" },
        },
        required: ["name", "calories"],
      },
    };

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config,
    });

    console.log("Gemini raw:", response.text);

    let text = response.text.trim();

    if (text.startsWith("```")) {
      text = text.replace(/```json|```/g, "").trim();
    }

    return JSON.parse(text);
  } catch (error) {
    console.log("Gemini Error:", error);
    throw error;
  }
};