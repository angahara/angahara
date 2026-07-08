import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { Page, LocalCartItem } from '../types';

type AppContextType = {
  currentPage: Page;
  navigateTo: (page: Page) => void;
  cartItems: LocalCartItem[];
  addToCart: (item: Omit<LocalCartItem, 'id'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isAuthOpen: boolean;
  setIsAuthOpen: (open: boolean) => void;
  user: User | null;
  session: Session | null;
  signOut: () => Promise<void>;
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [cartItems, setCartItems] = useState<LocalCartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const navigateTo = (page: Page) => {
    if (page === currentPage) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (item: Omit<LocalCartItem, 'id'>) => {
    setCartItems(prev => {
      const existing = prev.find(ci => ci.productId === item.productId);
      if (existing) {
        return prev.map(ci => ci.productId === item.productId ? { ...ci, quantity: ci.quantity + 1 } : ci);
      }
      return [...prev, { ...item, id: crypto.randomUUID() }];
    });
  };

  const removeFromCart = (id: string) => setCartItems(prev => prev.filter(ci => ci.id !== id));
  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) { removeFromCart(id); return; }
    setCartItems(prev => prev.map(ci => ci.id === id ? { ...ci, quantity } : ci));
  };
  const clearCart = () => setCartItems([]);
  const cartCount = cartItems.reduce((sum, ci) => sum + ci.quantity, 0);
  const cartTotal = cartItems.reduce((sum, ci) => sum + ci.price * ci.quantity, 0);
  const signOut = async () => { await supabase.auth.signOut(); clearCart(); };

  return (
    <AppContext.Provider value={{
      currentPage, navigateTo, cartItems, addToCart, removeFromCart, updateQuantity, clearCart,
      cartCount, cartTotal, isCartOpen, setIsCartOpen, isAuthOpen, setIsAuthOpen, user, session, signOut,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
