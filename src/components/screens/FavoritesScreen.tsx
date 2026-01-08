import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/lib/store';
import { products } from '@/data/products';

interface FavoritesScreenProps {
  onProductPress: (productId: string) => void;
}

export const FavoritesScreen = ({ onProductPress }: FavoritesScreenProps) => {
  const { favorites } = useStore();
  const favoriteProducts = products.filter(p => favorites.includes(p.id));

  if (favoriteProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center">
        <motion.div
          className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 15 }}
        >
          <Heart className="w-10 h-10 text-muted-foreground" />
        </motion.div>
        <h2 className="font-serif text-xl font-semibold text-foreground mb-2">
          No favorites yet
        </h2>
        <p className="text-muted-foreground text-sm max-w-[250px]">
          Tap the heart icon on products you love to save them here
        </p>
      </div>
    );
  }

  return (
    <div className="pb-28">
      {/* Header */}
      <header className="sticky top-0 z-40 px-5 pt-12 pb-4 bg-background/95 backdrop-blur-sm">
        <h1 className="font-serif text-2xl font-semibold text-foreground">Wishlist</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {favoriteProducts.length} {favoriteProducts.length === 1 ? 'item' : 'items'} saved
        </p>
      </header>

      {/* Products Grid */}
      <div className="px-5">
        <div className="grid grid-cols-2 gap-4">
          {favoriteProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * index }}
            >
              <ProductCard
                product={product}
                onPress={() => onProductPress(product.id)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
