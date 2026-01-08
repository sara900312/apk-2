import { motion, AnimatePresence } from 'framer-motion';
import { Home, Search, Heart, ShoppingBag, User } from 'lucide-react';
import { useStore } from '@/lib/store';
import { soundManager } from '@/lib/sounds';

interface TabBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'search', icon: Search, label: 'Search' },
  { id: 'favorites', icon: Heart, label: 'Wishlist' },
  { id: 'cart', icon: ShoppingBag, label: 'Cart' },
  { id: 'profile', icon: User, label: 'Profile' },
];

export const TabBar = ({ activeTab, onTabChange }: TabBarProps) => {
  const cartCount = useStore((state) => state.getCartCount());

  const handleTabPress = (tabId: string) => {
    soundManager.playClick();
    onTabChange(tabId);
  };

  return (
    <motion.nav
      className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-2"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', damping: 20 }}
    >
      <div className="max-w-md mx-auto">
        <div className="glass-card px-2 py-2 flex items-center justify-around">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            
            return (
              <motion.button
                key={tab.id}
                className={`tab-item relative ${isActive ? 'active' : ''}`}
                onClick={() => handleTabPress(tab.id)}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={isActive ? { y: -2 } : { y: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="relative"
                >
                  <Icon
                    className={`w-5 h-5 transition-colors ${
                      isActive ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  />
                  
                  {/* Cart Badge */}
                  <AnimatePresence>
                    {tab.id === 'cart' && cartCount > 0 && (
                      <motion.span
                        className="cart-badge"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                      >
                        {cartCount > 9 ? '9+' : cartCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
                
                <motion.span
                  className={`text-[10px] font-medium ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                  animate={isActive ? { opacity: 1 } : { opacity: 0.7 }}
                >
                  {tab.label}
                </motion.span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
};
