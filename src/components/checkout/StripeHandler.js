
import { loadStripe } from '@stripe/stripe-js';
import { supabase } from '@/lib/supabaseClient';

export const STRIPE_PUBLISHABLE_KEY = "pk_live_51RNLS7DyVA5DhuL7Zhywc0ecPmZL6h1e5fydI1BjrgLoTyPheTSgLujZLPXbeY8JoJXRqmvRSpMbVPujePptzzU700f3If3NgK";

export const initializeStripe = async (publishableKey, toast) => {
  console.log("StripeHandler: initializeStripe chamado com key:", publishableKey);
  if (!publishableKey || publishableKey === "YOUR_STRIPE_PUBLISHABLE_KEY_PLACEHOLDER" || (publishableKey.startsWith("pk_test_") && publishableKey.length < 60) || (publishableKey.startsWith("pk_live_") && publishableKey.length < 60) ) {
    let description = "A chave publicável do Stripe não foi fornecida ou é inválida. O pagamento não funcionará.";
    if (publishableKey && (publishableKey.startsWith("pk_test_") || publishableKey.startsWith("pk_live_")) && publishableKey.length < 60) {
        description = "A chave do Stripe parece incompleta. Verifique a chave no painel do Stripe.";
    } else if (publishableKey === "YOUR_STRIPE_PUBLISHABLE_KEY_PLACEHOLDER") {
        description = "A chave publicável do Stripe é um placeholder. Substitua pela sua chave real.";
    }
    
    console.error("StripeHandler: Stripe Publishable Key não configurada ou inválida:", publishableKey);
    toast({
      title: "Configuração do Stripe Incompleta",
      description: description,
      variant: "destructive",
      duration: 10000,
    });
    return null;
  }
  
  try {
    console.log("StripeHandler: Tentando carregar Stripe...");
    const stripeInstance = await loadStripe(publishableKey);
    console.log("StripeHandler: Stripe carregado com sucesso.");
    return stripeInstance;
  } catch (error) {
    console.error("StripeHandler: Erro ao carregar Stripe.js:", error);
    toast({
      title: "Erro ao Carregar Stripe",
      description: "Não foi possível inicializar o sistema de pagamento. Tente novamente mais tarde.",
      variant: "destructive",
      duration: 7000,
    });
    return null;
  }
};

export const redirectToStripeCheckout = async (stripeInstance, lineItems, customerEmail, toast, onFinally, cartItemsForDB, userId, totalPrice) => {
  console.log("StripeHandler: redirectToStripeCheckout chamado com:", { lineItems, customerEmail, userId, totalPrice });
  try {
    if (!stripeInstance) {
      console.error("StripeHandler: stripeInstance é null em redirectToStripeCheckout.");
      toast({
        title: "Erro de Inicialização do Stripe",
        description: "O Stripe não foi inicializado corretamente.",
        variant: "destructive",
      });
      return;
    }
    console.log("StripeHandler: stripeInstance OK.");

    if (!customerEmail) {
      console.error("StripeHandler: customerEmail não fornecido para redirectToStripeCheckout.");
      toast({
        title: "Informação Faltando",
        description: "O email do cliente é necessário para o checkout.",
        variant: "destructive",
      });
      return;
    }
    console.log("StripeHandler: Email do cliente:", customerEmail);
    
    if (!lineItems || lineItems.length === 0) {
      console.error("StripeHandler: lineItems está vazio ou não foi fornecido.");
      toast({
        title: "Carrinho Vazio",
        description: "Não há itens para processar no pagamento.",
        variant: "destructive",
      });
      return;
    }
     console.log("StripeHandler: Line items para checkout:", JSON.stringify(lineItems, null, 2));


    try {
      localStorage.setItem('pendingOrderDetails', JSON.stringify({
        cartItems: cartItemsForDB,
        userId,
        totalPrice,
        customerEmail,
        timestamp: new Date().toISOString()
      }));
      console.log("StripeHandler: Detalhes do pedido pendente salvos no localStorage.");
    } catch (e) {
      console.error("StripeHandler: Erro ao salvar pendingOrderDetails no localStorage:", e);
      toast({
        title: "Erro Interno",
        description: "Não foi possível salvar os detalhes do pedido temporariamente. Tente novamente.",
        variant: "destructive",
      });
      return;
    }

    const baseUrl = window.location.origin;
    const successUrl = `${baseUrl}/checkout?stripe_session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${baseUrl}/checkout?stripe_canceled=true`;
    
    const checkoutOptions = {
      lineItems: lineItems,
      mode: 'subscription', 
      successUrl: successUrl,
      cancelUrl: cancelUrl,
      customerEmail: customerEmail,
    };
    console.log("StripeHandler: Opções de checkout prontas:", JSON.stringify(checkoutOptions, null, 2));

    console.log("StripeHandler: Chamando stripeInstance.redirectToCheckout...");
    const { error } = await stripeInstance.redirectToCheckout(checkoutOptions);

    if (error) {
      console.error("StripeHandler: Erro no redirectToCheckout do Stripe:", error.message, error);
      localStorage.removeItem('pendingOrderDetails');
      toast({
        title: "Erro ao Processar Pagamento",
        description: error.message || "Ocorreu um erro ao tentar redirecionar para o Stripe.",
        variant: "destructive",
      });
    } else {
      console.log("StripeHandler: redirectToCheckout chamado, aguardando redirecionamento pelo Stripe.");
    }
  } catch (e) {
    console.error("StripeHandler: Erro INESPERADO em redirectToStripeCheckout:", e.message, e.stack, e);
    toast({
      title: "Erro Inesperado",
      description: `Ocorreu um erro inesperado durante o processo de checkout. Detalhes: ${e.message}`,
      variant: "destructive",
    });
  } finally {
    if (onFinally) {
      console.log("StripeHandler: Chamando onFinally callback.");
      onFinally();
    }
  }
};


export const handleStripeSuccess = async (sessionId, toast, clearCart, navigate) => {
  console.log("StripeHandler: handleStripeSuccess chamado com sessionId:", sessionId);
  if (!supabase) {
    console.error("StripeHandler: Supabase client é null em handleStripeSuccess.");
    toast({ title: "Erro de Conexão", description: "Não foi possível conectar ao banco de dados.", variant: "destructive" });
    return;
  }

  const pendingOrderString = localStorage.getItem('pendingOrderDetails');
  if (!pendingOrderString) {
    console.error("StripeHandler: Detalhes do pedido pendente não encontrados no localStorage após sucesso do Stripe.");
    toast({ title: "Erro no Pedido", description: "Detalhes do pedido não encontrados após o pagamento.", variant: "destructive" });
    clearCart(); 
    navigate('/area-cliente?tab=orders&payment_status=stripe_success_missing_details', { replace: true });
    return;
  }
  console.log("StripeHandler: Detalhes do pedido pendente encontrados.");

  localStorage.removeItem('pendingOrderDetails');
  const pendingOrder = JSON.parse(pendingOrderString);
  const { cartItems, userId, totalPrice, customerEmail } = pendingOrder;
  console.log("StripeHandler: Detalhes do pedido recuperados:", pendingOrder);

  if (!userId) {
     console.error("StripeHandler: ID do usuário não encontrado nos detalhes do pedido pendente.");
     toast({ title: "Erro de Autenticação", description: "ID do usuário não encontrado para salvar o pedido.", variant: "destructive" });
     clearCart();
     navigate('/area-cliente?tab=orders&payment_status=stripe_success_no_userid', { replace: true });
     return;
  }
  console.log("StripeHandler: User ID encontrado:", userId);

  try {
    console.log("StripeHandler: Tentando inserir pedido no Supabase...");
    const { data: orderData, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: userId,
        stripe_checkout_session_id: sessionId,
        amount_total: totalPrice,
        currency: 'brl', 
        payment_status: 'succeeded', 
        customer_email: customerEmail 
      })
      .select()
      .single();

    if (orderError) throw orderError;
    if (!orderData) throw new Error("Falha ao criar o pedido no banco de dados.");
    console.log("StripeHandler: Pedido inserido com sucesso:", orderData);

    const orderId = orderData.id;

    if (cartItems && cartItems.length > 0) {
      console.log("StripeHandler: Tentando inserir itens do pedido...");
      const itemsToInsert = cartItems.map(item => ({
        order_id: orderId,
        product_name: item.product_name, 
        quantity: item.quantity,
        price_per_item: item.price_per_item,
        cycle: item.cycle,
        stripe_price_id: item.stripePriceId
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(itemsToInsert);

      if (itemsError) throw itemsError;
      console.log("StripeHandler: Itens do pedido inseridos com sucesso.");
    }
    
    toast({
      title: "Pagamento Bem-Sucedido!",
      description: "Sua assinatura foi iniciada e o pedido salvo com sucesso.",
      variant: "default",
      duration: 7000,
    });
    clearCart();
    navigate(`/area-cliente?tab=orders&payment_status=stripe_success&order_id=${orderId}`, { replace: true });

  } catch (error) {
    console.error("StripeHandler: Erro ao salvar pedido no Supabase:", error);
    toast({
      title: "Erro ao Salvar Pedido",
      description: `Seu pagamento foi bem-sucedido, mas houve um problema ao salvar os detalhes da sua assinatura: ${error.message}. Por favor, entre em contato com o suporte. ID da Sessão: ${sessionId}`,
      variant: "destructive",
      duration: 10000,
    });
    clearCart();
    navigate(`/area-cliente?tab=orders&payment_status=stripe_success_db_error&session_id=${sessionId}`, { replace: true });
  }
};
