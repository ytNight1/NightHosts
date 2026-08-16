
import React from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const sectionVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      duration: 0.8, 
      ease: "easeOut",
      staggerChildren: 0.2
    } 
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const CTASection = () => {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      className="text-center py-16 bg-gradient-to-br from-cyan-500 via-purple-600 to-blue-700 dark:from-cyan-600 dark:via-purple-700 dark:to-blue-800 rounded-xl shadow-2xl"
    >
      <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-white mb-4">
        Pronto para Levar Seu Projeto ao Próximo Nível?
      </motion.h2>
      <motion.p variants={itemVariants} className="text-lg text-slate-100 dark:text-slate-200 max-w-xl mx-auto mb-8">
        Junte-se a milhares de clientes satisfeitos e experimente a diferença NightHosts.
      </motion.p>
      <motion.div variants={itemVariants}>
        <Link to="/planos-hospedagem">
          <Button size="lg" variant="outline" className="bg-white text-purple-600 border-white hover:bg-opacity-90 hover:text-purple-700 transform hover:scale-105 transition-all duration-300 shadow-md">
            Comece Agora Mesmo!
          </Button>
        </Link>
      </motion.div>
    </motion.section>
  );
};

export default CTASection;
