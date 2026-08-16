
import React from 'react';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const TermsPage = () => {
  return (
    <motion.div 
      variants={fadeIn} 
      initial="hidden" 
      animate="visible" 
      className="py-12 md:py-20 prose prose-invert max-w-4xl mx-auto prose-headings:text-cyan-accent prose-a:text-purple-accent hover:prose-a:text-purple-400"
    >
      <h1 className="gradient-text">Termos de Uso</h1>
      <p className="text-muted-foreground">Última atualização: 09 de Maio de 2025</p>

      <h2>1. Aceitação dos Termos</h2>
      <p>Ao acessar ou usar os serviços da NightHosts ("Nós", "Nosso"), você concorda em cumprir e estar vinculado a estes Termos de Uso. Se você não concordar com estes termos, por favor, não use nossos serviços.</p>

      <h2>2. Descrição dos Serviços</h2>
      <p>A NightHosts oferece soluções de hospedagem de sites, registro de domínios, construção de páginas e outros serviços relacionados à presença online.</p>

      <h2>3. Contas de Usuário</h2>
      <p>Para acessar certos recursos, você pode precisar criar uma conta. Você é responsável por manter a confidencialidade de sua conta e senha e por todas as atividades que ocorrem sob sua conta. Você concorda em nos notificar imediatamente sobre qualquer uso não autorizado de sua conta.</p>

      <h2>4. Uso Aceitável</h2>
      <p>Você concorda em não usar nossos serviços para:</p>
      <ul>
        <li>Qualquer propósito ilegal ou não autorizado.</li>
        <li>Enviar spam ou mensagens não solicitadas.</li>
        <li>Hospedar conteúdo que infrinja direitos autorais, marcas registradas ou outros direitos de propriedade intelectual.</li>
        <li>Distribuir malware, vírus ou qualquer outro código destrutivo.</li>
        <li>Atividades que sobrecarreguem ou prejudiquem nossos servidores ou redes.</li>
      </ul>

      <h2>5. Pagamentos e Renovações</h2>
      <p>Os preços dos serviços são listados em nosso site. Os pagamentos são devidos antecipadamente. Os planos de assinatura podem ser renovados automaticamente, a menos que cancelados por você. Detalhes sobre faturamento, reembolsos e cancelamentos estão disponíveis em nossa Política de Pagamento.</p>

      <h2>6. Propriedade Intelectual</h2>
      <p>Todo o conteúdo do site NightHosts, incluindo texto, gráficos, logotipos e software, é propriedade da NightHosts ou de seus licenciadores e é protegido por leis de direitos autorais.</p>
      
      <h2>7. Limitação de Responsabilidade</h2>
      <p>A NightHosts não será responsável por quaisquer danos diretos, indiretos, incidentais, especiais ou consequenciais resultantes do uso ou da incapacidade de usar nossos serviços.</p>

      <h2>8. Modificações nos Termos</h2>
      <p>Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. As alterações entrarão em vigor após a publicação em nosso site. Seu uso continuado dos serviços após tais alterações constitui sua aceitação dos novos termos.</p>

      <h2>9. Rescisão</h2>
      <p>Podemos suspender ou rescindir seu acesso aos nossos serviços a qualquer momento, por qualquer motivo, incluindo violação destes Termos de Uso.</p>

      <h2>10. Lei Aplicável</h2>
      <p>Estes Termos de Uso serão regidos e interpretados de acordo com as leis do Brasil.</p>

      <h2>11. Contato</h2>
      <p>Se você tiver alguma dúvida sobre estes Termos de Uso, entre em contato conosco em <a href="mailto:legal@nighthosts.com">legal@nighthosts.com</a>.</p>
      
      <p className="text-center text-sm text-muted-foreground mt-12">
        Este é um documento de exemplo. Recomenda-se consultar um profissional jurídico para garantir a conformidade legal.
      </p>
    </motion.div>
  );
};

export default TermsPage;
