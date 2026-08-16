
import React from 'react';
import PostList from '@/components/blog/PostList';
import { motion } from 'framer-motion';
import { Rss } from 'lucide-react';

const BlogPage = () => {
  return (
    <div className="py-12 md:py-20 bg-night-dark text-gray-100">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4"
      >
        <header className="text-center mb-12 md:mb-16">
          <div className="inline-block p-4 bg-purple-accent/10 rounded-full mb-4">
            <Rss size={48} className="text-purple-accent" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Nosso <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Fique por dentro das últimas novidades, dicas e tutoriais sobre hospedagem, desenvolvimento web e tecnologia.
          </p>
        </header>
        
        <PostList />
        
      </motion.div>
    </div>
  );
};

export default BlogPage;
