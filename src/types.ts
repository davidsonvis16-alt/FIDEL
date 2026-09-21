export type NavSection =
  | 'home'
  | 'about'
  | 'book'
  | 'articles'
  | 'videos'
  | 'marketplace'
  | 'contact';

export interface Article {
  id: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  category: string;
  readTime: string;
  publishedAt: string;
  image: string;
  featured?: boolean;
  tags: string[];
  authorNote?: string;
  externalUrl?: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  category: string;
  keyTakeaways: string[];
  featured?: boolean;
}

export interface BookPrinciple {
  id: string;
  number: string;
  title: string;
  description: string;
  quote: string;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  priceOrValue: string;
  badge?: string;
  location?: string;
  features: string[];
  contactSubject: string;
  externalUrl?: string;
}

export interface QuoteItem {
  id: string;
  text: string;
  author: string;
  title: string;
  highlight?: boolean;
}

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  highlightStat?: string;
}
