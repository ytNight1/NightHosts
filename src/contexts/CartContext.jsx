
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      {
        const existingItem = state.find(item => item._id === action.payload._id);
        if (existingItem) {
          return state.map(item =>
            item._id === action.payload._id ? { ...item, quantity: item.quantity + (action.payload.allowMultiple ? 1 : 0) } : item
          );
        }
        return [...state, { ...action.payload, quantity: 1 }];
      }
    case 'REMOVE_ITEM':
      return state.filter(item => item._id !== action.payload._id);
    case 'UPDATE_QUANTITY':
      return state.map(item =>
        item._id === action.payload._id ? { ...item, quantity: Math.max(1, action.payload.quantity) } : item
      );
    case 'CLEAR_CART':
      return [];
    case 'LOAD_CART':
      return action.payload;
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const { toast } = useToast();

  useEffect(() => {
    const savedCart = localStorage.getItem('nightHostsCart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        if (Array.isArray(parsedCart)) {
          dispatch({ type: 'LOAD_CART', payload: parsedCart });
        } else {
          localStorage.removeItem('nightHostsCart');
        }
      } catch (error) {
        console.error("Erro ao carregar carrinho do localStorage:", error);
        localStorage.removeItem('nightHostsCart');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('nightHostsCart', JSON.stringify(cart));
  }, [cart]);

  const addItem = (item) => {
    const existingItem = cart.find(cartItem => cartItem._id === item._id);
    if (existingItem) {
      toast({
        title: "Item já está no carrinho",
        description: `${item.name} já foi adicionado.`,
        variant: "default",
      });
      return;
    }

    if (!item.stripePriceId || item.stripePriceId.includes("PLACEHOLDER") || item.stripePriceId === "") {
      console.warn(`Item ${item.name} adicionado sem stripePriceId válido. Pagamento pode não funcionar corretamente.`);
      toast({
        title: "Configuração de Produto Incompleta",
        description: `O item ${item.name} não possui um ID de preço do Stripe válido ou configurado. O pagamento pode falhar.`,
        variant: "destructive",
        duration: 7000,
      });
    }
    
    dispatch({ type: 'ADD_ITEM', payload: { ...item, allowMultiple: false } });
    toast({
      title: `${item.name} adicionado ao carrinho!`,
      description: "Seu item está esperando por você no carrinho.",
      variant: "default",
    });
  };

  const removeItem = (_id) => {
    const item = cart.find(i => i._id === _id);
    dispatch({ type: 'REMOVE_ITEM', payload: { _id } });
    if (item) {
      toast({
        title: `${item.name} removido do carrinho.`,
        variant: "destructive",
      });
    }
  };

  const updateQuantity = (_id, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { _id, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
    toast({
      title: "Carrinho limpo!",
      description: "Todos os itens foram removidos do seu carrinho.",
      variant: "default",
    });
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      const priceString = String(item.price).replace('R$', '').replace(',', '.').trim();
      const price = parseFloat(priceString);
      if (isNaN(price)) {
        console.error(`Preço inválido para o item ${item.name}: ${item.price}`);
        return total;
      }
      return total + price * item.quantity;
    }, 0);
  };

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQuantity, clearCart, getTotalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
