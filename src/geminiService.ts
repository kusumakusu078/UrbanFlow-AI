import { GoogleGenAI } from "@google/genai";
import { FacilityState, AIRecommendation } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getOptimizationStrategies(state: FacilityState): Promise<AIRecommendation[]> {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY is missing. Using static fallbacks.");
    return [
      {
        type: 'REALLOCATION',
        title: 'Immediate Staff Shift',
        description: 'Move 1 staff member from Billing Desk to Reception A to alleviate the high predicted wait time.',
        impactScore: 85,
        confidence: 90
      }
    ];
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        As an AI specializing in Urban Facility Flow Optimization, analyze the following facility state:
        Service Points: ${JSON.stringify(state.servicePoints)}
        Global Metrics: ${JSON.stringify(state.globalMetrics)}

        Identify bottlenecks, predict potential surges, and recommend 3 specific, data-driven optimization strategies.
        Each strategy should account for staffing constraints and transaction complexity.
        
        Output the result as a raw JSON array of AIRecommendation objects (no markdown blocks):
        interface AIRecommendation {
          type: 'REALLOCATION' | 'PRIORITY_SHIFT' | 'WORKFLOW_ADJUSTMENT';
          title: string;
          description: string;
          impactScore: number; // 0-100
          confidence: number; // 0-100
        }
      `,
    });

    const text = response.text || "[]";
    const cleanedJson = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanedJson);
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return [];
  }
}
