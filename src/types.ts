export interface Recording {
  id: string;
  timestamp: number;
  originalAudio?: string; // base64
  generatedMusic?: string; // blob URL or base64
  prompt: string;
  status: 'raw' | 'processing' | 'completed' | 'failed';
  coverArtUrl?: string;
}

export type AppState = 'auth' | 'onboarding' | 'dashboard' | 'studio' | 'library' | 'pricing' | 'presets' | 'distribution' | 'royalties' | 'coverart' | 'daw' | 'plugins' | 'tools' | 'video' | 'logo' | 'collabs' | 'marketing' | 'instruments';
