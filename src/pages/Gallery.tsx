import { useState } from 'react';

const galleryImages = [
  {
    id: 1,
    url: `${import.meta.env.BASE_URL}images/gallery/Photo_from_Sujiiii.._(1).jpg`,
    title: 'Nritta Grace',
    description: 'Capturing the physical elegance, pure dance movements, and intricate postures of Bharatanatyam.',
  },
  {
    id: 2,
    url: `${import.meta.env.BASE_URL}images/gallery/Photo_from_Sujiiii.._(2).jpg`,
    title: 'Abhinaya Expression',
    description: 'Conveying deep emotions, stories, and expressions (bhava) through mudras and facial gestures.',
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  return (
    <div className="min-h-screen" style={{ background: '#FAF6F0' }}>
      {/* Hero */}
      <div className="relative pt-32 pb-20 px-4 text-center overflow-hidden gallery-hero">
        <div className="relative z-10">
          <p className="font-cinzel text-[10px] tracking-[0.45em] uppercase mb-4" style={{ color: '#C9893A' }}>Visual Poetry</p>
          <h1 className="font-playfair text-5xl md:text-6xl text-white mb-4">Our <em>Gallery</em></h1>
          <p className="font-cormorant text-base" style={{ color: 'rgba(255,255,255,0.55)' }}>Home / Gallery</p>
        </div>
      </div>

      {/* Grid */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-cinzel text-[10px] tracking-[0.45em] uppercase mb-4" style={{ color: '#C9893A' }}>Expressions</p>
            <h2 className="font-playfair text-4xl md:text-5xl mb-6" style={{ color: '#3A1A08' }}>Moments of <em>Grace</em></h2>
            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,137,58,0.5))' }} />
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#C9893A' }} />
              <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, rgba(201,137,58,0.5), transparent)' }} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {galleryImages.map((img) => (
              <div
                key={img.id}
                onClick={() => setSelectedImage(img)}
                className="group cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 bg-white"
                style={{ border: '1px solid rgba(212,175,55,0.15)' }}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <p className="font-cinzel text-xs tracking-wider text-gold-400 mb-1">Click to Zoom</p>
                    <h3 className="font-playfair text-2xl text-white mb-2">{img.title}</h3>
                    <p className="font-cormorant text-white/80 text-sm leading-relaxed">{img.description}</p>
                  </div>
                </div>
                <div className="p-6 md:group-hover:bg-[#FAF6F0] transition-colors duration-300">
                  <h3 className="font-playfair text-xl mb-2" style={{ color: '#3A1A08' }}>{img.title}</h3>
                  <p className="font-cormorant text-base leading-relaxed" style={{ color: '#7A5530' }}>{img.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl max-h-[85vh] flex flex-col items-center bg-transparent"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gold-400 font-cinzel text-sm tracking-widest"
            >
              CLOSE ✕
            </button>
            <div className="rounded-xl overflow-hidden shadow-2xl max-h-[70vh] border border-white/10">
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-full object-contain max-h-[70vh]"
              />
            </div>
            <div className="text-center mt-6 max-w-lg text-white">
              <h3 className="font-playfair text-2xl text-gold-400 mb-2">{selectedImage.title}</h3>
              <p className="font-cormorant text-lg text-white/80 leading-relaxed">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}