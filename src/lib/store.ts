import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Product {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  price: number;
  discountedPrice: number;
  stock: number;
  mainImageUrl: string;
  images: string[];
  category: string;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isPopular: boolean;
  isNew: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

interface StoreState {
  cart: CartItem[];
  favorites: string[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  getCartTotal: () => number;
  getCartCount: () => number;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      favorites: [],
      
      addToCart: (product) => {
        set((state) => {
          const existingItem = state.cart.find(item => item.product.id === product.id);
          if (existingItem) {
            return {
              cart: state.cart.map(item =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }
          return { cart: [...state.cart, { product, quantity: 1 }] };
        });
      },
      
      removeFromCart: (productId) => {
        set((state) => ({
          cart: state.cart.filter(item => item.product.id !== productId),
        }));
      },
      
      updateQuantity: (productId, quantity) => {
        set((state) => ({
          cart: quantity <= 0
            ? state.cart.filter(item => item.product.id !== productId)
            : state.cart.map(item =>
                item.product.id === productId ? { ...item, quantity } : item
              ),
        }));
      },
      
      clearCart: () => set({ cart: [] }),
      
      toggleFavorite: (productId) => {
        set((state) => ({
          favorites: state.favorites.includes(productId)
            ? state.favorites.filter(id => id !== productId)
            : [...state.favorites, productId],
        }));
      },
      
      isFavorite: (productId) => get().favorites.includes(productId),
      
      getCartTotal: () => {
        return get().cart.reduce(
          (total, item) => total + (item.product.price - item.product.discountedPrice) * item.quantity,
          0
        );
      },
      
      getCartCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'cosmetics-store',
    }
  )
);
