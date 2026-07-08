import { useState, useEffect } from 'react';
import { ShoppingBag, User, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Page } from '../types';

const navLinks: { label: string; page: Page }[] = [
  { label: 'Home',     page: 'home' },
  { label: 'Products', page: 'products' },
  { label: 'Gallery',  page: 'gallery' },
  { label: 'About Us', page: 'about' },
  { label: 'Contact',  page: 'contact' },
];

export default function Navbar() {
  const { currentPage, navigateTo, cartCount, setIsCartOpen, setIsAuthOpen, user } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page: Page) => { navigateTo(page); setMobileOpen(false); };
  const solidNav = scrolled || currentPage !== 'home';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${solidNav ? 'border-b shadow-xl' : ''}`}
        style={{
          background: solidNav ? 'rgba(10, 8, 8, 0.96)' : 'linear-gradient(to bottom, rgba(6,5,5,0.7) 0%, transparent 100%)',
          backdropFilter: solidNav ? 'blur(18px)' : 'blur(0px)',
          borderColor: 'rgba(212,175,55,0.15)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <button onClick={() => handleNav('home')} className="flex items-center gap-3 flex-shrink-0 group">
              <div className="logo-circle w-11 h-11 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/images/redesign_this_logo_into_a_perfectly_circular_composition._the_central.png"
                  alt="Angahara Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="navbar-brand text-[17px] hidden sm:block">ANGAHARA</span>
            </button>

            <div className="hidden md:flex items-center gap-7">
              {navLinks.map(({ label, page }) => (
                <button
                  key={page}
                  onClick={() => handleNav(page)}
                  className={`nav-link font-cinzel text-[12.5px] tracking-[0.18em] transition-colors duration-300 ${
                    currentPage === page ? 'text-gold-400 active' : 'text-white hover:text-gold-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsAuthOpen(true)}
                className="relative p-2 text-white/75 hover:text-gold-400 transition-colors duration-300"
                title={user ? user.email! : 'Sign In'}
              >
                <User size={19} />
                {user && <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full" />}
              </button>
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-white/75 hover:text-gold-400 transition-colors duration-300"
              >
                <ShoppingBag size={19} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-wine-800 text-gold-400 text-[10px] rounded-full flex items-center justify-center font-bold" style={{ border: '1px solid rgba(212,175,55,0.4)' }}>
                    {cartCount}
                  </span>
                )}
              </button>
              <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-white/75 hover:text-gold-400 transition-colors">
                {mobileOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
            </div>
          </div>
        </div>

        <div className={`md:hidden transition-all duration-300 overflow-hidden ${mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-5 py-4 flex flex-col gap-1 border-t" style={{ background: 'rgba(10, 8, 14, 0.98)', borderColor: 'rgba(212,175,55,0.15)' }}>
            {navLinks.map(({ label, page }) => (
              <button
                key={page}
                onClick={() => handleNav(page)}
                className={`text-left font-cinzel text-[12px] tracking-[0.2em] py-3 border-b transition-colors duration-300 ${
                  currentPage === page ? 'text-gold-400' : 'text-white hover:text-gold-400'
                }`}
                style={{ borderColor: 'rgba(212,175,55,0.08)' }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
