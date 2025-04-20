import React, { createContext, useContext, useState, useEffect } from 'react';
import { message } from 'antd';
import { Cart, CartItem, getCart, saveCart } from '../mock/mockData';
import { useAuth } from './AuthContext';

interface CartContextType {
  cart: Cart | null;
  loading: boolean;
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  checkout: () => Promise<boolean>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(false);

  // 当用户登录状态改变时，加载对应的购物车
  useEffect(() => {
    if (user) {
      const userCart = getCart(user.username);
      setCart(userCart);
    } else {
      setCart(null);
    }
  }, [user]);

  const updateCart = (newCart: Cart) => {
    setCart(newCart);
    if (user) {
      saveCart(newCart);
    }
  };

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    if (!user) {
      message.error('请先登录！');
      return;
    }

    const currentCart = cart || getCart(user.username);
    const existingItem = currentCart.items.find(i => i.itemId === item.itemId);

    if (existingItem) {
      // 如果商品已存在，增加数量
      updateQuantity(item.itemId, existingItem.quantity + 1);
    } else {
      // 添加新商品
      const newCart = {
        ...currentCart,
        items: [...currentCart.items, { ...item, quantity: 1 }],
      };
      newCart.total = calculateTotal(newCart.items);
      updateCart(newCart);
      message.success('已添加到购物车！');
    }
  };

  const removeFromCart = (itemId: string) => {
    if (!cart || !user) return;

    const newCart = {
      ...cart,
      items: cart.items.filter(item => item.itemId !== itemId),
    };
    newCart.total = calculateTotal(newCart.items);
    updateCart(newCart);
    message.success('商品已从购物车移除！');
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (!cart || !user) return;

    if (quantity < 1) {
      removeFromCart(itemId);
      return;
    }

    const newCart = {
      ...cart,
      items: cart.items.map(item =>
        item.itemId === itemId ? { ...item, quantity } : item
      ),
    };
    newCart.total = calculateTotal(newCart.items);
    updateCart(newCart);
  };

  const clearCart = () => {
    if (!user) return;
    
    const emptyCart = {
      userId: user.username,
      items: [],
      total: 0,
    };
    updateCart(emptyCart);
    message.success('购物车已清空！');
  };

  const calculateTotal = (items: CartItem[]): number => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const checkout = async (): Promise<boolean> => {
    if (!cart || !user) {
      message.error('请先登录！');
      return false;
    }

    if (cart.items.length === 0) {
      message.error('购物车为空！');
      return false;
    }

    try {
      setLoading(true);
      // 模拟结算延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 清空购物车
      clearCart();
      message.success('订单已提交！');
      return true;
    } catch (error) {
      message.error('结算失败，请重试！');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <CartContext.Provider value={{
      cart,
      loading,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      checkout,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}; 