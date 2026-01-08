import { Product } from '@/lib/store';

export const categories = [
  { id: 'all', name: 'All', nameEn: 'All' },
  { id: 'lips', name: 'Lips', nameEn: 'Lips' },
  { id: 'face', name: 'Face', nameEn: 'Face' },
  { id: 'eyes', name: 'Eyes', nameEn: 'Eyes' },
  { id: 'skincare', name: 'Skincare', nameEn: 'Skincare' },
  { id: 'fragrance', name: 'Fragrance', nameEn: 'Fragrance' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Velvet Rose Lipstick',
    nameEn: 'Velvet Rose Lipstick',
    description: 'A luxurious matte lipstick with a velvety finish. Long-lasting color that glides on smoothly.',
    price: 45000,
    discountedPrice: 5000,
    stock: 25,
    mainImageUrl: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1583241475880-083f84372725?w=800&h=800&fit=crop',
    ],
    category: 'lips',
    rating: 4.8,
    reviewCount: 234,
    isFeatured: true,
    isPopular: true,
    isNew: false,
  },
  {
    id: '2',
    name: 'Radiant Glow Foundation',
    nameEn: 'Radiant Glow Foundation',
    description: 'Buildable coverage foundation that creates a natural, luminous finish. Hydrating formula for all-day wear.',
    price: 78000,
    discountedPrice: 8000,
    stock: 40,
    mainImageUrl: 'https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=800&h=800&fit=crop',
    ],
    category: 'face',
    rating: 4.6,
    reviewCount: 189,
    isFeatured: true,
    isPopular: false,
    isNew: true,
  },
  {
    id: '3',
    name: 'Starlight Eyeshadow Palette',
    nameEn: 'Starlight Eyeshadow Palette',
    description: '12 dreamy shades ranging from soft neutrals to enchanting shimmer. Highly pigmented and blendable.',
    price: 95000,
    discountedPrice: 15000,
    stock: 18,
    mainImageUrl: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&h=800&fit=crop',
    ],
    category: 'eyes',
    rating: 4.9,
    reviewCount: 312,
    isFeatured: true,
    isPopular: true,
    isNew: false,
  },
  {
    id: '4',
    name: 'Hydra-Glow Serum',
    nameEn: 'Hydra-Glow Serum',
    description: 'Intensive hydrating serum with hyaluronic acid and vitamin C. Gives skin a dewy, youthful glow.',
    price: 120000,
    discountedPrice: 0,
    stock: 35,
    mainImageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&h=800&fit=crop',
    ],
    category: 'skincare',
    rating: 4.7,
    reviewCount: 156,
    isFeatured: false,
    isPopular: true,
    isNew: true,
  },
  {
    id: '5',
    name: 'Midnight Bloom Perfume',
    nameEn: 'Midnight Bloom Perfume',
    description: 'An enchanting fragrance with notes of jasmine, rose, and warm vanilla. Perfect for evening wear.',
    price: 185000,
    discountedPrice: 25000,
    stock: 12,
    mainImageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=800&fit=crop',
    ],
    category: 'fragrance',
    rating: 4.9,
    reviewCount: 98,
    isFeatured: true,
    isPopular: false,
    isNew: false,
  },
  {
    id: '6',
    name: 'Volumizing Mascara',
    nameEn: 'Volumizing Mascara',
    description: 'Dramatic volume and length with a clump-free formula. Waterproof and long-lasting.',
    price: 38000,
    discountedPrice: 0,
    stock: 50,
    mainImageUrl: 'https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=800&h=800&fit=crop',
    ],
    category: 'eyes',
    rating: 4.5,
    reviewCount: 267,
    isFeatured: false,
    isPopular: true,
    isNew: false,
  },
  {
    id: '7',
    name: 'Silky Blush Duo',
    nameEn: 'Silky Blush Duo',
    description: 'Two complementary blush shades for a natural flush. Buildable and seamlessly blendable.',
    price: 52000,
    discountedPrice: 7000,
    stock: 28,
    mainImageUrl: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=800&h=800&fit=crop',
    ],
    category: 'face',
    rating: 4.6,
    reviewCount: 145,
    isFeatured: false,
    isPopular: false,
    isNew: true,
  },
  {
    id: '8',
    name: 'Lip Gloss Set',
    nameEn: 'Lip Gloss Set',
    description: 'Collection of 4 glossy, non-sticky lip glosses in universally flattering shades.',
    price: 65000,
    discountedPrice: 10000,
    stock: 22,
    mainImageUrl: 'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=800&h=800&fit=crop',
    ],
    category: 'lips',
    rating: 4.4,
    reviewCount: 189,
    isFeatured: false,
    isPopular: true,
    isNew: false,
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.isFeatured);
};

export const getPopularProducts = (): Product[] => {
  return products.filter(p => p.isPopular);
};

export const getNewProducts = (): Product[] => {
  return products.filter(p => p.isNew);
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IQ', {
    style: 'currency',
    currency: 'IQD',
    minimumFractionDigits: 0,
  }).format(price);
};
