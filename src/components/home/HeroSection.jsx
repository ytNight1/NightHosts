
import React from 'react';
import { Button } from '@/components/ui/button';
import { Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <motion.section
      className="text-center py-20 md:py-32 rounded-xl animated-gradient-bg"
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="bg-background/70 dark:bg-night-dark/70 p-8 md:p-12 rounded-lg inline-block shadow-2xl backdrop-blur-sm">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold mb-6"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          <span className="gradient-text">NightHosts:</span> Sua Visão, Online.
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
        >
          Hospedagem ultra-rápida, construtor de sites intuitivo e domínios com a confiança que seu projeto merece.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6, type: "spring", stiffness: 100 }}
        >
          <Link to="/planos-hospedagem">
            <Button size="lg" className="bg-gradient-to-r from-cyan-accent to-purple-accent text-white hover:opacity-90 transition-opacity duration-300 transform hover:scale-105 shadow-lg dark:text-night-dark">
              Conheça Nossos Planos <Zap className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default HeroSection;
