export type Sender = 'user' | 'bot';

export interface MediaAttachment {
  type: 'video';
  title: string;
  url: string;
  description?: string;
}

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  timestamp: number;
  tone?: 'default' | 'alert' | 'celebrate';
  media?: MediaAttachment;
  isStreaming?: boolean;
}

export interface KnowledgeEntry {
  summary: string;
  highlights: string[];
  metrics?: string[];
  source: string;
}

export interface IntentDefinition {
  key: IntentKey;
  keywords: string[];
  secondary?: string[];
  responseType?: 'standard' | 'video';
}

export type IntentKey =
  | 'overview'
  | 'mission'
  | 'founders'
  | 'product'
  | 'problem'
  | 'compliance'
  | 'roadmap'
  | 'market'
  | 'competitors'
  | 'businessModel'
  | 'traction'
  | 'funding'
  | 'contact'
  | 'vision'
  | 'video';
