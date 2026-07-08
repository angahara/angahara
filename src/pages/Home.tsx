import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Star, Music, Heart, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';

// AI-style animated dance background using canvas
function DanceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf: number;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Particles representing scattered temple lamp sparks
    const N = 90;
    const particles = Array.from({ length: N }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + Math.random() * 2.5,
      speed: 0.0003 + Math.random() * 0.0006,
      drift: (Math.random() - 0.5) * 0.0003,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.15 + Math.random() * 0.5,
      hue: 20 + Math.random() * 30, // amber-gold range
    }));

    // Silhouette wave lines — abstract flowing "dance arms"
    const drawSilhouette = (w: number, h: number, time: number) => {
      ctx.save();
      const cx = w * 0.5;
      const cy = h * 0.62;
      const scale = Math.min(w, h) * 0.38;

      ctx.globalAlpha = 0.12;
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 1.5;

      // Flowing torso / arms arcs
      for (let i = 0; i < 6; i++) {
        const phase = time * 0.4 + i * (Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(phase) * scale * 0.22, cy - scale * 0.55);
        ctx.bezierCurveTo(
          cx + Math.sin(phase * 1.3) * scale * 0.7,
          cy - scale * 0.3,
          cx - Math.cos(phase * 0.9) * scale * 0.5,
          cy + scale * 0.1,
          cx + Math.sin(phase * 0.7) * scale * 0.35,
          cy + scale * 0.35
        );
        ctx.stroke();
      }
      ctx.restore();
    };

    // Concentric ripple rings
    const drawRipples = (w: number, h: number, time: number) => {
      ctx.save();
      const cx = w * 0.5;
      const cy = h * 0.52;
      for (let i = 0; i < 5; i++) {
        const progress = ((time * 0.18 + i * 0.2) % 1);
        const radius = progress * Math.min(w, h) * 0.55;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(212,175,55,${(1 - progress) * 0.07})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();
    };

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      t += 0.008;

      // Dark gradient base
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 0, w * 0.5, h * 0.45, Math.max(w, h) * 0.75);
      bg.addColorStop(0, '#2A0E06');
      bg.addColorStop(0.45, '#160804');
      bg.addColorStop(1, '#080302');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Warm glow at center
      const glow = ctx.createRadialGradient(w * 0.5, h * 0.45, 0, w * 0.5, h * 0.45, w * 0.45);
      glow.addColorStop(0, 'rgba(107,17,40,0.45)');
      glow.addColorStop(0.5, 'rgba(80,25,8,0.2)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Side glows (like stage lights)
      const leftGlow = ctx.createRadialGradient(0, h * 0.5, 0, 0, h * 0.5, w * 0.4);
      leftGlow.addColorStop(0, 'rgba(180,80,20,0.18)');
      leftGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = leftGlow;
      ctx.fillRect(0, 0, w, h);

      const rightGlow = ctx.createRadialGradient(w, h * 0.5, 0, w, h * 0.5, w * 0.4);
      rightGlow.addColorStop(0, 'rgba(180,80,20,0.18)');
      rightGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = rightGlow;
      ctx.fillRect(0, 0, w, h);

      drawRipples(w, h, t);
      drawSilhouette(w, h, t);

      // Floating sparks
      particles.forEach(p => {
        p.y -= p.speed;
        p.x += Math.sin(t * 1.2 + p.phase) * p.drift;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }

        const px = p.x * w;
        const py = p.y * h;
        const flicker = 0.5 + 0.5 * Math.sin(t * 8 + p.phase);
        const alpha = p.opacity * (0.6 + 0.4 * flicker);

        const grad = ctx.createRadialGradient(px, py, 0, px, py, p.r * 3);
        grad.addColorStop(0, `hsla(${p.hue}, 90%, 80%, ${alpha})`);
        grad.addColorStop(0.5, `hsla(${p.hue + 10}, 80%, 55%, ${alpha * 0.5})`);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, p.r * 3, 0, Math.PI * 2);
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: 'block' }}
    />
  );
}

const features = [
  { icon: Star, title: 'Curated Essentials', desc: 'Handpicked accessories and attire for every classical dancer, from beginner to professional.' },
  { icon: Music, title: "Teacher's Corner", desc: 'Quality instruments and teaching aids for gurus who carry forward the timeless tradition.' },
  { icon: Heart, title: 'Dance Learning', desc: "Resources, tutorials and guidance to support every dancer's journey in classical arts." },
  { icon: Award, title: 'Authentic Tradition', desc: 'Every product is rooted in the authentic aesthetics of Indian classical dance forms.' },
];

export default function Home() {
  const { navigateTo } = useApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => { const t = setTimeout(() => setVisible(true), 80); return () => clearTimeout(t); }, []);

  return (
    <div>
      {/* Hero with video background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* AI-style animated dance background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <DanceBackground />
        </div>
        {/* Overlay */}
        <div className="absolute inset-0 z-[1]" style={{ background: 'linear-gradient(to bottom, rgba(10,5,2,0.72) 0%, rgba(26,12,6,0.68) 50%, rgba(10,5,2,0.82) 100%)' }} />
        {/* Warm gradient accent */}
        <div className="absolute inset-0 z-[1]" style={{
          background: 'radial-gradient(ellipse 90% 60% at 30% 50%, rgba(107,17,40,0.28) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 72% 55%, rgba(80,30,8,0.22) 0%, transparent 60%)',
        }} />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className={`flex justify-center mb-8 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="logo-circle w-24 h-24 animate-float" style={{ boxShadow: '0 0 50px rgba(212,175,55,0.25)' }}>
              <img src="/images/redesign_this_logo_into_a_perfectly_circular_composition._the_central.png" alt="Angahara" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className={`flex items-center justify-center gap-3 mb-5 transition-all duration-1000 delay-150 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500/55" />
            <div className="w-1.5 h-1.5 rounded-full bg-gold-500/55" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500/55" />
          </div>

          <div className={`relative transition-all duration-1000 delay-250 mb-3 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="angahara-title font-cinzel block"
              style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)', lineHeight: 1.1 }}>
              angahara
            </h1>
            {/* Glow layer — separate so it doesn't blur the text */}
            <span aria-hidden="true" className="font-cinzel absolute inset-0 flex items-center justify-center pointer-events-none select-none"
              style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)', lineHeight: 1.1, color: 'transparent', textShadow: '0 0 60px rgba(212,175,55,0.35), 0 0 120px rgba(212,175,55,0.15)', WebkitTextStroke: '0px transparent' }}>
              angahara
            </span>
          </div>

          <p className={`font-cinzel text-[11px] sm:text-xs tracking-[0.45em] text-gold-400 uppercase mb-8 transition-all duration-1000 delay-400 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            Bharatanatyam Inspired Platform
          </p>

          <div className={`flex flex-wrap items-center justify-center gap-3 mb-10 transition-all duration-1000 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <span className="text-white/55 font-cormorant text-lg italic">Tradition in Every Step</span>
            <div className="w-1 h-1 rounded-full bg-gold-400/40" />
            <span className="text-white/55 font-cormorant text-lg italic">Grace in Every Movement</span>
          </div>

          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-600 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <button onClick={() => navigateTo('products')} className="btn-gold px-10 py-4 rounded-full font-cinzel text-[11px] tracking-[0.25em] shadow-xl">EXPLORE COLLECTION</button>
            <button onClick={() => navigateTo('about')} className="px-10 py-4 rounded-full border border-gold-500/30 font-cinzel text-[11px] tracking-[0.25em] text-white/80 hover:border-gold-500/70 hover:text-gold-400 transition-all duration-300">OUR STORY</button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 animate-bounce z-10">
          <span className="font-cinzel text-[9px] tracking-[0.4em] uppercase">Scroll</span>
          <ChevronDown size={14} />
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4" style={{ background: '#FAF6F0' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-cinzel text-[10px] tracking-[0.45em] uppercase mb-4" style={{ color: '#C9893A' }}>Our Offerings</p>
            <h2 className="font-playfair text-4xl md:text-5xl mb-6" style={{ color: '#3A1A08' }}>Where Passion Meets <em>Tradition</em></h2>
            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,137,58,0.5))' }} />
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#C9893A' }} />
              <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, rgba(201,137,58,0.5), transparent)' }} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="group text-center p-8 rounded-2xl bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
                style={{ border: '1px solid rgba(201,137,58,0.12)', boxShadow: '0 2px 16px rgba(120,70,20,0.06)' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-500"
                  style={{ background: 'linear-gradient(135deg, #6B1128 0%, #3A0A14 100%)', boxShadow: '0 8px 20px rgba(107,17,40,0.25)' }}>
                  <Icon size={24} style={{ color: '#D4AF37' }} />
                </div>
                <h3 className="font-playfair text-xl mb-3" style={{ color: '#3A1A08' }}>{title}</h3>
                <p className="font-cormorant text-base leading-relaxed" style={{ color: '#7A5530' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Banner */}
      <section className="relative py-28 px-4 overflow-hidden text-center" style={{ background: 'linear-gradient(135deg, #2A0E0E 0%, #1A0C06 50%, #2A0E0E 100%)' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("https://images.pexels.com/photos/3622622/pexels-photo-3622622.jpeg?auto=compress&cs=tinysrgb&w=1200")', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0" style={{ background: 'rgba(26,12,6,0.7)' }} />
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12" style={{ background: 'rgba(201,137,58,0.5)' }} />
            <span className="font-cinzel text-[10px] tracking-[0.4em] uppercase" style={{ color: '#C9893A' }}>Angahara</span>
            <div className="h-px w-12" style={{ background: 'rgba(201,137,58,0.5)' }} />
          </div>
          <blockquote className="font-playfair text-3xl md:text-4xl text-white leading-relaxed italic mb-8">
            "Rooted in tradition and inspired by grace, Angahara is a space where passion for dance comes alive."
          </blockquote>
          <button onClick={() => navigateTo('gallery')} className="px-10 py-4 rounded-full border font-cinzel text-[11px] tracking-[0.25em] transition-all duration-300"
            style={{ borderColor: 'rgba(201,137,58,0.4)', color: '#D4AF37' }}
            onMouseEnter={e => { (e.currentTarget.style.background = 'rgba(201,137,58,0.1)'); (e.currentTarget.style.borderColor = 'rgba(201,137,58,0.7)'); }}
            onMouseLeave={e => { (e.currentTarget.style.background = 'transparent'); (e.currentTarget.style.borderColor = 'rgba(201,137,58,0.4)'); }}>
            VIEW GALLERY
          </button>
        </div>
      </section>

      {/* Dance Essentials CTA */}
      <section className="py-24 px-4" style={{ background: '#FAF6F0' }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-cinzel text-[10px] tracking-[0.45em] uppercase mb-4" style={{ color: '#C9893A' }}>Featured</p>
          <h2 className="font-playfair text-4xl md:text-5xl mb-4" style={{ color: '#3A1A08' }}>Dance <em>Essentials</em></h2>
          <p className="font-cormorant text-xl max-w-lg mx-auto leading-relaxed mb-10" style={{ color: '#7A5530' }}>
            Everything a dancer needs, curated with love and authenticity.
          </p>
          <button onClick={() => navigateTo('products')} className="btn-warm px-10 py-4 rounded-full font-cinzel text-[11px] tracking-[0.25em]">SHOP GHUNGROO HAMPERS</button>
        </div>
      </section>
    </div>
  );
}
