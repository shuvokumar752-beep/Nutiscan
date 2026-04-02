import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { UserProfile, AnalysisResult } from "../types";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey });

const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    productName: { type: Type.STRING, description: "The name of the food product if found." },
    healthScore: { type: Type.NUMBER, description: "Overall health score from 0 to 100." },
    evaluation: { type: Type.STRING, enum: ["healthy", "moderate", "unhealthy"], description: "Overall health evaluation." },
    nutrients: {
      type: Type.OBJECT,
      properties: {
        calories: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            value: { type: Type.NUMBER },
            unit: { type: Type.STRING },
            status: { type: Type.STRING, enum: ["low", "moderate", "high"] }
          }
        },
        sugar: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            value: { type: Type.NUMBER },
            unit: { type: Type.STRING },
            status: { type: Type.STRING, enum: ["low", "moderate", "high"] }
          }
        },
        sodium: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            value: { type: Type.NUMBER },
            unit: { type: Type.STRING },
            status: { type: Type.STRING, enum: ["low", "moderate", "high"] }
          }
        },
        fat: {
          type: Type.OBJECT,
          properties: {
            total: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                value: { type: Type.NUMBER },
                unit: { type: Type.STRING },
                status: { type: Type.STRING, enum: ["low", "moderate", "high"] }
              }
            },
            saturated: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                value: { type: Type.NUMBER },
                unit: { type: Type.STRING },
                status: { type: Type.STRING, enum: ["low", "moderate", "high"] }
              }
            },
            trans: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                value: { type: Type.NUMBER },
                unit: { type: Type.STRING },
                status: { type: Type.STRING, enum: ["low", "moderate", "high"] }
              }
            }
          }
        },
        protein: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            value: { type: Type.NUMBER },
            unit: { type: Type.STRING },
            status: { type: Type.STRING, enum: ["low", "moderate", "high"] }
          }
        },
        carbohydrates: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            value: { type: Type.NUMBER },
            unit: { type: Type.STRING },
            status: { type: Type.STRING, enum: ["low", "moderate", "high"] }
          }
        }
      }
    },
    hiddenIngredients: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          warning: { type: Type.STRING },
          risk: { type: Type.STRING }
        }
      }
    },
    simpleExplanation: { type: Type.STRING, description: "A beginner-friendly explanation of the health impact." },
    personalizedSuggestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggestions based on user goals." },
    localFoodWarnings: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Warnings relevant to local products (Bangladesh focus)." },
    localAlternatives: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Local healthier alternative foods." }
  },
  required: ["healthScore", "evaluation", "nutrients", "hiddenIngredients", "simpleExplanation", "personalizedSuggestions"]
};

export async function analyzeNutritionLabel(
  imageBase64: string,
  userProfile: UserProfile
): Promise<AnalysisResult> {
  const prompt = `
    Analyze the provided nutrition label image and extract nutritional information.
    The user is ${userProfile.age} years old, weighs ${userProfile.weight}kg, is ${userProfile.height}cm tall, and has a goal of ${userProfile.healthGoal}.
    
    Tasks:
    1. Extract key nutrients (Calories, Sugar, Sodium, Fat, Saturated Fat, Trans Fat, Protein, Carbohydrates).
    2. Evaluate health score (0-100) and overall status (healthy, moderate, unhealthy).
    3. Detect hidden or harmful ingredients (e.g., High Fructose Corn Syrup, Artificial Preservatives, Trans Fats).
    4. Provide a simple, beginner-friendly explanation of the health impact.
    5. Offer personalized suggestions based on the user's health goal.
    6. Include specific warnings and alternatives relevant to local products in Bangladesh, if applicable.
    7. Support multiple languages (English, Bangla, Hindi) if the label is in those languages.
    
    Return the result in JSON format matching the provided schema.
  `;

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: imageBase64.split(",")[1] || imageBase64,
            },
          },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: ANALYSIS_SCHEMA,
    },
  });

  const result = JSON.parse(response.text || "{}");
  return result as AnalysisResult;
}
