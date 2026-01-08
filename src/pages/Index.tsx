import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TabBar } from '@/components/TabBar';
import { HomeScreen } from '@/components/screens/HomeScreen';
import { SearchScreen } from '@/components/screens/SearchScreen';
import { FavoritesScreen } from '@/components/screens/FavoritesScreen';
import { CartScreen } from '@/components/screens/CartScreen';
import { ProfileScreen } from '@/components/screens/ProfileScreen';
import { ProductDetail } from '@/components/screens/ProductDetail';

const Index = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const handleProductPress = (productId: string) => {
    setSelectedProductId(productId);
  };

  const handleBackFromProduct = () => {
    setSelectedProductId(null);
  };

  const renderScreen = () => {
    // If a product is selected, show product detail
    if (selectedProductId) {
      return (
        <ProductDetail
          productId={selectedProductId}
          onBack={handleBackFromProduct}
        />
      );
    }

    // Otherwise show the active tab screen
    switch (activeTab) {
      case 'home':
        return <HomeScreen onProductPress={handleProductPress} />;
      case 'search':
        return <SearchScreen onProductPress={handleProductPress} />;
      case 'favorites':
        return <FavoritesScreen onProductPress={handleProductPress} />;
      case 'cart':
        return <CartScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen onProductPress={handleProductPress} />;
    }
  };

  return (
    <div className="mobile-screen">
      {/* Background Decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="blob w-80 h-80 -top-20 -left-40 opacity-20" />
        <div className="blob w-60 h-60 top-1/3 -right-30 opacity-15" style={{ animationDelay: '-4s' }} />
        <div className="blob w-72 h-72 bottom-20 -left-36 opacity-15" style={{ animationDelay: '-2s' }} />
      </div>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedProductId || activeTab}
          initial={{ opacity: 0, x: selectedProductId ? 20 : 0 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: selectedProductId ? 20 : 0 }}
          transition={{ duration: 0.2 }}
          className="relative z-10"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {/* Tab Bar - hide when viewing product detail */}
      {!selectedProductId && (
        <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
      )}
    </div>
  );
};

export default Index;
