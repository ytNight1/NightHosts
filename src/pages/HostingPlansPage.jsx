
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { CheckCircle, Zap, ShieldCheck, Server, Users, BarChart2, LifeBuoy, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const plansData = [
  {
    _id: 'plan_basic_001',
    name: 'Plano Básico',
    icon: <Zap size={32} className="text-cyan-accent" />,
    prices: {
      monthly: { brl: '32,00', usd: '6', eur: '5', stripePriceId: 'price_1RNdKlDyVA5DhuL75dxeFMuH' },
      annually: { brl: '350,00', usd: '62', eur: '55', stripePriceId: 'price_1RNdMSDyVA5DhuL7m7rXdDRy' }
    },
    description: 'Ideal para iniciantes e pequenos projetos pessoais.',
    features: [
      '1 Site',
      '10GB Armazenamento SSD',
      '1 Conta de Email',
      'Suporte Básico 24/7',
      'Construtor de Sites Grátis'
    ],
    popular: false,
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    _id: 'plan_intermediate_002',
    name: 'Plano Intermediário',
    icon: <Server size={32} className="text-purple-accent" />,
    prices: {
      monthly: { brl: '52,00', usd: '9', eur: '8', stripePriceId: 'price_1RNdOrDyVA5DhuL7PCt8kgFQ' },
      annually: { brl: '575,00', usd: '100', eur: '90', stripePriceId: 'price_1RNdQLDyVA5DhuL7CnaHIfdV' }
    },
    description: 'Perfeito para sites em crescimento e pequenas empresas.',
    features: [
      '5 Sites',
      '50GB Armazenamento SSD',
      '10 Contas de Email',
      'Suporte Prioritário 24/7',
      'SSL Grátis',
      'Backups Diários'
    ],
    popular: true,
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    _id: 'plan_advanced_003',
    name: 'Plano Avançado',
    icon: <Users size={32} className="text-green-accent" />,
    prices: {
      monthly: { brl: '87,00', usd: '16', eur: '15', stripePriceId: 'price_1RNdU5DyVA5DhuL78QYMZoWV' },
      annually: { brl: '1000,00', usd: '180', eur: '180', stripePriceId: 'price_1RNdVeDyVA5DhuL7IdySR7oN' }
    },
    description: 'Para negócios estabelecidos e múltiplos projetos.',
    features: [
      'Sites Ilimitados',
      '100GB Armazenamento SSD NVMe',
      'Contas de Email Ilimitadas',
      'Suporte Dedicado VIP',
      'CDN Grátis',
      'Ferramentas de E-commerce'
    ],
    popular: false,
    gradient: 'from-green-500 to-teal-500',
  },
  {
    _id: 'plan_professional_004',
    name: 'Plano Profissional',
    icon: <BarChart2 size={32} className="text-yellow-accent" />,
    prices: {
      monthly: { brl: '150,00', usd: '32', eur: '25', stripePriceId: 'price_1RNdfnDyVA5DhuL72nSVoSER' },
      annually: { brl: '1650,00', usd: '290', eur: '260', stripePriceId: 'price_1RNdfnDyVA5DhuL7c2qUMDSm' }
    },
    description: 'Solução robusta para alta performance e grandes volumes.',
    features: [
      'Tudo do Avançado',
      '200GB Armazenamento SSD NVMe',
      'Recursos Dedicados (CPU/RAM)',
      'Consultoria Especializada',
      'Segurança Avançada Pro',
      'Relatórios de Performance'
    ],
    popular: false,
    gradient: 'from-yellow-500 to-orange-500',
  }
];

const PlanCard = ({ plan, billingCycle, onAddToCart }) => {
  const currentPriceInfo = plan.prices[billingCycle];
  const monthlyEquivalentForAnnual = billingCycle === 'annually' 
    ? (parseFloat(currentPriceInfo.brl.replace(',', '.')) / 12).toFixed(2).replace('.', ',')
    : currentPriceInfo.brl;

  return (
    <Card className={`flex flex-col h-full overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 ease-in-out ${plan.popular ? 'border-2 border-purple-accent scale-105 bg-night-light' : 'bg-night-dark border-border/20'}`}>
      {plan.popular && (
        <div className="absolute top-0 right-0 bg-purple-accent text-white text-xs font-bold px-3 py-1 rounded-bl-lg flex items-center">
          <Star size={14} className="mr-1" /> MAIS POPULAR
        </div>
      )}
      <CardHeader className={`p-6 bg-gradient-to-br ${plan.gradient} text-white`}>
        <div className="flex items-center justify-between mb-2">
          {plan.icon}
          <span className="text-sm font-semibold opacity-80">
            {billingCycle === 'monthly' ? 'Mensal' : 'Anual'}
          </span>
        </div>
        <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
        <CardDescription className="text-sm text-gray-200 min-h-[40px]">{plan.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow p-6 space-y-4">
        <div className="text-center mb-4">
          <span className="text-4xl font-extrabold text-foreground">
            R$ {monthlyEquivalentForAnnual}
          </span>
          <span className="text-muted-foreground text-sm">
            {billingCycle === 'monthly' ? '/mês' : '/mês (cobrado anualmente)'}
          </span>
          {billingCycle === 'annually' && (
            <p className="text-xs text-green-400 mt-1">
              Total Anual: R$ {currentPriceInfo.brl.replace('.', ',')}
            </p>
          )}
          <p className="text-xs text-muted-foreground mt-1">
            (aprox. ${currentPriceInfo.usd} / €{currentPriceInfo.eur} {billingCycle === 'monthly' ? ' p/mês' : ' p/ano'})
          </p>
        </div>
        <ul className="space-y-2 text-sm">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-center text-muted-foreground">
              <CheckCircle size={16} className="mr-2 text-green-accent flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="p-6 bg-night-dark/50">
        <Button
          onClick={() => onAddToCart(plan)}
          className={`w-full font-semibold py-3 text-base bg-gradient-to-r ${plan.gradient} hover:opacity-90 text-white`}
          disabled={!currentPriceInfo.stripePriceId || currentPriceInfo.stripePriceId.includes("PLACEHOLDER")}
        >
          {!currentPriceInfo.stripePriceId || currentPriceInfo.stripePriceId.includes("PLACEHOLDER")
            ? "ID do Preço Pendente"
            : "Contratar Agora"}
        </Button>
      </CardFooter>
    </Card>
  );
};


const HostingPlansPage = () => {
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' or 'annually'

  const handleAddToCart = (plan) => {
    const priceInfo = plan.prices[billingCycle];
    
    addItem({
      _id: `${plan._id}_${billingCycle}`, 
      name: `${plan.name} (${billingCycle === 'monthly' ? 'Mensal' : 'Anual'})`,
      price: priceInfo.brl, // Armazenar o preço em BRL, que é usado para o Stripe
      stripePriceId: priceInfo.stripePriceId,
      cycle: billingCycle, 
      quantity: 1 
    });
    navigate('/carrinho');
  };

  return (
    <div className="py-12 md:py-20 bg-gradient-to-b from-background to-night-dark text-foreground">
      <motion.div 
        className="container mx-auto px-4 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Nossos <span className="gradient-text">Planos de Hospedagem</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          Escolha o plano perfeito para suas necessidades. Todos os planos incluem performance, segurança e suporte de ponta.
        </p>

        <div className="flex items-center justify-center space-x-3 mb-12">
          <Label htmlFor="billing-cycle-toggle" className={billingCycle === 'monthly' ? 'text-purple-accent font-semibold' : 'text-muted-foreground'}>
            Mensal
          </Label>
          <Switch
            id="billing-cycle-toggle"
            checked={billingCycle === 'annually'}
            onCheckedChange={(checked) => setBillingCycle(checked ? 'annually' : 'monthly')}
            className="data-[state=checked]:bg-cyan-accent data-[state=unchecked]:bg-purple-accent"
          />
          <Label htmlFor="billing-cycle-toggle" className={billingCycle === 'annually' ? 'text-cyan-accent font-semibold' : 'text-muted-foreground'}>
            Anual <span className="text-xs text-green-400">(Economize até 20%!)</span>
          </Label>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plansData.map((plan, index) => (
          <motion.div
            key={plan._id}
            variants={fadeIn}
            initial="initial"
            animate="animate"
            transition={{ ...fadeIn.transition, delay: index * 0.1 }}
          >
            <PlanCard 
              plan={plan}
              billingCycle={billingCycle}
              onAddToCart={handleAddToCart}
            />
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="container mx-auto px-4 text-center mt-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-6 text-foreground">Recursos Inclusos em Todos os Planos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {[
            { icon: <ShieldCheck size={24} className="text-cyan-accent"/>, title: 'Segurança Avançada', desc: 'Proteção contra DDoS, malware e firewall robusto.' },
            { icon: <LifeBuoy size={24} className="text-purple-accent"/>, title: 'Suporte Especializado 24/7', desc: 'Nossa equipe está sempre pronta para te ajudar, a qualquer hora.' },
            { icon: <Server size={24} className="text-green-accent"/>, title: 'Uptime de 99.9%', desc: 'Garantimos que seu site estará sempre online e acessível.' },
          ].map(feature => (
            <div key={feature.title} className="p-6 bg-night-light rounded-lg shadow-lg border border-border/20">
              <div className="flex items-center mb-3">
                {feature.icon}
                <h3 className="ml-3 text-xl font-semibold text-foreground">{feature.title}</h3>
              </div>
              <p className="text-muted-foreground text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default HostingPlansPage;
