import { GoogleGenAI, Type } from '@google/genai';
import type { GeminiNeedResponse } from '../types';

const NEEDS_SCHEMA = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: 'A concise title for the identified need' },
      category: {
        type: Type.STRING,
        description: 'Category of need. One of: Medical, Logistics, Food, Shelter, Communication, Rescue, Water, Counseling, Education, Infrastructure',
      },
      urgency_level: {
        type: Type.NUMBER,
        description: 'Urgency level from 1 (low) to 5 (critical)',
      },
      location_keyword: {
        type: Type.STRING,
        description: 'The location or area mentioned in the report',
      },
      required_skills: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: 'Skills needed to address this need (e.g., Medical, Driving, Food Distribution, First Aid, Communication, Logistics, Counseling)',
      },
      summary: {
        type: Type.STRING,
        description: 'A brief, clear summary of the need',
      },
    },
    required: ['title', 'category', 'urgency_level', 'location_keyword', 'required_skills', 'summary'],
  },
};

const SYSTEM_PROMPT = `You are an AI assistant for Relief Radar, an NGO disaster relief coordination system.
Your job is to parse messy, unstructured field reports and extract structured needs data.
You MUST respond ONLY with valid JSON — no markdown, no commentary, no code fences.

For each distinct need found in the text, output a JSON array of objects with EXACTLY these fields:
- "title": string — A concise, actionable title
- "category": string — One of: Medical, Logistics, Food, Shelter, Communication, Rescue, Water, Counseling, Education, Infrastructure
- "urgency_level": number — 1 (routine) to 5 (life-threatening). Use keywords like "ASAP", "urgent", "critical" to judge.
- "location_keyword": string — The most specific location or area mentioned
- "required_skills": string[] — Skills needed. Choose from: Medical, Driving, Logistics, Food Distribution, First Aid, Communication, Counseling
- "summary": string — A clear one-sentence summary

Be thorough — a single report may contain multiple distinct needs. Parse each one separately.
Output ONLY the JSON array. No other text.`;

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

function isRetryableError(err: unknown): boolean {
  if (err instanceof Error) {
    const msg = err.message || '';
    return msg.includes('503') || msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('SERVICE_UNAVAILABLE');
  }
  return false;
}

async function callGemma(ai: GoogleGenAI, text: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: 'gemma-4-31b-it',
    contents: `Parse the following field report and extract all needs:\n\n${text}`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: NEEDS_SCHEMA,
      systemInstruction: SYSTEM_PROMPT,
    },
  });

  const responseText = response.text;
  if (!responseText) {
    throw new Error('Empty response from Gemma 4 API');
  }
  return responseText;
}

export async function parseFieldReport(
  text: string
): Promise<GeminiNeedResponse[]> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Gemini API key is not configured. Set VITE_GEMINI_API_KEY in your .env file.');
  }
  const ai = new GoogleGenAI({ apiKey });

  let responseText: string;

  try {
    responseText = await callGemma(ai, text);
  } catch (firstError) {
    // Self-healing: retry once on 503/429 after 2s
    if (isRetryableError(firstError)) {
      console.warn('[Relief Radar] API rate-limited or unavailable. Retrying in 2s...');
      await delay(2000);
      try {
        responseText = await callGemma(ai, text);
      } catch {
        throw new Error('System busy — our AI servers are under heavy load. Please try again in a moment.');
      }
    } else {
      throw firstError;
    }
  }

  // Robust JSON extraction — Gemma sometimes appends extra text after valid JSON
  const parsed = extractJSON(responseText);
  return parsed;
}

function extractJSON(raw: string): GeminiNeedResponse[] {
  // Strip markdown code fences if present
  let cleaned = raw.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*\n?/, '').replace(/\n?```\s*$/, '');
  }

  // Try direct parse first
  try {
    return JSON.parse(cleaned);
  } catch {
    // Find the JSON array boundaries
    const start = cleaned.indexOf('[');
    const end = cleaned.lastIndexOf(']');
    if (start !== -1 && end !== -1 && end > start) {
      return JSON.parse(cleaned.substring(start, end + 1));
    }
    throw new Error('Failed to parse AI response. Please try again.');
  }
}
