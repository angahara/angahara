import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useApp();
  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end" onClick={() => setIsCartOpen(false)}>
      <div className="modal-overlay absolute inset-0" />
      <div
        className="relative w-full max-w-md h-full flex flex-col"
        style={{
          background: '#0C0A10',
          borderLeft: '1px solid rgba(212,175,55,0.15)',
          animation: 'slideInRight 0.32s cubic-bezier(0.4,0,0.2,1) forwards',
          boxShadow: '-20px 0 60px rgba(8,6,12,0.5)',
        }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor: 'rgba(212,175,55,0.12)' }}>
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-gold-500" size={20} />
            <h2 className="font-cinzel text-[13px] text-white tracking-[0.25em]">MY CART</h2>
          </div>
          <button onClick={() => setIsCartOpen(false)} className="p-2 text-white/40 hover:text-gold-400 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ border: '2px solid rgba(212,175,55,0.15)' }}>
                <ShoppingBag size={32} style={{ color: 'rgba(212,175,55,0.3)' }} />
              </div>
              <p className="text-white/50 font-cormorant text-xl">Your cart is empty</p>
              <p className="text-white/25 font-cormorant text-sm">Add items from our collection to begin</p>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map(item => (
                <div key={item.id} className="flex gap-4 p-4 rounded-xl transition-all duration-300" style={{ background: 'rgba(212,175,55,0.04)', border: '1px solid rgba(212,175,55,0.08)' }}>
                  <div className="w-[72px] h-[72px] rounded-lg overflow-hidden flex-shrink-0" style={{ border: '1px solid rgba(212,175,55,0.12)' }}>
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-base font-cormorant font-medium leading-tight truncate">{item.name}</p>
                    <p className="text-gold-400 font-cormorant text-sm mt-0.5">₹{item.price.toLocaleString('en-IN')}</p>
                    <div className="flex items-center gap-3 mt-2.5">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 rounded-full flex items-center justify-center text-white/50 hover:text-gold-400 transition-all" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
                        <Minus size={11} />
                      </button>
                      <span className="text-white/80 font-cormorant text-sm w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded-full flex items-center justify-center text-white/50 hover:text-gold-400 transition-all" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
                        <Plus size={11} />
                      </button>
                      <button onClick={() => removeFromCart(item.id)} className="ml-auto p-1.5 text-red-400/50 hover:text-red-400 transition-colors">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="px-6 py-5 space-y-4 border-t" style={{ borderColor: 'rgba(212,175,55,0.12)' }}>
            <div className="flex items-center justify-between">
              <span className="text-white/45 font-cormorant text-base">Total</span>
              <span className="text-gold-400 font-cinzel text-xl">₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>
            <button className="w-full py-4 rounded-xl btn-gold font-cinzel text-[11px] tracking-[0.25em]">
              PROCEED TO CHECKOUT
            </button>
            <button onClick={clearCart} className="w-full py-2 text-white/25 hover:text-white/50 font-cormorant text-sm transition-colors flex items-center justify-center gap-2">
              <Trash2 size={13} /> Clear Cart
            </button>
          </div>
        )}
      </div>
      <style>{`@keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>
    </div>
  );
}
