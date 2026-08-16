
import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-night-light/50 border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <Zap className="h-8 w-8 text-cyan-accent" />
              <h1 className="text-2xl font-bold gradient-text">NightHosts</h1>
            </Link>
            <p className="text-muted-foreground text-sm">
              Soluções completas de hospedagem, domínios e construção de sites.
            </p>
          </div>

          <div>
            <h5 className="font-semibold text-foreground mb-3">Serviços</h5>
            <ul className="space-y-2">
              <li><Link to="/planos-hospedagem" className="text-sm text-muted-foreground hover:text-cyan-accent">Planos de Hospedagem</Link></li>
              <li><Link to="/construtor-sites" className="text-sm text-muted-foreground hover:text-cyan-accent">Construtor de Sites</Link></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-cyan-accent">Registro de Domínios</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-foreground mb-3">Empresa</h5>
            <ul className="space-y-2">
              <li><Link to="/sobre" className="text-sm text-muted-foreground hover:text-cyan-accent">Sobre Nós</Link></li>
              <li><Link to="/blog" className="text-sm text-muted-foreground hover:text-cyan-accent">Blog</Link></li>
              <li><Link to="/contato" className="text-sm text-muted-foreground hover:text-cyan-accent">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-foreground mb-3">Legal</h5>
            <ul className="space-y-2">
              <li><Link to="/termos-de-uso" className="text-sm text-muted-foreground hover:text-cyan-accent">Termos de Uso</Link></li>
              <li><Link to="/politica-de-privacidade" className="text-sm text-muted-foreground hover:text-cyan-accent">Política de Privacidade</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} NightHosts. Todos os direitos reservados.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-cyan-accent"><Facebook size={20} /></a>
            <a href="#" className="text-muted-foreground hover:text-cyan-accent"><Instagram size={20} /></a>
            <a href="#" className="text-muted-foreground hover:text-cyan-accent"><Twitter size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
