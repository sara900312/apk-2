import { motion } from 'framer-motion';
import { 
  User, 
  MapPin, 
  CreditCard, 
  Bell, 
  Heart, 
  Package, 
  HelpCircle, 
  LogOut,
  ChevronRight,
  Volume2,
  VolumeX
} from 'lucide-react';
import { useState } from 'react';
import { soundManager } from '@/lib/sounds';

const menuItems = [
  { icon: Package, label: 'My Orders', description: 'Track your orders' },
  { icon: MapPin, label: 'Addresses', description: 'Manage delivery addresses' },
  { icon: CreditCard, label: 'Payment Methods', description: 'Add or remove cards' },
  { icon: Bell, label: 'Notifications', description: 'Customize alerts' },
  { icon: Heart, label: 'Wishlist', description: 'Your saved items' },
  { icon: HelpCircle, label: 'Help & Support', description: 'Get assistance' },
];

export const ProfileScreen = () => {
  const [soundsEnabled, setSoundsEnabled] = useState(true);

  const handleMenuPress = (label: string) => {
    soundManager.playClick();
    // In a real app, navigate to the respective screen
    console.log(`Navigate to: ${label}`);
  };

  const toggleSounds = () => {
    soundManager.playClick();
    setSoundsEnabled(!soundsEnabled);
    soundManager.setEnabled(!soundsEnabled);
  };

  return (
    <div className="pb-28">
      {/* Header */}
      <header className="px-5 pt-12 pb-6">
        <h1 className="font-serif text-2xl font-semibold text-foreground mb-6">Profile</h1>
        
        {/* Profile Card */}
        <motion.div
          className="glass-card p-5 flex items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-burgundy flex items-center justify-center">
            <User className="w-8 h-8 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h2 className="font-serif text-lg font-semibold text-foreground">Beauty Lover</h2>
            <p className="text-sm text-muted-foreground">Premium Member</p>
          </div>
          <motion.button
            className="px-4 py-2 rounded-full border border-border text-sm font-medium text-foreground"
            whileTap={{ scale: 0.95 }}
            onClick={() => soundManager.playClick()}
          >
            Edit
          </motion.button>
        </motion.div>
      </header>

      {/* Stats */}
      <section className="px-5 mb-6">
        <motion.div
          className="grid grid-cols-3 gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {[
            { value: '12', label: 'Orders' },
            { value: '5', label: 'Reviews' },
            { value: '150', label: 'Points' },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="glass-card p-4 text-center"
            >
              <p className="font-serif text-xl font-semibold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Sound Toggle */}
      <section className="px-5 mb-2">
        <motion.button
          className="w-full glass-card p-4 flex items-center gap-4"
          onClick={toggleSounds}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
        >
          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
            {soundsEnabled ? (
              <Volume2 className="w-5 h-5 text-primary" />
            ) : (
              <VolumeX className="w-5 h-5 text-muted-foreground" />
            )}
          </div>
          <div className="flex-1 text-left">
            <p className="font-medium text-foreground">Sound Effects</p>
            <p className="text-sm text-muted-foreground">
              {soundsEnabled ? 'Tap sounds enabled' : 'Tap sounds disabled'}
            </p>
          </div>
          <div
            className={`w-12 h-7 rounded-full p-1 transition-colors ${
              soundsEnabled ? 'bg-primary' : 'bg-muted'
            }`}
          >
            <motion.div
              className="w-5 h-5 rounded-full bg-white shadow-sm"
              animate={{ x: soundsEnabled ? 20 : 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          </div>
        </motion.button>
      </section>

      {/* Menu Items */}
      <section className="px-5">
        <div className="space-y-2">
          {menuItems.map((item, index) => (
            <motion.button
              key={item.label}
              className="w-full glass-card p-4 flex items-center gap-4"
              onClick={() => handleMenuPress(item.label)}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <item.icon className="w-5 h-5 text-foreground" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-foreground">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </motion.button>
          ))}
        </div>

        {/* Logout */}
        <motion.button
          className="w-full mt-6 p-4 flex items-center justify-center gap-2 rounded-2xl border border-destructive/20 text-destructive"
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={() => soundManager.playClick()}
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Log Out</span>
        </motion.button>
      </section>
    </div>
  );
};
