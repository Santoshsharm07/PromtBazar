export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon?: string;
};

export type PromptPack = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  category: string; // slug of category
  tags: string[];
  tools: string[]; // e.g. "ChatGPT", "Midjourney"
  language: "English" | "Hindi/Hinglish";
  promptCount: number;
  freePromptCount: number;
  isPremium: boolean;
  price: number;
  rating: number;
  thumbnail: string;
  beforeImage?: string;
  afterImage?: string;
  beforeText?: string;
  afterText?: string;
  samplePrompts: Prompt[];
  lockedPromptsCount: number;
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
};

export type Prompt = {
  id: string;
  title: string;
  text: string;
  isLocked: boolean;
};

export type User = {
  id: string;
  name: string;
  email: string;
  plan: "Free" | "All Access";
  savedPromptIds: string[];
  purchasedPlanId?: string;
};
