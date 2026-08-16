
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext'; // Import useTheme

const Layout = ({ children }) => {
  const { theme } = useTheme(); // Get current theme

  return (
    // The theme class is now applied to <html> in ThemeContext
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <motion.main
        key={theme} // Add key to re-trigger animation on theme change if desired
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="flex-grow container mx-auto px-4 py-8"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
};

export default Layout;
