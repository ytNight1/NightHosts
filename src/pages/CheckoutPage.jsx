
import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import CheckoutForm from '@/components/checkout/CheckoutForm';
import OrderSummary from '@/components/checkout/OrderSummary';
import PaymentMethodSelector from '@/components/checkout/PaymentMethodSelector';
import { initializeStripe, redirectToStripeCheckout, handleStripeSuccess, STRIPE_PUBLISHABLE_KEY } from '@/components/checkout/StripeHandler';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const CheckoutPage = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const totalPrice = getTotalPrice();

  const [stripeInstance, setStripeInstance] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isStripeConfigured, setIsStripeConfigured] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const memoizedToast = useCallback(toast, []);
  const memoizedClearCart = useCallback(clearCart, []);
  const memoizedNavigate = useCallback(navigate, []);

  useEffect(() => {
    if (user) {
        setFormData(prev => ({
            ...prev,
            name: user.user_metadata?.full_name || prev.name || '',
            email: user.email || prev.email || ''
        }));
    }
  }, [user]);

  useEffect(() => {
    const initStripe = async () => {
      console.log("CheckoutPage: Iniciando Stripe...");
      const stripe = await initializeStripe(STRIPE_PUBLISHABLE_KEY, memoizedToast);
      setStripeInstance(stripe);
      if (stripe) {
        console.log("CheckoutPage: Stripe inicializado com sucesso.");
        setIsStripeConfigured(true);
      } else {
        console.warn("CheckoutPage: Falha ao inicializar Stripe. Stripe instance é null.");
        setIsStripeConfigured(false);
      }
    };
    initStripe();
  }, [memoizedToast]);

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const sessionId = query.get("stripe_session_id"); 
    const canceled = query.get("stripe_canceled");

    if (sessionId) {
      console.log("CheckoutPage: Stripe session ID encontrado na URL:", sessionId);
      handleStripeSuccess(sessionId, memoizedToast, memoizedClearCart, memoizedNavigate);
      window.history.replaceState(null, null, window.location.pathname);
    } else if (canceled) {
      console.log("CheckoutPage: Pagamento cancelado pelo Stripe.");
      memoizedToast({
        title: "Pagamento Cancelado",
        description: "Seu pagamento foi cancelado. Você pode tentar novamente.",
        variant: "destructive",
        duration: 7000,
      });
       window.history.replaceState(null, null, window.location.pathname);
    }
  }, [location.search, memoizedToast, memoizedClearCart, memoizedNavigate]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };
  
  const handleStripePayment = async () => {
    console.log("CheckoutPage: handleStripePayment: Iniciando processo de pagamento.");
    if (!user) {
      console.log("CheckoutPage: handleStripePayment: Usuário não autenticado.");
      memoizedToast({
        title: "Usuário não autenticado",
        description: "Por favor, faça login para continuar com o pagamento.",
        variant: "destructive",
      });
      navigate('/area-cliente?tab=login&redirect=/checkout');
      return;
    }
    console.log("CheckoutPage: handleStripePayment: Usuário autenticado:", user.email, "ID:", user.id);

    if (!stripeInstance || !isStripeConfigured) {
      console.log("CheckoutPage: handleStripePayment: Stripe não inicializado ou não configurado.", { stripeInstancePresent: !!stripeInstance, isStripeConfigured });
      memoizedToast({
        title: "Erro de Configuração do Stripe",
        description: "Não foi possível iniciar o pagamento. Verifique a chave publicável do Stripe.",
        variant: "destructive",
      });
      return;
    }
    console.log("CheckoutPage: handleStripePayment: Stripe está configurado.");

    if (!formData.name || !formData.email) {
      console.log("CheckoutPage: handleStripePayment: Campos obrigatórios não preenchidos.", formData);
      memoizedToast({
        title: "Campos Obrigatórios",
        description: "Por favor, preencha seu nome e email.",
        variant: "destructive",
      });
      return;
    }
    console.log("CheckoutPage: handleStripePayment: Formulário válido.", formData);
    
    if (cart.length === 0) {
      console.log("CheckoutPage: handleStripePayment: Carrinho vazio.");
      memoizedToast({
        title: "Carrinho Vazio",
        description: "Adicione itens ao carrinho antes de prosseguir.",
        variant: "destructive",
      });
      return;
    }
    console.log("CheckoutPage: handleStripePayment: Carrinho com itens:", cart.length);

    const itemsMissingPriceId = cart.filter(item => !item.stripePriceId || item.stripePriceId.includes("PLACEHOLDER") || item.stripePriceId.includes("SUBSTITUA"));
    if (itemsMissingPriceId.length > 0) {
      console.log("CheckoutPage: handleStripePayment: Itens com Price ID inválido:", itemsMissingPriceId);
      memoizedToast({
        title: "Configuração de Produto Incompleta",
        description: `Os seguintes itens não possuem um ID de preço do Stripe válido: ${itemsMissingPriceId.map(item => item.name).join(', ')}. Contate o suporte ou verifique os IDs dos produtos.`,
        variant: "destructive",
        duration: 10000,
      });
      return;
    }
    console.log("CheckoutPage: handleStripePayment: Todos os itens têm Price IDs válidos.");

    setIsProcessing(true);
    console.log("CheckoutPage: handleStripePayment: Definido isProcessing para true.");

    const lineItems = cart.map(item => ({ 
      price: item.stripePriceId, 
      quantity: item.quantity 
    }));
    console.log("CheckoutPage: handleStripePayment: Line items para Stripe:", lineItems);
    
    const cartItemsForDB = cart.map(item => {
      const priceString = String(item.price).replace('R$', '').replace(',', '.').trim();
      const price = parseFloat(priceString);
      if (isNaN(price)) {
        console.error(`CheckoutPage: handleStripePayment: Preço inválido para o item ${item.name} no cartItemsForDB: ${item.price}`);
        memoizedToast({ title: "Erro de Preço", description: `Preço inválido para o item ${item.name}.`, variant: "destructive" });
        setIsProcessing(false);
        return null; 
      }
      return {
        product_name: item.name,
        quantity: item.quantity,
        price_per_item: price,
        cycle: item.cycle || 'one-time', // Certificar que cycle está presente
        stripePriceId: item.stripePriceId, // Certificar que stripePriceId está presente
      };
    }).filter(item => item !== null);

    if (cartItemsForDB.length !== cart.length) {
       console.error("CheckoutPage: handleStripePayment: Alguns itens tiveram preços inválidos e foram removidos.");
       setIsProcessing(false);
       return;
    }


    console.log("CheckoutPage: handleStripePayment: Itens do carrinho para DB:", cartItemsForDB);
    console.log("CheckoutPage: handleStripePayment: Email do cliente para Stripe:", formData.email);
    console.log("CheckoutPage: handleStripePayment: User ID para DB:", user.id);
    console.log("CheckoutPage: handleStripePayment: Preço Total para DB:", totalPrice);


    await redirectToStripeCheckout(
      stripeInstance,
      lineItems, 
      formData.email, 
      memoizedToast, 
      () => {
        console.log("CheckoutPage: handleStripePayment: redirectToStripeCheckout finalizado (callback onFinally). Definindo isProcessing para false.");
        setIsProcessing(false);
      },
      cartItemsForDB,
      user.id,
      totalPrice
    );
  };

  const queryParams = new URLSearchParams(location.search);
  const hasStripeParams = queryParams.has("stripe_session_id") || queryParams.has("stripe_canceled");

  if (cart.length === 0 && !hasStripeParams) {
    return (
      <motion.div 
        variants={fadeIn} 
        initial="hidden" 
        animate="visible" 
        className="py-12 md:py-20 text-center container mx-auto px-4"
      >
        <ShoppingBag size={64} className="mx-auto text-muted-foreground mb-4" />
        <h1 className="text-3xl font-bold mb-4 text-foreground">Seu carrinho está vazio!</h1>
        <p className="text-muted-foreground mb-6">Adicione itens ao seu carrinho antes de prosseguir para o checkout.</p>
        <Button onClick={() => navigate('/planos-hospedagem')} className="bg-gradient-to-r from-cyan-accent to-purple-accent text-white hover:opacity-90">
          Ver Planos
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
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-foreground">Finalizar <span className="gradient-text">Compra</span></h1>
        <p className="text-lg text-muted-foreground">Revise seu pedido e insira os detalhes para pagamento com Stripe.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 items-start">
        <div className="lg:col-span-2 space-y-8">
          <form onSubmit={(e) => e.preventDefault()} id="checkout-main-form">
            <Card className="bg-night-light border-purple-accent/30 shadow-xl shadow-purple-accent/10">
              <CheckoutForm 
                formData={formData} 
                handleChange={handleChange} 
              />
            </Card>
          </form>
          <PaymentMethodSelector
              onSubmit={handleStripePayment}
              isProcessing={isProcessing}
              totalPrice={totalPrice}
              email={formData.email}
              name={formData.name}
              isStripeConfigured={isStripeConfigured}
          />
        </div>

        <div className="lg:col-span-1">
          <OrderSummary cart={cart} totalPrice={totalPrice} />
        </div>
      </div>
    </motion.div>
  );
};

export default CheckoutPage;
