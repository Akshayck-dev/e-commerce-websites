export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  features: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum SortOption {
  Relevance = 'Relevance',
  PriceLowHigh = 'Price: Low to High',
  PriceHighLow = 'Price: High to Low',
  Newest = 'Newest'
}