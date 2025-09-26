export type ResourceCategory = "Stress" | "Anxiety" | "Sleep" | "General";
export type ResourceType = "Text" | "Video" | "Audio";
export type ResourceLanguage = "English" | "Hindi" | "Bengali" | "Kashmiri";

export interface Resource {
  id: string;
  title: string;
  description: string;
  content: string; // Detailed content for AI analysis
  category: ResourceCategory;
  type: ResourceType;
  language: ResourceLanguage;
  thumbnailId: string; // a reference to placeholder-images.json
  contentUrl?: string; // For videos/audio
}

export interface EnrichedResource extends Resource {
  thumbnailUrl: string;
  thumbnailAiHint: string;
}

export type Counselor = {
  id: string;
  name: string;
  phone: string;
  specialization: string;
  email: string;
};
