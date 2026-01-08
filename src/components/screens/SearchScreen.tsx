import { motion } from 'framer-motion';
import { Search as SearchIcon, SlidersHorizontal, X } from 'lucide-react';
import { useState, useMemo } from 'react';
import { ProductCard } from '@/components/ProductCard';
import { products, categories } from '@/data/products';
import { soundManager } from '@/lib/sounds';

interface SearchScreenProps {
  onProductPress: (productId: string) => void;
}

export const SearchScreen = ({ onProductPress }: SearchScreenProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = searchQuery === '' || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || 
        product.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleCategorySelect = (categoryId: string) => {
    soundManager.playClick();
    setSelectedCategory(categoryId);
  };

  const clearSearch = () => {
    soundManager.playClick();
    setSearchQuery('');
  };

  return (
    <div className="pb-28">
      {/* Header */}
      <header className="sticky top-0 z-40 px-5 pt-12 pb-4 bg-background/95 backdrop-blur-sm">
        <h1 className="font-serif text-2xl font-semibold text-foreground mb-4">Search</h1>
        
        {/* Search Bar */}
        <div className="relative mb-4">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search for products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
          {searchQuery && (
            <motion.button
              className="absolute right-4 top-1/2 -translate-y-1/2"
              onClick={clearSearch}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </motion.button>
          )}
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              className={`category-pill ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => handleCategorySelect(category.id)}
              whileTap={{ scale: 0.95 }}
            >
              {category.nameEn}
            </motion.button>
          ))}
        </div>
      </header>

      {/* Results */}
      <div className="px-5">
        {filteredProducts.length === 0 ? (
          <motion.div
            className="flex flex-col items-center justify-center py-16 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <SearchIcon className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="font-serif text-lg font-medium text-foreground mb-2">
              No results found
            </h3>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </motion.div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-4">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'}
            </p>
            <div className="grid grid-cols-2 gap-4">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * index }}
                >
                  <ProductCard
                    product={product}
                    onPress={() => onProductPress(product.id)}
                  />
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
