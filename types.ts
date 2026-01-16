
export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  sources?: GroundingChunk[];
}

export interface TaxDeadline {
  date: string;
  event: string;
  category: 'Federal' | 'Estadual' | 'Municipal';
}
