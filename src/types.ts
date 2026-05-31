export interface MemoryPhoto {
  id: string;
  url: string;
  caption: string;
  date?: string;
  category?: string;
}

export interface Compliment {
  id: string;
  text: string;
  icon: string; // Lucide icon name
  subtitle?: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  color: string; // Tailwind color name like 'pink', 'purple', etc.
  category: string;
}

export interface SecretEnvelope {
  id: string;
  title: string;
  emoji: string;
  content: string;
  style: string; // lavender, rose, mint, sky
}

export interface WheelItem {
  id: string;
  type: 'Fun Memory' | 'Cute Sticker' | 'Inside Joke' | 'Big Thank You' | 'A Million Compliments' | 'Random Wish';
  title: string;
  content: string;
  emoji: string;
}

export interface ScrapbookPage {
  id: string;
  title: string;
  date?: string;
  note: string;
  photoUrl?: string;
  stickers: string[]; // ['star', 'heart', 'hug', 'rainbow', etc.]
  bgStyle: string; // pink, lavender, warm, sky
  tilt?: number;
}

export interface HappinessContent {
  id: string;
  message: string;
  illustration: string; // emoji or design style
  actionText: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StarWish {
  id: string;
  title: string;
  message: string;
  type: 'wish' | 'memory' | 'compliment' | 'thanks';
  x: number; // percentage width
  y: number; // percentage height
  size: number; // star size in px
}

export interface UserCustomData {
  friendName: string;
  yourName: string;
  relationshipName: string; // e.g. "partners in crime"
  accentPalette: 'pink-lavender' | 'mint-sky' | 'coral-rose';
  memoryPhotos: MemoryPhoto[];
  compliments: Compliment[];
  timeline: TimelineEvent[];
  envelopes: SecretEnvelope[];
  wheelItems: WheelItem[];
  scrapbook: ScrapbookPage[];
  happiness: HappinessContent[];
  quiz: QuizQuestion[];
  starWishes: StarWish[];
  reasons: string[];
}
