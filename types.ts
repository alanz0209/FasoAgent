
export interface Message {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
  groundingSources?: Array<{
    title: string;
    uri: string;
  }>;
  generatedImageUrl?: string;
  isGeneratingImage?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  date: number; // timestamp
  messages: Message[];
}

export interface TrustedSource {
  name: string;
  category: 'Presse' | 'Radio' | 'TV' | 'Agence';
  description: string;
  url?: string;
}

export interface HeritageSite {
  id: string;
  name: string;
  location: string;
  description: string;
  imageUrl?: string; // Optional to allow AI generation if missing
  tags: string[];
  websiteUrl?: string; // Kept for backward compatibility or primary link
  detailedDescription?: string;
  externalLinks?: Array<{
    label: string;
    url: string;
  }>;
  museumUrl?: string;
}

export interface RadioStation {
  id: string;
  name: string;
  frequency: string;
  description: string;
  website?: string;
  listenUrl?: string; // Lien direct audio
  watchUrl?: string;  // Lien direct TV
  color: string;
}

export interface WeatherData {
  temperature: number;
  weatherCode: number;
  description: string;
  isDay: boolean;
  windSpeed: number; // km/h
  humidity: number; // %
}

// --- NEW TYPES FOR SUPER APP FEATURES ---

export interface Region {
  id: string;
  name: string;
  capital: string;
  climate: string;
  description: string;
  population: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index
  explanation: string;
}

export interface Pharmacy {
  name: string;
  location: string;
  phone?: string;
}

export enum ViewState {
  CHAT = 'CHAT',
  HERITAGE = 'HERITAGE',
  RADIOS = 'RADIOS',
  ABOUT = 'ABOUT',
  PHARMACIES = 'PHARMACIES',
  QUIZ = 'QUIZ',
  HUB = 'HUB',
  ARTISANS = 'ARTISANS',
  GOV_SERVICES = 'GOV_SERVICES',
  PROFILE = 'PROFILE',
  EMERGENCY = 'EMERGENCY',
  MARKET = 'MARKET',
  EDUCATION = 'EDUCATION',
  KNOWLEDGE = 'KNOWLEDGE'
}

export interface Artisan {
  id: string;
  name: string;
  specialty: string;
  city: string;
  description: string;
  contact: string;
  isVerified: boolean;
  tags: string[];
}

export interface GovService {
  id: string;
  title: string;
  category: 'Documents' | 'Taxes' | 'Santé' | 'Éducation';
  description: string;
  steps: string[];
  links: Array<{ label: string, url: string }>;
}

export interface UserProfile {
  name: string;
  city: string;
  preferredLanguage: 'fr' | 'mo' | 'di' | 'fu';
  interests: string[];
}

export interface EmergencyContact {
  id: string;
  name: string;
  number: string;
  category: 'Sécurité' | 'Santé' | 'Secours' | 'Social';
  description?: string;
}

export interface MarketPrice {
  item: string;
  unit: string;
  price: number;
  city: string;
  lastUpdate: string;
  trend: 'up' | 'down' | 'stable';
}

export interface EducationModule {
  level: 'CEP' | 'BEPC' | 'BAC';
  subjects: string[];
}
