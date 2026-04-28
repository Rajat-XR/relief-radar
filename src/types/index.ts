export interface Need {
  id: string;
  title: string;
  category: string;
  urgency_level: number;
  location_keyword: string;
  required_skills: string[];
  summary: string;
  timestamp: string;
  coordinates?: [number, number];
}

export interface Volunteer {
  id: string;
  name: string;
  skills: string[];
  status: "Available" | "Deployed" | "Offline";
}

export interface MatchResult {
  volunteer: Volunteer;
  matchedSkills: string[];
  matchScore: number;
}

export interface GeminiNeedResponse {
  title: string;
  category: string;
  urgency_level: number;
  location_keyword: string;
  required_skills: string[];
  summary: string;
}
