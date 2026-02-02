// Types matching Vova's scraper schema
export interface Seller {
  name: string;
  rating: number;
  salesCount: number;
  location: string;
  responseTime?: string;
}

export interface Platform {
  name: 'vinted' | 'depop' | 'ebay' | 'therealreal' | 'vestiaire';
  shippingPolicy: string;
  fees?: number;
}

export interface Product {
  id: string;
  source: 'ralphlauren' | 'vinted' | 'depop' | 'ebay' | 'therealreal' | 'vestiaire';
  title: string;
  price: number;
  currency: string;
  condition?: 'new' | 'like-new' | 'excellent' | 'good' | 'fair';
  images: string[];
  seller?: Seller;
  platform?: Platform;
  verified: boolean; // Ralph Lauren authentication
  category: string;
  size?: string;
  description: string;
  region: 'UK' | 'US' | 'EU';
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  products?: Product[];
  timestamp: Date;
}
