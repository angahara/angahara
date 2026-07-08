import { useState } from 'react';
import { X, Eye, EyeOff, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useApp } from '../context/AppContext';

type Mode = 'signin' | 'signup';

export default function AuthModal() {
  const { isAuthOpen, setIsAuthOpen, user, signOut } = useApp();
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!isAuthOpen) return null;

  const reset = () => { setEmail(''); setPassword(''); setName(''); setError(''); setSuccess(''); setShowPass(false); setLoading(false); };
  const close = () => { reset(); setIsAuthOpen(false); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password, options: { data: { display_name: name } } });
        if (error) throw error;
        setSuccess('Account created! You are now signed in.');
        setTimeout(close, 2000);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setSuccess('Welcome back!');
        setTimeout(close, 1000);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = { background: 'rgba(8,6,12,0.6)', border: '1px solid rgba(212,175,55,0.15)' };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center modal-overlay" onClick={close}>
      <div
        className="relative w-full max-w-md mx-4 rounded-2xl shadow-2xl overflow-hidden"
        style={{ background: '#100D15', border: '1px solid rgba(212,175,55,0.2)' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        <div className="p-8">
          <button onClick={close} className="absolute top-4 right-4 p-2 text-white/40 hover:text-gold-400 transition-colors">
            <X size={18} />
          </button>

          <div className="flex flex-col items-center mb-8">
            <div className="logo-circle w-16 h-16 mb-4">
              <img src="/images/redesign_this_logo_into_a_perfectly_circular_composition._the_central.png" alt="Angahara" className="w-full h-full object-cover" />
            </div>
            <span className="navbar-brand text-xl">ANGAHARA</span>
            <p className="text-white/35 text-sm font-cormorant mt-1 tracking-wide">Tradition in Every Step</p>
          </div>

          {user ? (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(212,175,55,0.08)', border: '2px solid rgba(212,175,55,0.25)' }}>
                <span className="text-gold-500 text-2xl font-cinzel">{user.email?.[0].toUpperCase()}</span>
              </div>
              <p className="text-white font-cormorant text-lg mb-1">Welcome back</p>
              <p className="text-white/40 text-sm mb-6 font-cormorant">{user.email}</p>
              <button onClick={() => signOut().then(close)} className="w-full py-3 rounded-xl btn-warm font-cormorant text-base tracking-wide">Sign Out</button>
            </div>
          ) : (
            <>
              <div className="flex rounded-xl overflow-hidden mb-6" style={{ border: '1px solid rgba(212,175,55,0.15)' }}>
                {(['signin', 'signup'] as Mode[]).map(m => (
                  <button
                    key={m}
                    onClick={() => { setMode(m); reset(); }}
                    className="flex-1 py-2.5 text-sm font-cormorant tracking-wider transition-all duration-300"
                    style={{ background: mode === m ? 'rgba(212,175,55,0.1)' : 'transparent', color: mode === m ? '#D4AF37' : 'rgba(255,255,255,0.45)' }}
                  >
                    {m === 'signin' ? 'Sign In' : 'Create Account'}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label className="block text-white/45 text-sm font-cormorant mb-1.5">Full Name</label>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="Your full name" className="w-full px-4 py-3 rounded-xl font-cormorant text-base text-white placeholder-white/25 transition-all" style={inputStyle} />
                  </div>
                )}
                <div>
                  <label className="block text-white/45 text-sm font-cormorant mb-1.5">Email</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="your@email.com" className="w-full px-4 py-3 rounded-xl font-cormorant text-base text-white placeholder-white/25 transition-all" style={inputStyle} />
                </div>
                <div>
                  <label className="block text-white/45 text-sm font-cormorant mb-1.5">Password</label>
                  <div className="relative">
                    <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required minLength={6} placeholder="••••••••" className="w-full px-4 py-3 pr-12 rounded-xl font-cormorant text-base text-white placeholder-white/25 transition-all" style={inputStyle} />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/35 hover:text-gold-400 transition-colors">
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {error && <p className="text-red-400 text-sm font-cormorant px-4 py-2 rounded-lg" style={{ background: 'rgba(220,38,38,0.1)', border: '1px solid rgba(220,38,38,0.25)' }}>{error}</p>}
                {success && <p className="text-gold-400 text-sm font-cormorant px-4 py-2 rounded-lg" style={{ background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.3)' }}>{success}</p>}

                <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl btn-warm font-cormorant text-base tracking-wide flex items-center justify-center gap-2 disabled:opacity-60 mt-2">
                  {loading && <Loader2 size={15} className="animate-spin" />}
                  {mode === 'signin' ? 'Sign In' : 'Create Account'}
                </button>
              </form>
            </>
          )}
        </div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
      </div>
    </div>
  );
}
