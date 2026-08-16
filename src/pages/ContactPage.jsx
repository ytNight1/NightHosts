
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Mail, Send, Loader2, MapPin, Phone } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';

const ContactPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!name || !email || !message) {
      toast({
        title: 'Campos Obrigatórios',
        description: 'Por favor, preencha nome, email e mensagem.',
        variant: 'destructive',
      });
      setLoading(false);
      return;
    }

    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert([{ name, email, subject, message }]);

      if (error) throw error;

      toast({
        title: 'Mensagem Enviada!',
        description: 'Obrigado por entrar em contato. Responderemos em breve.',
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (error) {
      toast({
        title: 'Erro ao Enviar Mensagem',
        description: error.message || 'Não foi possível enviar sua mensagem. Tente novamente.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: <MapPin size={24} className="text-purple-accent" />,
      title: "Nosso Endereço",
      details: ["Rua das Inovações, 123", "Tech City, TC 45678"],
      link: "https://www.openstreetmap.org/?mlat=0&mlon=0#map=19/0/0",
    },
    {
      icon: <Mail size={24} className="text-cyan-accent" />,
      title: "Email para Contato",
      details: ["suporte@nighthosts.com", "vendas@nighthosts.com"],
      link: "mailto:suporte@nighthosts.com",
    },
    {
      icon: <Phone size={24} className="text-purple-accent" />,
      title: "Telefone",
      details: ["(11) 98765-4321", "(11) 1234-5678"],
      link: "tel:+5511987654321",
    },
  ];


  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="py-12 md:py-20 bg-night-dark text-gray-100"
    >
      <div className="container mx-auto px-4">
        <header className="text-center mb-12 md:mb-16">
          <div className="inline-block p-4 bg-purple-accent/10 rounded-full mb-4">
            <Mail size={48} className="text-purple-accent" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Entre em <span className="gradient-text">Contato</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tem alguma dúvida, sugestão ou precisa de suporte? Nossa equipe está pronta para ajudar!
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Card className="bg-night-light border-purple-accent/30 shadow-xl">
              <CardHeader>
                <CardTitle className="text-cyan-accent text-2xl">Envie sua Mensagem</CardTitle>
                <CardDescription className="text-gray-400">Preencha o formulário abaixo e retornaremos o mais breve possível.</CardDescription>
              </CardHeader>
              <form onSubmit={handleSubmit}>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-gray-300">Nome Completo</Label>
                      <Input id="name" type="text" placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} required className="bg-night-dark border-purple-accent/50 text-white focus:border-cyan-accent" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-300">Email</Label>
                      <Input id="email" type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="bg-night-dark border-purple-accent/50 text-white focus:border-cyan-accent" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-gray-300">Assunto (Opcional)</Label>
                    <Input id="subject" type="text" placeholder="Sobre o que gostaria de falar?" value={subject} onChange={(e) => setSubject(e.target.value)} className="bg-night-dark border-purple-accent/50 text-white focus:border-cyan-accent" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-gray-300">Sua Mensagem</Label>
                    <Textarea id="message" placeholder="Digite sua mensagem aqui..." value={message} onChange={(e) => setMessage(e.target.value)} required className="bg-night-dark border-purple-accent/50 text-white focus:border-cyan-accent min-h-[150px]" />
                  </div>
                  <Button type="submit" className="w-full bg-gradient-to-r from-cyan-accent to-purple-accent hover:opacity-90 text-white text-lg py-3" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Enviar Mensagem <Send size={18} className="ml-2" />
                      </>
                    )}
                  </Button>
                </CardContent>
              </form>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-8"
          >
            <h2 className="text-2xl font-semibold text-foreground mb-6">Outras Formas de Contato</h2>
            {contactInfo.map((info, index) => (
              <Card key={index} className="bg-night-light border-cyan-accent/30 shadow-lg">
                <CardContent className="p-6 flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-1">{info.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-cyan-accent mb-1">{info.title}</h3>
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-muted-foreground">
                        <a href={info.link} target="_blank" rel="noopener noreferrer" className="hover:text-purple-accent transition-colors">
                          {detail}
                        </a>
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
             <div className="mt-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">Nossa Localização</h3>
                <div className="aspect-video rounded-lg overflow-hidden border-2 border-purple-accent/30 shadow-xl">
                  <iframe
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-46.6393900%2C-23.5520000%2C-46.6303900%2C-23.5450000&layer=mapnik&marker=-23.5485000%2C-46.6348900"
                    width="100%"
                    height="100%"
                    style={{ border:0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Mapa da NightHosts"
                  ></iframe>
                </div>
              </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactPage;
