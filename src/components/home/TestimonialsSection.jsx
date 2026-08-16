
import React from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut"
    }
  })
};

const testimonials = [
  { _id: "t1", name: "Ana Silva", role: "Empreendedora Digital", imageText: "AS", comment: "A NightHosts transformou minha presença online! Velocidade e suporte incríveis.", stars: 5, avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200" },
  { _id: "t2", name: "Carlos Pereira", role: "Desenvolvedor Web", imageText: "CP", comment: "Finalmente uma hospedagem que entende as necessidades dos devs. Recomendo!", stars: 5, avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200" },
  { _id: "t3", name: "Juliana Costa", role: "Blogueira", imageText: "JC", comment: "Migrei meu blog sem dor de cabeça e o desempenho melhorou muito. Adorei o construtor!", stars: 5, avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200" },
];

const TestimonialsSection = () => {
  return (
    <motion.section 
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
        O Que Nossos <span className="gradient-text">Clientes Dizem</span>
      </motion.h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div 
            key={testimonial._id} 
            custom={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card className="bg-card border-border hover:shadow-cyan-accent/20 dark:hover:shadow-cyan-accent/10 hover:shadow-lg transition-all duration-300 h-full flex flex-col transform hover:-translate-y-1.5">
              <CardContent className="pt-6 flex-grow">
                <div className="flex items-center mb-4">
                  <Avatar className="h-12 w-12 mr-4 border-2 border-purple-accent">
                    <AvatarImage src={testimonial.avatarUrl} alt={testimonial.name} />
                    <AvatarFallback className="bg-purple-accent text-white">{testimonial.imageText}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic mb-4 text-sm leading-relaxed">"{testimonial.comment}"</p>
              </CardContent>
              <CardFooter className="flex justify-start border-t border-border pt-4 mt-auto">
                <div className="flex">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                  {[...Array(5 - testimonial.stars)].map((_, i) => (
                    <Star key={i + testimonial.stars} className="h-5 w-5 text-yellow-400/30" />
                  ))}
                </div>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default TestimonialsSection;
