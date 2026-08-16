
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CreditCard, FileText, PlusCircle, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
// Em um cenário real, você precisaria de uma função para criar a sessão do portal do cliente Stripe.
// Como estamos em um ambiente client-only e não temos um backend para criar a sessão,
// vamos simular o redirecionamento para uma URL genérica do Stripe.
// const STRIPE_CUSTOMER_PORTAL_URL = "https://billing.stripe.com/p/login/YOUR_PUBLISHABLE_KEY_PART"; // Exemplo, não funciona diretamente

const BillingSettingsTab = () => {
  const { toast } = useToast();

  const handleManageSubscription = () => {
    // Idealmente, aqui você chamaria sua API backend para criar uma sessão do Portal do Cliente Stripe
    // e então redirecionaria o usuário para a URL retornada.
    // Ex: const { data } = await supabase.functions.invoke('create-stripe-portal-session');
    // if (data.url) window.location.href = data.url;
    
    // Solução Client-Side (Limitada - Apenas informa o usuário):
    toast({
      title: "Gerenciar Assinatura",
      description: (
        <div>
          Para gerenciar seus pagamentos, assinaturas e faturas, acesse o{" "}
          <a 
            href="https://dashboard.stripe.com/login" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline text-cyan-accent hover:text-purple-accent"
          >
            Portal do Cliente Stripe
          </a>
          . Você precisará fazer login com o email usado na compra.
        </div>
      ),
      duration: 10000,
    });
  };

  // Placeholder data - In a real app, this would come from an API or Stripe
  const paymentMethods = [
    // { id: 'pm1', type: 'Visa', last4: '4242', expiry: '12/2025', primary: true },
  ];

  const invoices = [
    // { id: 'inv1', date: '2025-04-15', amount: 'R$ 52,00', status: 'Pago', pdfLink: '#' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <h2 className="text-2xl font-semibold text-foreground mb-6">Configurações de Faturamento</h2>

      <Card className="mb-8 bg-night-dark border-border shadow-md">
        <CardHeader>
          <CardTitle className="text-xl text-cyan-accent flex items-center">
            <CreditCard className="mr-2" /> Métodos de Pagamento e Assinaturas
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Gerencie seus métodos de pagamento e assinaturas através do portal seguro do Stripe.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {paymentMethods.length > 0 ? (
            paymentMethods.map(pm => (
              <div key={pm.id} className="flex justify-between items-center p-3 bg-night-light rounded-md mb-2">
                <div>
                  <p className="font-medium text-foreground">{pm.type} terminando em {pm.last4}</p>
                  <p className="text-sm text-muted-foreground">Expira em: {pm.expiry}</p>
                </div>
                {pm.primary && <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">Principal</span>}
              </div>
            ))
          ) : (
            <p className="text-muted-foreground mb-4">
              Seus métodos de pagamento e detalhes de assinatura são gerenciados de forma segura pelo Stripe.
            </p>
          )}
          <Button 
            variant="outline" 
            className="mt-4 border-purple-accent text-purple-accent hover:bg-purple-accent hover:text-night-dark w-full md:w-auto"
            onClick={handleManageSubscription}
          >
            <ExternalLink size={18} className="mr-2" /> Acessar Portal do Cliente Stripe
          </Button>
          <p className="text-xs text-muted-foreground mt-3">
            Você será redirecionado para o Stripe para gerenciar seus dados de pagamento e assinaturas.
          </p>
        </CardContent>
      </Card>

      <Card className="bg-night-dark border-border shadow-md">
        <CardHeader>
          <CardTitle className="text-xl text-cyan-accent flex items-center">
            <FileText className="mr-2" /> Histórico de Faturas
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Acesse suas faturas anteriores através do portal do Stripe.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {invoices.length > 0 ? (
            <ul className="space-y-2">
              {invoices.map(invoice => (
                <li key={invoice.id} className="flex justify-between items-center p-3 bg-night-light rounded-md">
                  <div>
                    <p className="font-medium text-foreground">Fatura #{invoice.id} - {invoice.date}</p>
                    <p className="text-sm text-muted-foreground">Total: {invoice.amount}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${invoice.status === 'Pago' ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                      {invoice.status}
                    </span>
                    <Button variant="link" size="sm" asChild className="text-cyan-accent hover:text-purple-accent">
                      <a href={invoice.pdfLink} target="_blank" rel="noopener noreferrer">Ver PDF</a>
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">Seu histórico de faturas está disponível no Portal do Cliente Stripe.</p>
          )}
           <p className="text-xs text-muted-foreground mt-4">
            Faturas são geradas automaticamente após pagamentos bem-sucedidos e podem ser acessadas no Stripe.
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default BillingSettingsTab;
