import { Product } from './types';

export const STORE_NAME = "Stellar";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Void Hoodie',
    price: 179.99,
    category: 'Apparel',
    rating: 4.9,
    reviews: 84,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', // Placeholder hoodie
    description: 'The Void Hoodie is engineered with adaptive thermal fabric that regulates body temperature. Features a hidden HUD pocket and water-resistant nano-coating.',
    features: ['Adaptive Thermal Tech', 'Nano-coating', 'HUD Pocket', 'Stealth Black']
  },
  {
    id: '2',
    name: 'Aura Sneakers',
    price: 249.00,
    category: 'Apparel',
    rating: 4.7,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', // Placeholder sneakers
    description: 'Walk on air. The Aura Sneakers feature gravity-dampening soles and self-lacing technology powered by a 2-week battery.',
    features: ['Gravity Dampening', 'Self-Lacing', '2-Week Battery', 'Breathable Mesh']
  },
  {
    id: '3',
    name: 'Nova-Pods',
    price: 399.99,
    category: 'Electronics',
    rating: 4.8,
    reviews: 342,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Experience sound in 4D. Nova-Pods offer neural-link compatible audio with absolute noise cancellation and a titanium alloy chassis.',
    features: ['Neural-Link Ready', 'Titanium Chassis', 'Absolute ANC', '80h Battery']
  },
  {
    id: '4',
    name: 'Quantum Watch',
    price: 499.50,
    category: 'Electronics',
    rating: 4.9,
    reviews: 120,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Time is relative. The Quantum Watch syncs with atomic clocks worldwide and monitors your vitals with medical-grade precision.',
    features: ['Atomic Sync', 'Vitals Monitoring', 'Sapphire Glass', 'Holographic UI']
  },
  {
    id: '5',
    name: 'Chrono-Drive X1',
    price: 350.00,
    category: 'Apparel',
    rating: 4.6,
    reviews: 55,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'A bomber jacket designed for the urban nomad. Reinforced with Kevlar stitching and features integrated solar charging panels on the shoulders.',
    features: ['Kevlar Stitching', 'Solar Charging', 'Modular Pockets', 'Windproof']
  },
  {
    id: '6',
    name: 'Cyber-Shades',
    price: 799.00,
    category: 'Electronics',
    rating: 5.0,
    reviews: 28,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Augmented reality in a sleek form factor. Overlay navigation, messages, and biometrics directly onto your field of view.',
    features: ['AR Overlay', 'Bone Conduction Audio', '12h Battery', 'Tint Control']
  },
  {
    id: '7',
    name: 'Zero-G Backpack',
    price: 299.99,
    category: 'Accessories',
    rating: 4.5,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Feel weightless. The Zero-G suspension system redistributes load weight, making 50lbs feel like 10lbs.',
    features: ['Zero-G Suspension', 'Anti-Theft', 'Waterproof', 'Laptop Vault']
  },
  {
    id: '8',
    name: 'Nebula Projector',
    price: 149.00,
    category: 'Electronics',
    rating: 4.3,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', // Using a generic laptop/tech image for projector
    description: 'Turn any surface into a portal. This pocket-sized 4K projector features 360-degree sound and built-in streaming apps.',
    features: ['4K Resolution', '360 Sound', 'Pocket Sized', 'Auto-Keystone']
  }
];

export const CATEGORIES = ['All', 'Apparel', 'Electronics', 'Accessories', 'Gadgets'];