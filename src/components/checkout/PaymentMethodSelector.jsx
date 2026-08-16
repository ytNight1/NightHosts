
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Lock, Loader2, CreditCard as StripeIcon } from 'lucide-react';

const PaymentMethodSelector = ({ 
  onSubmit, 
  isProcessing, 
  totalPrice,
  email,
  name,
  isStripeConfigured
}) => {
  return (
    <Card className="bg-night-light border-purple-accent/30 shadow-xl shadow-purple-accent/10">
      <CardContent className="pt-6">
          <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2 mb-4">Pagamento com Stripe</h3>
          {!isStripeConfigured && (
            <p className="text-sm text-yellow-400 bg-yellow-900/30 p-3 rounded-md mb-4">
              Configuração do Stripe pendente: Chave publicável ou ID do preço não fornecidos. O pagamento real não funcionará.
            </p>
          )}
          <p className="text-muted-foreground">
            Você será redirecionado para a página de checkout seguro do Stripe para completar sua compra.
          </p>
      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-4 pt-6">
        <Button 
          type="button" 
          onClick={onSubmit}
          size="lg" 
          className="w-full bg-gradient-to-r from-cyan-accent to-purple-accent text-white hover:opacity-90 font-semibold py-3 text-base"
          disabled={isProcessing || !email || !name || !isStripeConfigured}
        >
          {isProcessing ? (
            <><Loader2 size={20} className="mr-2 animate-spin" /> Processando...</>
          ) : (
            <><StripeIcon size={20} className="mr-2" /> 
            {`Pagar R$ ${totalPrice.toFixed(2).replace('.', ',')} com Stripe`}
            </>
          )}
        </Button>
        <p className="text-xs text-muted-foreground text-center">
          <Lock size={12} className="inline mr-1" /> 
          Pagamento seguro e processado pelo Stripe.
        </p>
      </CardFooter>
    </Card>
  );
};

export default PaymentMethodSelector;
