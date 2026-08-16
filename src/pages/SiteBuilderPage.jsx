
import React from 'react';
import { Button } from '@/components/ui/button';
import { CheckSquare, Palette, LayoutDashboard, Zap, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    }
  }
};

const features = [
  { _id: "f1", icon: <Palette className="h-10 w-10 text-cyan-accent" />, title: "Templates Modernos", description: "Escolha entre dezenas de templates profissionais e personalizáveis." },
  { _id: "f2", icon: <LayoutDashboard className="h-10 w-10 text-purple-accent" />, title: "Fale E Crie!", description: "Construa seu site de forma intuitiva, sem precisar de código seu, apenas se quiser!." },
  { _id: "f3", icon: <Zap className="h-10 w-10 text-cyan-accent" />, title: "Design Responsivo", description: "Seu site incrível em desktops, tablets e celulares automaticamente." },
  { _id: "f4", icon: <Rocket className="h-10 w-10 text-purple-accent" />, title: "Otimizado para SEO", description: "Ferramentas integradas para ajudar seu site a ranquear melhor." },
];

const SiteBuilderPage = () => {
  return (
    <div className="py-12 md:py-20 space-y-20">
      <motion.section
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="text-center"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
          Crie Seu Site Incrível com Nossos <span className="gradient-text">Desenvolvedores</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
          Transforme suas ideias em realidade com nossos Devs poderosos e Avançads. Sem necessidade de conhecimento técnico seu!
        </p>
        <Link to="/planos-hospedagem#construtor">
          <Button size="lg" className="bg-gradient-to-r from-cyan-accent to-purple-accent text-white hover:opacity-90 transition-opacity">
            Comece a Criar Agora!
          </Button>
        </Link>
      </motion.section>

      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative"
      >
        <div className="aspect-video bg-night-light rounded-xl shadow-2xl flex items-center justify-center p-8 border-2 border-purple-accent/30">
          <img  class="max-h-full max-w-full rounded-md" alt="Interface do construtor de sites NightHosts" src="https://images.unsplash.com/photo-1678690832311-bb6e361989ca" />
        </div>
        <div className="absolute -top-8 -left-8 w-24 h-24 bg-cyan-accent/20 rounded-full blur-2xl -z-10 animate-subtle-pulse"></div>
        <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-purple-accent/20 rounded-full blur-2xl -z-10 animate-subtle-pulse animation-delay-1000"></div>
      </motion.section>

      <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Recursos <span className="gradient-text">Poderosos e Intuitivos</span></h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map(feature => (
            <motion.div key={feature._id} variants={fadeIn} className="bg-night-light p-6 rounded-lg shadow-lg border border-cyan-accent/20 hover:shadow-cyan-accent/20 hover:shadow-xl transition-shadow duration-300">
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-center mb-2 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground text-sm text-center">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-16 bg-night-light rounded-xl"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Como Funciona? <span className="gradient-text">É Simples!</span></h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="p-6">
              <div className="flex items-center mb-3">
                <div className="bg-cyan-accent text-night-dark rounded-full h-8 w-8 flex items-center justify-center font-bold mr-3">1</div>
                <h3 className="text-xl font-semibold text-foreground">Escolha um Template</h3>
              </div>
              <p className="text-muted-foreground text-sm">Navegue por nossa galeria de templates criados por designers e escolha o que mais combina com seu projeto.</p>
            </div>
            <div className="p-6">
              <div className="flex items-center mb-3">
                <div className="bg-purple-accent text-white rounded-full h-8 w-8 flex items-center justify-center font-bold mr-3">2</div>
                <h3 className="text-xl font-semibold text-foreground">Personalize Facilmente</h3>
              </div>
              <p className="text-muted-foreground text-sm">Use o Chat de Desenvolvedores para adicionar qualquer coisa, imagens, cores e fontes. Sem complicação!</p>
            </div>
            <div className="p-6">
              <div className="flex items-center mb-3">
                <div className="bg-cyan-accent text-night-dark rounded-full h-8 w-8 flex items-center justify-center font-bold mr-3">3</div>
                <h3 className="text-xl font-semibold text-foreground">Publique Seu Site</h3>
              </div>
              <p className="text-muted-foreground text-sm">Com um clique, seu site estará online, pronto para impressionar seus visitantes e alcançar seus objetivos.</p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Pronto para Criar o Site dos Seus Sonhos?</h2>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
          O Construtor de Sites NightHosts está incluído em nossos planos de hospedagem.
        </p>
        <Link to="/planos-hospedagem">
          <Button size="lg" className="bg-gradient-to-r from-purple-accent to-cyan-accent text-white hover:opacity-90 transition-opacity">
            Ver Planos e Começar
          </Button>
        </Link>
      </motion.section>
    </div>
  );
};

export default SiteBuilderPage;
