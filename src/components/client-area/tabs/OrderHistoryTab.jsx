
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShoppingBag, AlertCircle, Loader2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const OrderHistoryTab = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) {
        setLoading(false);
        setError("Usuário não autenticado.");
        return;
      }

      try {
        setLoading(true);
        const { data, error: fetchError } = await supabase
          .from('orders')
          .select(`
            id,
            created_at,
            amount_total,
            currency,
            payment_status,
            stripe_checkout_session_id,
            order_items (
              id,
              product_name,
              quantity,
              price_per_item
            )
          `)
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (fetchError) {
          throw fetchError;
        }
        
        setOrders(data || []);
      } catch (err) {
        console.error("Erro ao buscar pedidos:", err);
        setError(err.message || "Falha ao carregar histórico de pedidos.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'succeeded': return 'default'; // Greenish in default theme
      case 'pending': return 'secondary'; // Bluish/Grayish
      case 'failed': return 'destructive'; // Reddish
      case 'canceled': return 'outline'; // Grayish outline
      default: return 'outline';
    }
  };
  
  const getStatusText = (status) => {
    switch (status) {
      case 'succeeded': return 'Concluído';
      case 'pending': return 'Pendente';
      case 'failed': return 'Falhou';
      case 'canceled': return 'Cancelado';
      default: return status;
    }
  };


  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <Loader2 className="h-8 w-8 animate-spin text-purple-accent" />
        <p className="ml-2 text-muted-foreground">Carregando seus pedidos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="bg-red-900/20 border-red-500 text-red-300">
        <AlertCircle className="h-4 w-4 !text-red-300" />
        <AlertTitle>Erro ao Carregar Pedidos</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-10">
        <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold text-foreground">Nenhum pedido encontrado</h3>
        <p className="text-muted-foreground">Você ainda não fez nenhum pedido conosco.</p>
        <Button variant="link" className="mt-4 text-cyan-accent hover:text-purple-accent" onClick={() => window.location.href = '/planos-hospedagem'}>
          Ver Planos de Hospedagem
        </Button>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <h2 className="text-2xl font-semibold text-foreground mb-6">Seu Histórico de Pedidos</h2>
      <div className="space-y-6">
        {orders.map((order) => (
          <Card key={order.id} className="bg-night-dark border-border shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row justify-between items-start pb-3">
              <div>
                <CardTitle className="text-lg text-cyan-accent">
                  Pedido #{order.id.substring(0, 8)}
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Realizado em: {new Date(order.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </CardDescription>
              </div>
              <Badge variant={getStatusBadgeVariant(order.payment_status)} className="text-xs">
                {getStatusText(order.payment_status)}
              </Badge>
            </CardHeader>
            <CardContent>
              {order.order_items && order.order_items.length > 0 ? (
                <ul className="space-y-2 mb-3">
                  {order.order_items.map(item => (
                    <li key={item.id} className="flex justify-between items-center text-sm p-2 bg-night-dark/50 rounded-md">
                      <span>{item.product_name} (x{item.quantity})</span>
                      <span className="font-medium text-foreground">
                        R$ {(item.price_per_item * item.quantity).toFixed(2).replace('.', ',')}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground mb-3">Nenhum item detalhado para este pedido.</p>
              )}
               <div className="border-t border-border pt-3 mt-3 flex justify-between items-center">
                <span className="text-sm font-semibold text-foreground">Total do Pedido:</span>
                <span className="text-lg font-bold text-purple-accent">
                  R$ {parseFloat(order.amount_total).toFixed(2).replace('.', ',')}
                </span>
              </div>
            </CardContent>
            {order.stripe_checkout_session_id && order.payment_status === 'succeeded' && (
                 <CardFooter>
                    <Button 
                        variant="outline" 
                        size="sm" 
                        className="border-cyan-accent text-cyan-accent hover:bg-cyan-accent hover:text-night-dark w-full"
                        onClick={() => {
                            const stripeReceiptUrl = `https://dashboard.stripe.com/test/payments/${order.stripe_checkout_session_id.replace('cs_test_', 'pi_')}`; // This is a guess, Stripe receipt URLs can vary.
                            // For live mode, it would be dashboard.stripe.com/payments/...
                            // A more robust way is to store the actual charge ID if available or use Stripe's customer portal.
                            // This link might not work directly if the session ID doesn't map directly to a payment intent ID in this format.
                            // A better approach for receipts is usually via Stripe's Customer Portal or by generating them via API (backend).
                            // For now, this is a placeholder for a potential link.
                            // A safer bet is to link to the Stripe dashboard if the user has access, or provide a generic message.
                            // For client-only, direct receipt links are tricky.
                            // Let's just log it for now or show a message.
                            console.log("Tentando acessar recibo para: ", order.stripe_checkout_session_id);
                            alert("A funcionalidade de visualização de recibo detalhado do Stripe está em desenvolvimento. Você pode verificar seus pagamentos em seu painel Stripe.");
                        }}
                    >
                        <ExternalLink size={16} className="mr-2" /> Ver Detalhes / Recibo (Em breve)
                    </Button>
                 </CardFooter>
            )}
          </Card>
        ))}
      </div>
    </motion.div>
  );
};

export default OrderHistoryTab;
