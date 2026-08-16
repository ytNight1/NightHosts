
import React from 'react';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const PrivacyPage = () => {
  return (
    <motion.div 
      variants={fadeIn} 
      initial="hidden" 
      animate="visible" 
      className="py-12 md:py-20 prose prose-invert max-w-4xl mx-auto prose-headings:text-cyan-accent prose-a:text-purple-accent hover:prose-a:text-purple-400"
    >
      <h1 className="gradient-text">Política de Privacidade</h1>
      <p className="text-muted-foreground">Última atualização: 09 de Maio de 2025</p>

      <h2>1. Introdução</h2>
      <p>A NightHosts ("Nós", "Nosso") está comprometida em proteger sua privacidade. Esta Política de Privacidade explica como coletamos, usamos, divulgamos e protegemos suas informações pessoais quando você utiliza nossos serviços.</p>

      <h2>2. Informações que Coletamos</h2>
      <p>Podemos coletar os seguintes tipos de informações:</p>
      <ul>
        <li><strong>Informações Pessoais:</strong> Nome, endereço de e-mail, número de telefone, endereço de cobrança e informações de pagamento quando você se cadastra ou compra nossos serviços.</li>
        <li><strong>Informações de Uso:</strong> Endereço IP, tipo de navegador, sistema operacional, páginas visitadas, tempo gasto em nosso site e outras informações de diagnóstico.</li>
        <li><strong>Cookies e Tecnologias de Rastreamento:</strong> Usamos cookies para melhorar sua experiência em nosso site. Você pode controlar o uso de cookies através das configurações do seu navegador.</li>
      </ul>

      <h2>3. Como Usamos Suas Informações</h2>
      <p>Usamos suas informações para:</p>
      <ul>
        <li>Fornecer, operar e manter nossos serviços.</li>
        <li>Processar suas transações e gerenciar sua conta.</li>
        <li>Melhorar, personalizar e expandir nossos serviços.</li>
        <li>Comunicar com você, incluindo responder a perguntas e fornecer suporte.</li>
        <li>Enviar e-mails de marketing e promocionais (com seu consentimento).</li>
        <li>Prevenir fraudes e garantir a segurança de nossos serviços.</li>
        <li>Cumprir obrigações legais.</li>
      </ul>

      <h2>4. Compartilhamento de Informações</h2>
      <p>Não vendemos suas informações pessoais. Podemos compartilhar suas informações com:</p>
      <ul>
        <li><strong>Provedores de Serviços Terceirizados:</strong> Que nos ajudam a operar nossos negócios (ex: processadores de pagamento, provedores de e-mail marketing). Esses provedores têm acesso limitado às suas informações e são obrigados a protegê-las.</li>
        <li><strong>Obrigações Legais:</strong> Se exigido por lei ou em resposta a solicitações válidas de autoridades públicas.</li>
        <li><strong>Transferências de Negócios:</strong> Em caso de fusão, aquisição ou venda de ativos, suas informações podem ser transferidas.</li>
      </ul>

      <h2>5. Segurança de Dados</h2>
      <p>Implementamos medidas de segurança para proteger suas informações pessoais. No entanto, nenhum método de transmissão pela Internet ou armazenamento eletrônico é 100% seguro.</p>

      <h2>6. Seus Direitos de Privacidade</h2>
      <p>Dependendo da sua jurisdição, você pode ter os seguintes direitos:</p>
      <ul>
        <li>Acessar, corrigir ou excluir suas informações pessoais.</li>
        <li>Restringir ou opor-se ao processamento de suas informações.</li>
        <li>Retirar seu consentimento (quando aplicável).</li>
        <li>Portabilidade de dados.</li>
      </ul>
      <p>Para exercer esses direitos, entre em contato conosco.</p>

      <h2>7. Privacidade de Crianças</h2>
      <p>Nossos serviços não são direcionados a crianças menores de 13 anos (ou idade aplicável em sua jurisdição). Não coletamos intencionalmente informações pessoais de crianças.</p>

      <h2>8. Links para Outros Sites</h2>
      <p>Nosso site pode conter links para outros sites que não são operados por nós. Não somos responsáveis pelas práticas de privacidade desses sites.</p>

      <h2>9. Alterações a Esta Política de Privacidade</h2>
      <p>Podemos atualizar nossa Política de Privacidade periodicamente. Notificaremos você sobre quaisquer alterações publicando a nova política em nosso site.</p>

      <h2>10. Contato</h2>
      <p>Se você tiver alguma dúvida sobre esta Política de Privacidade, entre em contato conosco em <a href="mailto:privacidade@nighthosts.com">privacidade@nighthosts.com</a>.</p>
      
      <p className="text-center text-sm text-muted-foreground mt-12">
        Este é um documento de exemplo. Recomenda-se consultar um profissional jurídico para garantir a conformidade legal.
      </p>
    </motion.div>
  );
};

export default PrivacyPage;
