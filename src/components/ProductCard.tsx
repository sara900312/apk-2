import { motion } from 'framer-motion';
import { Star, Heart, ShoppingBag } from 'lucide-react';
import { Product, useStore } from '@/lib/store';
import { formatPrice } from '@/data/products';
import { soundManager } from '@/lib/sounds';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
}

export const ProductCard = ({ product, onPress }: ProductCardProps) => {
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const [isHeartAnimating, setIsHeartAnimating] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const favorite = isFavorite(product.id);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playPop();
    setIsHeartAnimating(true);
    toggleFavorite(product.id);
    setTimeout(() => setIsHeartAnimating(false), 400);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playPop();
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 300);
  };

  const discountedPrice = product.price - product.discountedPrice;
  const hasDiscount = product.discountedPrice > 0;

  return (
    <motion.div
      className="product-card cursor-pointer"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onPress}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.mainImageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-burgundy text-primary-foreground">
              NEW
            </span>
          )}
          {hasDiscount && (
            <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-primary text-primary-foreground">
              SALE
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <motion.button
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-soft"
          onClick={handleFavorite}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            animate={isHeartAnimating ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.4 }}
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                favorite ? 'fill-burgundy text-burgundy' : 'text-muted-foreground'
              }`}
            />
          </motion.div>
        </motion.button>

        {/* Quick Add Button */}
        <motion.button
          className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-elevated"
          onClick={handleAddToCart}
          whileTap={{ scale: 0.9 }}
          animate={isAdding ? { scale: [1, 1.2, 1] } : {}}
        >
          <ShoppingBag className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <h3 className="font-serif text-base font-medium text-foreground mb-2 line-clamp-1">
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating) ? 'star-filled fill-current' : 'star-empty'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="font-semibold text-foreground">
            {formatPrice(discountedPrice)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
