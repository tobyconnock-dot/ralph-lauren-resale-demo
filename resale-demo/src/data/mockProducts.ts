import type { Product } from '../types/Product';

// Mock product data structured like Vova's scraper output
export const mockProducts: Product[] = [
  // NEW Ralph Lauren product
  {
    id: 'rl-001',
    source: 'ralphlauren',
    title: 'Denim Dungaree Jacket',
    price: 285,
    currency: '£',
    condition: 'new',
    images: ['/images/rl-new-jacket.avif'],
    verified: true,
    category: 'Outerwear',
    size: 'M',
    description: 'Polo Ralph Lauren - Mendez Wsh',
    region: 'UK',
  },

  // RESALE - Vinted
  {
    id: 'vinted-001',
    source: 'vinted',
    title: 'Original Rare Vintage Polo Ralph Lauren Authentic Dungarees Denim Trucker Jacket',
    price: 85,
    currency: '$',
    condition: 'excellent',
    images: ['/images/jacket-1.jpg'],
    seller: {
      name: 'vintage_finds',
      rating: 4.9,
      salesCount: 230,
      location: 'London, UK',
      responseTime: '24h',
    },
    platform: {
      name: 'vinted',
      shippingPolicy: 'Ships within 3 business days',
      fees: 5,
    },
    verified: true,
    category: 'Outerwear',
    size: 'M',
    description: 'Authentic vintage dungarees style trucker jacket',
    region: 'UK',
  },

  // RESALE - Depop
  {
    id: 'depop-001',
    source: 'depop',
    title: 'Polo Ralph Lauren Men\'s Wheeler Wash Trucker Jacket',
    price: 120,
    currency: '$',
    condition: 'like-new',
    images: ['/images/jacket-2.jpg'],
    seller: {
      name: 'rl_collector',
      rating: 5.0,
      salesCount: 50,
      location: 'New York, NY',
      responseTime: '12h',
    },
    platform: {
      name: 'depop',
      shippingPolicy: 'Fast shipping available',
      fees: 10,
    },
    verified: true,
    category: 'Outerwear',
    size: 'L',
    description: 'Premium Wheeler wash denim trucker jacket',
    region: 'US',
  },

  // RESALE - eBay
  {
    id: 'ebay-001',
    source: 'ebay',
    title: 'Ralph Lauren Denim Jacket (Rare)',
    price: 95,
    currency: '$',
    condition: 'good',
    images: ['/images/jacket-3.jpg'],
    seller: {
      name: 'denim_deals',
      rating: 4.2,
      salesCount: 180,
      location: 'Los Angeles, CA',
      responseTime: '48h',
    },
    platform: {
      name: 'ebay',
      shippingPolicy: 'Standard shipping',
      fees: 0,
    },
    verified: false,
    category: 'Outerwear',
    size: 'M',
    description: 'Rare RL denim jacket in good condition',
    region: 'US',
  },
];

// Mock conversational responses
export const mockConversations: Record<string, string> = {
  'denim jacket': 'I found 4 options for you - 1 new from Ralph Lauren and 3 authenticated resale pieces. The resale options can save you up to 67% while still guaranteeing authenticity.',
  'vintage': 'Great taste! I found several vintage Ralph Lauren pieces that have been authenticated.',
  'rugby shirt': 'Rugby shirts are having a moment! Let me show you both new and vintage options.',
  default: 'Let me search our collection and authenticated resale partners for you...',
};
