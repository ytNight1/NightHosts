
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Server, Zap, ShieldCheck, Users } from 'lucide-react';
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

const services = [
  { _id: "s1", icon: <Server className="h-10 w-10 text-cyan-accent" />, title: "Hospedagem de Alta Performance", description: "Servidores otimizados para velocidade e estabilidade máximas." },
  { _id: "s2", icon: <Zap className="h-10 w-10 text-purple-accent" />, title: "Construtor de Sites Intuitivo", description: "Crie sites incríveis sem precisar de código, com templates modernos." },
  { _id: "s3", icon: <ShieldCheck className="h-10 w-10 text-cyan-accent" />, title: "Registro de Domínios", description: "Encontre e registre o domínio perfeito para seu projeto." },
  { _id: "s4", icon: <Users className="h-10 w-10 text-purple-accent" />, title: "Suporte Técnico Especializado", description: "Nossa equipe está pronta para te ajudar 24/7." },
];

const ServicesSection = () => {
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
        Nossas <span className="gradient-text">Soluções Completas</span>
      </motion.h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <motion.div 
            key={service._id} 
            custom={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card className="bg-card border-border hover:shadow-purple-accent/20 dark:hover:shadow-purple-accent/10 hover:shadow-2xl transition-all duration-300 h-full flex flex-col transform hover:-translate-y-1.5">
              <CardHeader className="items-center">
                {service.icon}
                <CardTitle className="mt-4 text-xl text-center text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground text-sm text-center">{service.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default ServicesSection;
