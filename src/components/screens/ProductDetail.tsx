import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Star, Minus, Plus, ShoppingBag, Share2 } from 'lucide-react';
import { useState } from 'react';
import { getProductById, formatPrice } from '@/data/products';
import { useStore } from '@/lib/store';
import { soundManager } from '@/lib/sounds';

interface ProductDetailProps {
  productId: string;
  onBack: () => void;
}

export const ProductDetail = ({ productId, onBack }: ProductDetailProps) => {
  const product = getProductById(productId);
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isAdding, setIsAdding] = useState(false);

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground">Product not found</p>
      </div>
    );
  }

  const favorite = isFavorite(product.id);
  const price = product.price - product.discountedPrice;
  const hasDiscount = product.discountedPrice > 0;
  const allImages = [product.mainImageUrl, ...product.images.slice(1)];

  const handleAddToCart = () => {
    soundManager.playSuccess();
    setIsAdding(true);
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setTimeout(() => setIsAdding(false), 500);
  };

  const handleFavorite = () => {
    soundManager.playPop();
    toggleFavorite(product.id);
  };

  const handleQuantityChange = (change: number) => {
    soundManager.playClick();
    setQuantity(prev => Math.max(1, Math.min(prev + change, product.stock)));
  };

  return (
    <motion.div
      className="min-h-screen pb-32"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Header */}
      <header className="sticky top-0 z-50 px-5 pt-12 pb-4 flex items-center justify-between bg-gradient-to-b from-background via-background/95 to-transparent">
        <motion.button
          className="w-10 h-10 rounded-full bg-card shadow-soft flex items-center justify-center"
          onClick={() => {
            soundManager.playClick();
            onBack();
          }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </motion.button>
        
        <div className="flex gap-2">
          <motion.button
            className="w-10 h-10 rounded-full bg-card shadow-soft flex items-center justify-center"
            whileTap={{ scale: 0.95 }}
            onClick={() => soundManager.playClick()}
          >
            <Share2 className="w-5 h-5 text-foreground" />
          </motion.button>
          <motion.button
            className="w-10 h-10 rounded-full bg-card shadow-soft flex items-center justify-center"
            onClick={handleFavorite}
            whileTap={{ scale: 0.95 }}
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                favorite ? 'fill-burgundy text-burgundy' : 'text-foreground'
              }`}
            />
          </motion.button>
        </div>
      </header>

      {/* Main Image */}
      <motion.div
        className="px-5 mb-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="aspect-square rounded-3xl overflow-hidden bg-card shadow-soft">
          <motion.img
            key={selectedImageIndex}
            src={allImages[selectedImageIndex]}
            alt={product.name}
            className="w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </motion.div>

      {/* Thumbnail Gallery */}
      {allImages.length > 1 && (
        <motion.div
          className="px-5 mb-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex gap-3 justify-center">
            {allImages.map((image, index) => (
              <motion.button
                key={index}
                className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${
                  selectedImageIndex === index ? 'border-primary' : 'border-transparent'
                }`}
                onClick={() => {
                  soundManager.playClick();
                  setSelectedImageIndex(index);
                }}
                whileTap={{ scale: 0.95 }}
              >
                <img src={image} alt="" className="w-full h-full object-cover" />
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Product Info */}
      <motion.div
        className="px-5"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {/* Category & Rating */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground uppercase tracking-wide">
            {product.category}
          </span>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 star-filled fill-current" />
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviewCount})</span>
          </div>
        </div>

        {/* Name & Price */}
        <h1 className="font-serif text-2xl font-semibold text-foreground mb-3">
          {product.name}
        </h1>
        
        <div className="flex items-center gap-3 mb-4">
          <span className="font-serif text-2xl font-bold text-foreground">
            {formatPrice(price)}
          </span>
          {hasDiscount && (
            <>
              <span className="text-lg text-muted-foreground line-through">
                {formatPrice(product.price)}
              </span>
              <span className="px-2 py-1 rounded-full bg-burgundy text-primary-foreground text-xs font-medium">
                {Math.round((product.discountedPrice / product.price) * 100)}% OFF
              </span>
            </>
          )}
        </div>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed mb-6">
          {product.description}
        </p>

        {/* Stock Status */}
        <div className="flex items-center gap-2 mb-6">
          <div className={`w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-green-500' : 'bg-amber-500'}`} />
          <span className="text-sm text-muted-foreground">
            {product.stock > 10 ? 'In Stock' : `Only ${product.stock} left`}
          </span>
        </div>
      </motion.div>

      {/* Bottom Actions */}
      <motion.div
        className="fixed bottom-24 left-0 right-0 px-5"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.4, type: 'spring', damping: 20 }}
      >
        <div className="max-w-md mx-auto glass-card p-4 flex items-center gap-4">
          {/* Quantity Selector */}
          <div className="flex items-center gap-3 bg-secondary rounded-full p-1.5">
            <motion.button
              className="w-9 h-9 rounded-full bg-card flex items-center justify-center shadow-sm"
              onClick={() => handleQuantityChange(-1)}
              whileTap={{ scale: 0.9 }}
              disabled={quantity <= 1}
            >
              <Minus className="w-4 h-4" />
            </motion.button>
            <span className="w-8 text-center font-medium">{quantity}</span>
            <motion.button
              className="w-9 h-9 rounded-full bg-card flex items-center justify-center shadow-sm"
              onClick={() => handleQuantityChange(1)}
              whileTap={{ scale: 0.9 }}
              disabled={quantity >= product.stock}
            >
              <Plus className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Add to Cart */}
          <motion.button
            className="flex-1 btn-rose-gold flex items-center justify-center gap-2"
            onClick={handleAddToCart}
            whileTap={{ scale: 0.98 }}
            animate={isAdding ? { scale: [1, 1.02, 1] } : {}}
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Add to Bag</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};
