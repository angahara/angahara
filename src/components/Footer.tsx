import { Instagram, Facebook, Youtube, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Page } from '../types';

export default function Footer() {
  const { navigateTo } = useApp();
  const links: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' }, { label: 'Products', page: 'products' }, { label: 'Gallery', page: 'gallery' },
    { label: 'About Us', page: 'about' }, { label: 'Contact', page: 'contact' },
  ];

  return (
    <footer style={{ background: '#1A0C06', borderTop: '1px solid rgba(201,137,58,0.15)' }}>
      <div className="h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,137,58,0.4), transparent)' }} />      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="logo-circle" style={{ width: 52, height: 52 }}>
                <img src="/images/redesign_this_logo_into_a_perfectly_circular_composition._the_central.png" alt="Angahara" className="w-full h-full object-cover" />
              </div>
              <span className="navbar-brand text-xl">ANGAHARA</span>
            </div>
            <p className="font-cormorant text-base leading-relaxed max-w-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
              A Bharatanatyam inspired platform dedicated to preserving and celebrating the beauty of Indian classical dance.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{ border: '1px solid rgba(201,137,58,0.2)', color: 'rgba(255,255,255,0.5)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#D4AF37')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}>
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-cinzel text-[10px] tracking-[0.4em] mb-6 uppercase" style={{ color: '#C9893A' }}>Quick Links</h3>
            <ul className="space-y-3">
              {links.map(({ label, page }) => (
                <li key={page}>
                  <button onClick={() => navigateTo(page)} className="font-cormorant text-base tracking-wide transition-colors duration-300 flex items-center gap-2 group"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#D4AF37')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}>
                    <span className="w-4 h-px bg-transparent group-hover:bg-gold-400/50 transition-all duration-300" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-cinzel text-[10px] tracking-[0.4em] mb-6 uppercase" style={{ color: '#C9893A' }}>Find Us</h3>
            <div className="flex items-start gap-3">
              <MapPin size={15} className="flex-shrink-0 mt-0.5" style={{ color: '#D4AF37' }} />
              <div>
                <p className="font-playfair text-white text-base font-medium">Mananthavady</p>
                <p className="font-cormorant text-base" style={{ color: 'rgba(255,255,255,0.5)' }}>Wayanad, Kerala, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(201,137,58,0.08)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-cormorant text-sm" style={{ color: 'rgba(255,255,255,0.25)' }}>&copy; {new Date().getFullYear()} Angahara. All rights reserved.</p>
          <p className="font-cormorant text-sm italic" style={{ color: 'rgba(201,137,58,0.45)' }}>Tradition in Every Step. Grace in Every Movement.</p>
        </div>
      </div>
    </footer>
  );
}
