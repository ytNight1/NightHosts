
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CreditCard } from 'lucide-react';

const CheckoutForm = ({ formData, handleChange }) => {
  return (
    <>
      <CardHeader>
        <CardTitle className="text-2xl text-purple-accent flex items-center">
          <CreditCard className="mr-3" /> Detalhes da Compra
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Insira suas informações. Você será redirecionado para o Stripe para um pagamento seguro.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">Informações Pessoais</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-gray-300">Nome Completo</Label>
            <Input id="name" value={formData.name} onChange={handleChange} required className="bg-night-dark border-border focus:border-cyan-accent text-white placeholder-gray-500" placeholder="Seu Nome Completo"/>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-gray-300">Email</Label>
            <Input id="email" type="email" value={formData.email} onChange={handleChange} required className="bg-night-dark border-border focus:border-cyan-accent text-white placeholder-gray-500" placeholder="seu@email.com"/>
          </div>
        </div>
      </CardContent>
    </>
  );
};

export default CheckoutForm;
