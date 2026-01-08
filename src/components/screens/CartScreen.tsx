import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '@/lib/store';
import { formatPrice } from '@/data/products';
import { soundManager } from '@/lib/sounds';

export const CartScreen = () => {
  const { cart, updateQuantity, removeFromCart, getCartTotal, clearCart } = useStore();
  const total = getCartTotal();

  const handleQuantityChange = (productId: string, change: number, currentQty: number) => {
    soundManager.playClick();
    updateQuantity(productId, currentQty + change);
  };

  const handleRemove = (productId: string) => {
    soundManager.playRemove();
    removeFromCart(productId);
  };

  const handleCheckout = () => {
    soundManager.playSuccess();
    // In a real app, this would navigate to checkout
    alert('Proceeding to checkout!');
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center">
        <motion.div
          className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 15 }}
        >
          <ShoppingBag className="w-10 h-10 text-muted-foreground" />
        </motion.div>
        <h2 className="font-serif text-xl font-semibold text-foreground mb-2">
          Your bag is empty
        </h2>
        <p className="text-muted-foreground text-sm max-w-[250px]">
          Browse our collection and add your favorite products to the bag
        </p>
      </div>
    );
  }

  return (
    <div className="pb-48">
      {/* Header */}
      <header className="sticky top-0 z-40 px-5 pt-12 pb-4 bg-background/95 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-2xl font-semibold text-foreground">Shopping Bag</h1>
          <span className="text-sm text-muted-foreground">{cart.length} items</span>
        </div>
      </header>

      {/* Cart Items */}
      <div className="px-5 space-y-4">
        <AnimatePresence mode="popLayout">
          {cart.map((item) => {
            const price = item.product.price - item.product.discountedPrice;
            
            return (
              <motion.div
                key={item.product.id}
                className="glass-card p-4 flex gap-4"
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, scale: 0.9 }}
                transition={{ type: 'spring', damping: 20 }}
              >
                {/* Image */}
                <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                  <img
                    src={item.product.mainImageUrl}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif font-medium text-foreground line-clamp-1 mb-1">
                    {item.product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    {item.product.category}
                  </p>
                  <p className="font-semibold text-foreground">
                    {formatPrice(price)}
                  </p>
                </div>

                {/* Controls */}
                <div className="flex flex-col items-end justify-between">
                  <motion.button
                    className="p-1.5 rounded-full hover:bg-destructive/10 transition-colors"
                    onClick={() => handleRemove(item.product.id)}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </motion.button>

                  <div className="flex items-center gap-2 bg-secondary rounded-full p-1">
                    <motion.button
                      className="w-7 h-7 rounded-full bg-card flex items-center justify-center shadow-sm"
                      onClick={() => handleQuantityChange(item.product.id, -1, item.quantity)}
                      whileTap={{ scale: 0.9 }}
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </motion.button>
                    <span className="w-6 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <motion.button
                      className="w-7 h-7 rounded-full bg-card flex items-center justify-center shadow-sm"
                      onClick={() => handleQuantityChange(item.product.id, 1, item.quantity)}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Bottom Summary */}
      <motion.div
        className="fixed bottom-24 left-0 right-0 px-5"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="max-w-md mx-auto glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-semibold text-foreground">{formatPrice(total)}</span>
          </div>
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
            <span className="text-muted-foreground">Shipping</span>
            <span className="text-sm text-primary font-medium">Free</span>
          </div>
          <div className="flex items-center justify-between mb-5">
            <span className="font-serif text-lg font-semibold">Total</span>
            <span className="font-serif text-lg font-semibold text-foreground">
              {formatPrice(total)}
            </span>
          </div>
          
          <motion.button
            className="w-full btn-rose-gold flex items-center justify-center gap-2"
            onClick={handleCheckout}
            whileTap={{ scale: 0.98 }}
          >
            <span>Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};
