import type { Platform } from './types';

export const PLATFORMS: Platform[] = ['linkedin', 'twitter', 'telegram'];

export const PLATFORM_LABELS: Record<Platform, string> = {
  linkedin: 'LinkedIn',
  twitter: 'X (Twitter)',
  telegram: 'Telegram',
};

export const PLATFORM_CHAR_LIMITS: Record<Platform, number | null> = {
  linkedin: 3000,
  twitter: 280,
  telegram: null,
};

export const STYLE_DIMENSION_LABELS: Record<string, string> = {
  formality: 'Formality',
  humour: 'Humour',
  storytelling: 'Storytelling',
  data_density: 'Data Density',
  cta_strength: 'CTA Strength',
};

export const MAX_POSTS_TO_FETCH = 100;
export const MAX_EXEMPLARS = 3;
export const QDRANT_COLLECTION = 'user_posts';
