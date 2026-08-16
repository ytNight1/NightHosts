
import React from 'react';
import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.7, 
      ease: "easeOut",
      staggerChildren: 0.1 
    } 
  }
};

const logoVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const clientLogos = [
  { _id: "cl1", alt: "Tech Solutions Logo", name: "Tech Solutions", imgPlaceholder: "Abstract geometric logo in blue and silver", src: "https://images.unsplash.com/photo-1697256200022-f61abccad430" },
  { _id: "cl2", alt: "Creative Studio Logo", name: "Creative Studio", imgPlaceholder: "Colorful paint splash logo", src: "https://images.unsplash.com/photo-1697256200022-f61abccad430" },
  { _id: "cl3", alt: "E-commerce World Logo", name: "E-commerce World", imgPlaceholder: "Shopping cart icon with globe", src: "https://images.unsplash.com/photo-1697256200022-f61abccad430" },
  { _id: "cl4", alt: "Digital Agency Pro Logo", name: "Digital Agency Pro", imgPlaceholder: "Minimalist D and A lettermark", src: "https://images.unsplash.com/photo-1649015931204-15a3c789e6ea" },
  { _id: "cl5", alt: "GreenLeaf Corp Logo", name: "GreenLeaf Corp", imgPlaceholder: "Stylized green leaf logo", src: "https://images.unsplash.com/photo-1649015931204-15a3c789e6ea" },
];

const ClientLogosSection = () => {
  return (
    <motion.section 
      variants={sectionVariants} 
      initial="hidden" 
      whileInView="visible" 
      viewport={{ once: true, amount: 0.2 }} 
      className="py-16"
    >
      <motion.h2 
        className="text-3xl md:text-4xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        Empresas Que <span className="gradient-text">Confiam na NightHosts</span>
      </motion.h2>
      <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-8 md:gap-x-16">
        {clientLogos.map(logo => (
          <motion.div key={logo._id} variants={logoVariants}>
            <img
              className="h-10 md:h-12 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 dark:invert dark:hover:invert-0"
              alt={logo.alt}
              src={logo.src}
            />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default ClientLogosSection;
