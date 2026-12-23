export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Step {
  number: number;
  title: string;
  description: string;
  icon: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  smsQuota: string;
  description: string;
  highlighted: boolean;
  badge?: string;
  features?: string[];
}

export interface Testimonial {
  id: string;
  /** Only true for a real customer who agreed to be quoted. Unverified entries never show on the live site. */
  verified: boolean;
  quote: string;
  name: string;
  title: string;
  businessType: string;
  rating: number;
  avatarSrc: string;
}

export interface Industry {
  name: string;
  icon: string;
  detail?: string;
}

export interface ValueProposition {
  icon: string;
  title: string;
  description: string;
}

export interface SmsMessage {
  id: string;
  direction: 'sent' | 'received';
  message: string;
  timestamp: string;
  ratingBadge?: { value: number; sentiment: 'positive' | 'negative' };
}

export interface SmsConversation {
  label: string;
  messages: SmsMessage[];
}

export interface NavLink {
  label: string;
  href: string;
}
