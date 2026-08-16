
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CalendarDays, UserCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const PostCard = ({ post }) => {
  const { title, slug, excerpt, cover_image_url, published_at, author } = post;

  const formattedDate = published_at 
    ? new Date(published_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
    : 'Data não disponível';

  const authorName = author?.full_name || author?.username || 'Autor Desconhecido';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, boxShadow: "0px 10px 20px rgba(76, 0, 130, 0.2)" }}
      className="h-full"
    >
      <Card className="flex flex-col h-full bg-night-light border-purple-accent/30 hover:border-purple-accent transition-colors duration-300 shadow-lg hover:shadow-xl">
        {cover_image_url && (
          <div className="aspect-video overflow-hidden rounded-t-lg">
            <img  
              src={cover_image_url} 
              alt={`Imagem de capa para ${title}`} 
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
             src="https://images.unsplash.com/photo-1675023112817-52b789fd2ef0" />
          </div>
        )}
        <CardHeader>
          <Link to={`/blog/${slug}`}>
            <CardTitle className="text-xl md:text-2xl font-bold text-cyan-accent hover:text-purple-accent transition-colors duration-300 leading-tight">
              {title}
            </CardTitle>
          </Link>
          <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-2">
            <div className="flex items-center">
              <CalendarDays size={14} className="mr-1.5 text-purple-accent" />
              <span>{formattedDate}</span>
            </div>
            {author && (
              <div className="flex items-center">
                <UserCircle size={14} className="mr-1.5 text-cyan-accent" />
                <span>{authorName}</span>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground text-sm leading-relaxed">
            {excerpt || 'Leia mais para descobrir...'}
          </p>
        </CardContent>
        <CardFooter>
          <Link to={`/blog/${slug}`} className="w-full">
            <Button variant="outline" className="w-full border-purple-accent text-purple-accent hover:bg-purple-accent hover:text-night-dark transition-all duration-300 group">
              Ler Artigo Completo
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default PostCard;
