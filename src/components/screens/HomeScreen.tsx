import { motion } from 'framer-motion';
import { Bell, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { ProductCard } from '@/components/ProductCard';
import { categories, getProductsByCategory, getFeaturedProducts } from '@/data/products';
import { soundManager } from '@/lib/sounds';

interface HomeScreenProps {
  onProductPress: (productId: string) => void;
}

export const HomeScreen = ({ onProductPress }: HomeScreenProps) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const featuredProducts = getFeaturedProducts();
  const categoryProducts = getProductsByCategory(activeCategory);

  const handleCategoryChange = (categoryId: string) => {
    soundManager.playClick();
    setActiveCategory(categoryId);
  };

  return (
    <div className="pb-28">
      {/* Floating Background Blobs */}
      <div className="blob w-64 h-64 top-10 -left-32" />
      <div className="blob w-48 h-48 top-40 -right-24" style={{ animationDelay: '-3s' }} />
      
      {/* Header */}
      <header className="sticky top-0 z-40 px-5 pt-12 pb-4 bg-gradient-to-b from-background via-background to-transparent">
        <div className="flex items-center justify-between mb-6">
          <div>
            <motion.p
              className="text-sm text-muted-foreground"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Welcome back ✨
            </motion.p>
            <motion.h1
              className="font-serif text-2xl font-semibold text-foreground"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Discover Beauty
            </motion.h1>
          </div>
          <motion.button
            className="w-10 h-10 rounded-full bg-card shadow-soft flex items-center justify-center"
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Bell className="w-5 h-5 text-foreground" />
          </motion.button>
        </div>

        {/* Hero Banner */}
        <motion.div
          className="relative rounded-3xl overflow-hidden mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="bg-gradient-to-r from-primary/90 to-burgundy/80 p-6 relative">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-gold" />
                <span className="text-xs font-medium text-primary-foreground/80 uppercase tracking-wide">
                  New Collection
                </span>
              </div>
              <h2 className="font-serif text-xl font-semibold text-primary-foreground mb-2">
                Spring Radiance
              </h2>
              <p className="text-sm text-primary-foreground/80 mb-4 max-w-[180px]">
                Discover our dreamy new collection for the season
              </p>
              <motion.button
                className="px-5 py-2 rounded-full bg-white text-primary text-sm font-medium shadow-soft"
                whileTap={{ scale: 0.95 }}
                onClick={() => soundManager.playClick()}
              >
                Shop Now
              </motion.button>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute top-4 right-4 w-24 h-24 rounded-full bg-white/10 blur-xl" />
            <div className="absolute bottom-0 right-8 w-16 h-16 rounded-full bg-gold/20 blur-lg" />
          </div>
        </motion.div>
      </header>

      {/* Categories */}
      <section className="px-5 mb-6">
        <motion.div
          className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              className={`category-pill ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => handleCategoryChange(category.id)}
              whileTap={{ scale: 0.95 }}
            >
              {category.nameEn}
            </motion.button>
          ))}
        </motion.div>
      </section>

      {/* Featured Products */}
      {activeCategory === 'all' && (
        <section className="px-5 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-lg font-semibold text-foreground">Featured</h2>
            <button className="text-sm text-primary font-medium">See All</button>
          </div>
          <div className="overflow-x-auto pb-2">
            <div className="flex gap-4" style={{ width: 'max-content' }}>
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  className="w-44"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <ProductCard
                    product={product}
                    onPress={() => onProductPress(product.id)}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Products Grid */}
      <section className="px-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-lg font-semibold text-foreground">
            {activeCategory === 'all' ? 'All Products' : categories.find(c => c.id === activeCategory)?.nameEn}
          </h2>
          <span className="text-sm text-muted-foreground">{categoryProducts.length} items</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {categoryProducts.map((product, index) => (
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
      </section>
    </div>
  );
};
