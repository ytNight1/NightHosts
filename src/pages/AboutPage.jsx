
import React from 'react';
import { motion } from 'framer-motion';
import { Users, Zap, ShieldCheck, Target } from 'lucide-react';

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

const teamMembers = [
  { _id: "tm1", name: "Night The Host", role: "CEO & Founder", imageText: "AW", description: "Visionária apaixonada por tecnologia e inovação." },
  { _id: "tm2", name: "Night The Builder", role: "CTO", imageText: "BB", description: "Mestre em infraestrutura e performance de servidores." },
];

const AboutPage = () => {
  return (
    <div className="py-12 md:py-20 space-y-20">
      <motion.section
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="text-center"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
          Sobre a <span className="gradient-text">NightHosts</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Nossa missão é fornecer soluções de hospedagem de ponta, combinando tecnologia inovadora, desempenho superior e suporte técnico excepcional para capacitar sua presença online.
        </p>
      </motion.section>

      <motion.section
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-12 items-center"
      >
        <motion.div variants={fadeIn}>
          <img  class="rounded-xl shadow-2xl w-full h-auto object-cover" alt="Escritório moderno da NightHosts" src="https://images.unsplash.com/photo-1651009188116-bb5f80eaf6aa" />
        </motion.div>
        <motion.div variants={fadeIn} className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Nossa História</h2>
          <p className="text-muted-foreground">
            Fundada em 2020 por entusiastas da tecnologia, a NightHosts nasceu da crença de que todos merecem uma hospedagem confiável e de alta qualidade. Desde então, temos crescido exponencialmente, sempre focados em inovação e na satisfação de nossos clientes.
          </p>
          <p className="text-muted-foreground">
            Acreditamos que a tecnologia deve ser uma facilitadora, não uma barreira. Por isso, investimos constantemente em infraestrutura de ponta e em uma equipe de especialistas dedicados a oferecer o melhor serviço possível.
          </p>
        </motion.div>
      </motion.section>

      <motion.section
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-16 bg-night-light rounded-xl"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Nossos <span className="gradient-text">Valores</span></h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
          {[
            { _id: "v1", icon: <Zap className="h-10 w-10 text-cyan-accent" />, title: "Inovação", description: "Buscamos constantemente as melhores tecnologias." },
            { _id: "v2", icon: <ShieldCheck className="h-10 w-10 text-purple-accent" />, title: "Confiabilidade", description: "Infraestrutura robusta para garantir uptime." },
            { _id: "v3", icon: <Users className="h-10 w-10 text-cyan-accent" />, title: "Foco no Cliente", description: "Sua satisfação é nossa prioridade." },
            { _id: "v4", icon: <Target className="h-10 w-10 text-purple-accent" />, title: "Excelência", description: "Compromisso com a qualidade em tudo que fazemos." },
          ].map(value => (
            <motion.div key={value._id} variants={fadeIn} className="text-center p-6">
              <div className="flex justify-center mb-4">{value.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">{value.title}</h3>
              <p className="text-muted-foreground text-sm">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Conheça Nossa <span className="gradient-text">Equipe</span> (Exemplo)</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map(member => (
            <motion.div key={member._id} variants={fadeIn} className="bg-night-light p-6 rounded-lg shadow-lg text-center border border-purple-accent/20">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-accent to-purple-accent mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-white">
                {member.imageText}
              </div>
              <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
              <p className="text-purple-accent font-medium">{member.role}</p>
              <p className="text-muted-foreground text-sm mt-2">{member.description}</p>
            </motion.div>
          ))}
        </div>
         <p className="text-center text-muted-foreground mt-8 text-sm">
            Nota: As imagens e nomes da equipe são ilustrativos.
          </p>
      </motion.section>
    </div>
  );
};

export default AboutPage;
