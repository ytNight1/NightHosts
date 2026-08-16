
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const OrderSummary = ({ cart, totalPrice }) => {
  const navigate = useNavigate();

  const getCycleText = (cycle) => {
    if (cycle === 'annually') return 'Anual';
    if (cycle === 'monthly') return 'Mensal';
    return 'Pagamento Único'; // Fallback
  };

  return (
    <Card className="bg-night-light border-cyan-accent/30 shadow-lg shadow-cyan-accent/10 sticky top-24">
      <CardHeader>
        <CardTitle className="text-2xl text-cyan-accent">Resumo do Pedido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {cart.map(item => (
          <div key={item._id} className="flex justify-between items-start text-sm border-b border-border/50 pb-2 last:border-b-0">
            <div>
              <p className="font-medium text-foreground">{item.name}</p>
              <p className="text-xs text-muted-foreground">
                Ciclo: {getCycleText(item.cycle)}
              </p>
              <p className="text-xs text-muted-foreground">
                Preço Unitário: R$ {String(item.price).replace('.',',')}
              </p>
            </div>
            <p className="text-muted-foreground font-medium">
              R$ {(parseFloat(String(item.price).replace(',', '.')) * item.quantity).toFixed(2).replace('.', ',')}
            </p>
          </div>
        ))}
        <div className="flex justify-between text-lg font-bold text-foreground pt-3 border-t border-border mt-3">
          <span>Total</span>
          <span>R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
        </div>
      </CardContent>
        <CardFooter>
          <Button variant="outline" onClick={() => navigate('/carrinho')} className="w-full border-purple-accent text-purple-accent hover:bg-purple-accent hover:text-night-dark">
            Editar Carrinho
          </Button>
      </CardFooter>
    </Card>
  );
};

export default OrderSummary;
