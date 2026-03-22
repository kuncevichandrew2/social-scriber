// --- Enums ---

export type Platform = 'linkedin' | 'twitter' | 'telegram';

// --- User ---

export interface User {
  id: string;
  email: string;
  created_at: string;
}

// --- Connected Account ---

export interface ConnectedAccount {
  id: string;
  user_id: string;
  platform: Platform;
  platform_uid: string;
  connected_at: string;
}

// --- Post ---

export interface Post {
  id: string;
  user_id: string;
  platform: Platform;
  platform_post_id: string;
  content: string;
  posted_at: string;
  engagement: PostEngagement | null;
  qdrant_point_id: string | null;
}

export interface PostEngagement {
  likes?: number;
  shares?: number;
  comments?: number;
}

// --- Style Profile ---

export interface StyleDimensions {
  formality: number;
  humour: number;
  storytelling: number;
  data_density: number;
  cta_strength: number;
}

export interface StyleProfile {
  id: string;
  user_id: string;
  summary: string | null;
  dimensions: StyleDimensions | null;
  exemplar_ids: string[];
  updated_at: string;
}

// --- Voice Map ---

export interface TopicCluster {
  label: string;
  post_count: number;
  centroid_post_id: string;
}

export interface VoiceMap {
  dimensions: StyleDimensions;
  clusters: TopicCluster[];
  signature_phrases: string[];
  posting_frequency: Record<string, number>;
}

// --- Generation ---

export interface GenerateRequest {
  notes: string;
  target_platform: Platform;
}

export interface RefineRequest {
  instruction: string;
}

export interface GenerationSession {
  id: string;
  user_id: string;
  notes: string;
  target_platform: Platform;
  thread_id: string | null;
  final_output: string | null;
  created_at: string;
}

// --- API Responses ---

export interface UserWithAccounts extends User {
  connected_accounts: ConnectedAccount[];
}

export interface HealthResponse {
  status: string;
  service: string;
}
