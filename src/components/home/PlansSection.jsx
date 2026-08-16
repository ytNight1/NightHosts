
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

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

const plans = [
  { _id: "p1", name: "Básico", price: "R$ 32", features: ["1 Site", "10GB SSD", "Email Básico", "SSL Grátis"], popular: false, annualDiscount: true, stripePriceId: "price_1RNLfKRkoDyNe4OOsz1A0ewf" },
  { _id: "p2", name: "Intermediário", price: "R$ 52", features: ["5 Sites", "50GB SSD", "Emails Profissionais", "SSL Grátis", "Construtor Básico"], popular: true, annualDiscount: true, stripePriceId: "price_1RNLyDRkoDyNe4OOAJNxOnfG" },
  { _id: "p3", name: "Avançado", price: "R$ 87", features: ["Sites Ilimitados", "100GB SSD", "Emails Avançados", "SSL Grátis", "Construtor Pro", "Backup Diário"], popular: false, annualDiscount: true, stripePriceId: "price_1RNM0YRkoDyNe4OOIDZ1iwA2" },
];

const PlansSection = () => {
  return (
    <motion.section 
      initial="hidden" 
      whileInView="visible" 
      viewport={{ once: true, amount: 0.1 }} 
      className="py-16 bg-background dark:bg-night-light rounded-xl shadow-xl"
    >
      <motion.h2 
        className="text-3xl md:text-4xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        Planos <span className="gradient-text">Sob Medida</span> Para Você
      </motion.h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
        {plans.map((plan, index) => (
          <motion.div 
            key={plan._id} 
            custom={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card className={`border-2 ${plan.popular ? 'border-cyan-accent shadow-cyan-accent/30 dark:shadow-cyan-accent/20 shadow-2xl' : 'border-purple-accent/30 dark:border-purple-accent/50'} bg-card hover:shadow-xl transition-all duration-300 flex flex-col h-full transform hover:scale-105`}>
              {plan.popular && <div className="bg-cyan-accent text-night-dark text-xs font-bold py-1.5 px-4 rounded-t-lg text-center tracking-wider">MAIS POPULAR</div>}
              <CardHeader>
                <CardTitle className={`text-2xl font-semibold ${plan.popular ? 'text-cyan-accent' : 'text-purple-accent'}`}>{plan.name}</CardTitle>
                <CardDescription className="text-4xl font-bold text-foreground pt-1">{plan.price}<span className="text-sm font-normal text-muted-foreground">/mês</span></CardDescription>
                {plan.annualDiscount && <p className="text-xs text-green-400 pt-1">Domínio grátis no plano anual!</p>}
              </CardHeader>
              <CardContent className="space-y-2.5 flex-grow">
                {plan.features.map(feature => (
                  <div key={feature} className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Link to={`/planos-hospedagem?plan=${plan.name.toLowerCase()}`} className="w-full">
                  <Button className={`w-full font-semibold ${plan.popular ? 'bg-cyan-accent hover:bg-cyan-accent/90 text-night-dark' : 'bg-purple-accent hover:bg-purple-accent/90 text-white dark:text-night-dark'}`}>Contratar {plan.name}</Button>
                </Link>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
      <motion.div 
        className="text-center mt-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Link to="/planos-hospedagem">
          <Button variant="link" className="text-cyan-accent hover:text-purple-accent text-md">Ver todos os planos &rarr;</Button>
        </Link>
      </motion.div>
    </motion.section>
  );
};

export default PlansSection;
