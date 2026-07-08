import { useApp } from '../context/AppContext';

const values = [
  { title: 'Tradition', desc: 'We honor the ancient lineage of Bharatanatyam, preserving its sacred grammar and spiritual essence.', symbol: '॥' },
  { title: 'Grace', desc: 'Every curated product reflects the beauty of movement — designed to enhance a dancer\'s elegance.', symbol: '✦' },
  { title: 'Passion', desc: 'Born from a deep love of dance, our platform nurtures every dancer\'s journey.', symbol: '❋' },
];

export default function AboutUs() {
  const { navigateTo } = useApp();

  return (
    <div className="min-h-screen" style={{ background: '#FAF6F0' }}>
      {/* Hero */}
      <div className="relative pt-32 pb-20 px-4 text-center overflow-hidden gallery-hero">
        <div className="relative z-10">
          <p className="font-cinzel text-[10px] tracking-[0.45em] uppercase mb-4" style={{ color: '#C9893A' }}>Our Story</p>
          <h1 className="font-playfair text-5xl md:text-6xl text-white mb-4">About <em>Angahara</em></h1>
          <p className="font-cormorant text-base" style={{ color: 'rgba(255,255,255,0.55)' }}>Home / About Us</p>
        </div>
      </div>

      {/* Story */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2 flex-shrink-0">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ border: '2px solid rgba(212,175,55,0.2)' }}>
                  <img src={`${import.meta.env.BASE_URL}images/gallery/Photo_from_Sujiiii.._(1).jpg`} alt="Bharatanatyam dancer" className="w-full object-cover" />
                </div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl -z-10" style={{ border: '2px solid rgba(212,175,55,0.25)' }} />
              </div>
            </div>
            <div className="md:w-1/2 space-y-6">
              <div className="ornamental-divider mb-6">
                <span className="font-cinzel text-xs tracking-widest" style={{ color: '#C9893A' }}>OUR MISSION</span>
              </div>
              <p className="font-playfair text-3xl leading-relaxed italic" style={{ color: '#3A1A08' }}>"Where passion for dance comes alive."</p>
              <div className="space-y-4 font-cormorant text-xl leading-relaxed" style={{ color: '#7A5530' }}>
                <p>Angahara is a Bharatanatyam inspired platform dedicated to preserving and celebrating the beauty of Indian classical dance.</p>
                <p>We offer curated dance essentials, ghungroo hampers, and resources to support every dancer's journey.</p>
              </div>
              <p className="font-cinzel text-base tracking-widest italic" style={{ color: '#C9893A' }}>Tradition in Every Step. Grace in Every Movement.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-20 px-4 text-center" style={{ background: 'linear-gradient(135deg, #2A0E0E 0%, #1A0C06 100%)' }}>
        <div className="max-w-3xl mx-auto relative">
          <div className="text-6xl font-playfair leading-none mb-6 opacity-40" style={{ color: '#D4AF37' }}>"</div>
          <blockquote className="font-playfair text-3xl md:text-4xl text-white leading-relaxed mb-8 italic">
            Angahara is a space where passion for dance comes alive.
          </blockquote>
          <div className="ornamental-divider max-w-48 mx-auto">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(212,175,55,0.6)' }} />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-4" style={{ background: '#FAF6F0' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-cinzel text-[10px] tracking-[0.45em] uppercase mb-4" style={{ color: '#C9893A' }}>What We Stand For</p>
            <h2 className="font-playfair text-4xl md:text-5xl" style={{ color: '#3A1A08' }}>Our <em>Values</em></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(({ title, desc, symbol }) => (
              <div key={title} className="text-center p-10 rounded-2xl bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
                style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                <div className="text-4xl mb-6 font-playfair" style={{ color: 'rgba(212,175,55,0.65)' }}>{symbol}</div>
                <h3 className="font-cinzel text-xl tracking-wider mb-4" style={{ color: '#3A1A08' }}>{title}</h3>
                <p className="font-cormorant text-lg leading-relaxed" style={{ color: '#7A5530' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center" style={{ background: '#FAF6F0', borderTop: '1px solid rgba(201,137,58,0.1)' }}>
        <div className="max-w-2xl mx-auto">
          <h2 className="font-playfair text-3xl mb-4" style={{ color: '#3A1A08' }}>Begin Your Dance Journey</h2>
          <p className="font-cormorant text-xl mb-8 leading-relaxed" style={{ color: '#7A5530' }}>
            Explore our Ghungroo Hampers and let Angahara support every step of your artistic path.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigateTo('products')} className="btn-warm px-10 py-4 rounded-full font-cinzel text-[11px] tracking-[0.25em]">SHOP NOW</button>
            <button onClick={() => navigateTo('contact')} className="px-10 py-4 rounded-full font-cinzel text-[11px] tracking-[0.25em] transition-all" style={{ border: '1px solid rgba(201,137,58,0.25)', color: '#7A5530' }}>
              GET IN TOUCH
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
