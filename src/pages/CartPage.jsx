
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { Trash2, ShoppingCart, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const CartPage = () => {
  const { cart, removeItem, getTotalPrice, updateQuantity } = useCart();
  const navigate = useNavigate();
  const totalPrice = getTotalPrice();

  const getCycleText = (cycle) => {
    if (cycle === 'annually') return 'Anual';
    if (cycle === 'monthly') return 'Mensal';
    return 'Pagamento Único'; // Fallback
  };

  if (cart.length === 0) {
    return (
      <motion.div 
        variants={fadeIn} 
        initial="hidden" 
        animate="visible" 
        className="py-12 md:py-20 text-center container mx-auto px-4"
      >
        <ShoppingCart size={64} className="mx-auto text-muted-foreground mb-4" />
        <h1 className="text-3xl font-bold mb-4 text-foreground">Seu carrinho está vazio!</h1>
        <p className="text-muted-foreground mb-6">Parece que você ainda não adicionou nenhum plano.</p>
        <Button onClick={() => navigate('/planos-hospedagem')} className="bg-gradient-to-r from-cyan-accent to-purple-accent text-white hover:opacity-90">
          Ver Planos de Hospedagem
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      variants={fadeIn} 
      initial="hidden" 
      animate="visible" 
      className="py-12 md:py-20 container mx-auto px-4"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-foreground">Seu <span className="gradient-text">Carrinho</span></h1>
        <p className="text-lg text-muted-foreground">Revise os itens e prossiga para o pagamento.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 items-start">
        <div className="lg:col-span-2 space-y-6">
          {cart.map(item => (
            <motion.div key={item._id} variants={fadeIn} initial="hidden" animate="visible">
              <Card className="bg-night-light border-border/30 shadow-lg">
                <CardContent className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex-grow">
                    <h2 className="text-xl font-semibold text-foreground">{item.name}</h2>
                    <p className="text-sm text-muted-foreground">
                      Ciclo: {getCycleText(item.cycle)}
                    </p>
                    <p className="text-lg font-bold text-cyan-accent mt-1">
                      R$ {String(item.price).replace('.',',')}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 mt-4 sm:mt-0">
                    {/* Para planos, a quantidade é geralmente 1. Se precisar de controle de quantidade: */}
                    {/* <Input type="number" value={item.quantity} onChange={(e) => updateQuantity(item._id, parseInt(e.target.value))} className="w-20 text-center bg-night-dark border-border" min="1" /> */}
                    <p className="text-sm text-muted-foreground">Qtd: {item.quantity}</p>
                    <Button variant="ghost" size="icon" onClick={() => removeItem(item._id)} className="text-red-500 hover:text-red-400">
                      <Trash2 size={20} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="lg:col-span-1 sticky top-24">
          <Card className="bg-night-light border-purple-accent/30 shadow-xl shadow-purple-accent/10">
            <CardHeader>
              <CardTitle className="text-2xl text-purple-accent">Resumo da Compra</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>R$ {totalPrice.toFixed(2).replace('.',',')}</span>
              </div>
              {/* Adicionar frete ou impostos se aplicável */}
              <div className="flex justify-between text-lg font-bold text-foreground pt-3 border-t border-border mt-3">
                <span>Total</span>
                <span>R$ {totalPrice.toFixed(2).replace('.',',')}</span>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3">
              <Button 
                onClick={() => navigate('/checkout')} 
                size="lg" 
                className="w-full bg-gradient-to-r from-cyan-accent to-purple-accent text-white hover:opacity-90 font-semibold py-3 text-base"
              >
                Ir para Pagamento <ArrowRight size={20} className="ml-2" />
              </Button>
              <Button variant="outline" onClick={() => navigate('/planos-hospedagem')} className="w-full border-cyan-accent text-cyan-accent hover:bg-cyan-accent hover:text-night-dark">
                Continuar Comprando
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </motion.div>
  );
};

export default CartPage;
