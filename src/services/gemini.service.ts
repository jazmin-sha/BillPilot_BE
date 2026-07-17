import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

console.log("Gemini Key:", process.env.GEMINI_API_KEY);
export async function extractReceipt(imageBase64: string, mimeType: string) {
  let lastError;

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: [
          {
            inlineData: {
              mimeType,
              data: imageBase64,
            },
          },
          {
            text: `
You are an expert receipt parser.

Extract the receipt and return ONLY valid JSON.

Format:

{
  "restaurant": "",
  "items": [
    {
      "name": "",
      "quantity": 1,
      "price": 0
    }
  ],
  "cgst": 0,
  "sgst": 0,
  "serviceCharge": 0,
  "total": 0
}

Return only valid JSON.
`,
          },
        ],
      });

      const text = response.text ?? "";

      return text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();
    } catch (err: any) {
      lastError = err;

      if (err?.status !== 503) {
        throw err;
      }

      console.log(`Retry ${attempt}...`);

      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }

  throw lastError;
}
