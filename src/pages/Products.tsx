export default function Products() {
  return (
    <div className="min-h-screen" style={{ background: '#FAF6F0' }}>
      {/* Hero */}
      <div className="relative pt-32 pb-20 px-4 text-center overflow-hidden gallery-hero">
        <div className="relative z-10">
          <p className="font-cinzel text-[10px] tracking-[0.45em] uppercase mb-4" style={{ color: '#C9893A' }}>Our Collection</p>
          <h1 className="font-playfair text-5xl md:text-6xl text-white mb-4">Ghungroo <em>Hampers</em></h1>
          <p className="font-cormorant text-base" style={{ color: 'rgba(255,255,255,0.55)' }}>Home / Products</p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-32 px-4">
        <div className="text-center max-w-xl mx-auto">
          <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8"
            style={{ background: 'linear-gradient(135deg, #6B1128 0%, #3A0A14 100%)', border: '2px solid rgba(201,137,58,0.35)', boxShadow: '0 16px 48px rgba(107,17,40,0.25)' }}>
            <span className="text-4xl">🥁</span>
          </div>
          <div className="mb-6">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px flex-1 max-w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,137,58,0.5))' }} />
              <span className="font-cinzel text-xs tracking-[0.35em] uppercase" style={{ color: '#C9893A' }}>Stay Tuned</span>
              <div className="h-px flex-1 max-w-16" style={{ background: 'linear-gradient(90deg, rgba(201,137,58,0.5), transparent)' }} />
            </div>
            <h2 className="font-playfair text-5xl md:text-6xl mb-4" style={{ color: '#3A1A08' }}>
              Coming <em>Soon</em>
            </h2>
            <p className="font-cormorant text-xl leading-relaxed" style={{ color: '#7A5530' }}>
              Our curated Ghungroo Hampers and dance essentials are being carefully prepared. Something beautiful is on its way for every classical dancer.
            </p>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <div className="px-8 py-3 rounded-full font-cinzel text-xs tracking-[0.2em] text-white"
              style={{ background: 'linear-gradient(135deg, #6B1128 0%, #3A0A14 100%)', border: '1px solid rgba(201,137,58,0.3)' }}>
              LAUNCHING SOON
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
