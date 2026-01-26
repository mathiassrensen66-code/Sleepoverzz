import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const productImages = [
  '/star3.webp',
  '/star1.jpg',
  '/star2.jpg',
  '/star4.webp',
  '/star5.webp',
  '/star6.webp',
];

export default function ShowcaseSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  return (
    <section
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #001f54 0%, #0a1128 50%, #000000 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-[#b8a9ff] text-sm font-semibold tracking-widest uppercase px-4 py-2 bg-[#b8a9ff]/10 rounded-full border border-[#b8a9ff]/30">
              Featured Product
            </span>
          </div>
          <p className="text-lg sm:text-xl text-[#f0f4f8]/70 max-w-3xl mx-auto">
            Oplev premium kvalitet og unik design
          </p>
        </div>

        {/* Showcase Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative h-[600px] bg-white rounded-3xl overflow-hidden shadow-2xl mb-4">
              <img
                src={productImages[currentIndex]}
                alt="Stjerne Design Hoodie"
                className="w-full h-full object-contain transition-opacity duration-500"
              />
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-6 gap-2">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`relative h-20 bg-white rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                    index === currentIndex
                      ? 'border-[#b8a9ff] scale-105'
                      : 'border-transparent hover:border-[#b8a9ff]/50'
                  }`}
                >
                  <img
                    src={image}
                    alt={`Stjerne Design Hoodie - Billede ${index + 1}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>

            {/* Navigation Arrows - On Main Image */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#1a2332]/90 hover:bg-[#1a2332] text-[#f0f4f8] rounded-full p-3 transition-all duration-200 z-10 shadow-lg hover:scale-110"
              aria-label="Forrige"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#1a2332]/90 hover:bg-[#1a2332] text-[#f0f4f8] rounded-full p-3 transition-all duration-200 z-10 shadow-lg hover:scale-110"
              aria-label="Næste"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Content Section */}
          <div className="space-y-6">
            <div>
              <p className="text-lg sm:text-xl text-[#f0f4f8]/80 leading-relaxed">
                Vores signatur stjerne design hoodie kombinerer stil med komfort. Perfekt til både hverdagsbrug og særlige lejligheder. 
                Lavet af premium materialer for maksimal holdbarhed og blødhed. Denne hoodie er vores mest populære valg blandt kunder, 
                og den er tilgængelig i alle størrelser. Oplev den ultimative komfort med vores unikke stjerne mønster.
              </p>
            </div>

            {/* Price */}
            <div className="pt-4 border-t border-[#b8a9ff]/20">
              <p className="text-2xl font-bold text-[#b8a9ff] mb-2">399,- DKK</p>
              <p className="text-sm text-[#f0f4f8]/60">Alle størrelser inkluderet</p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-[#1a2332]/60 backdrop-blur-sm rounded-xl p-4 border border-[#b8a9ff]/20">
                <p className="text-sm text-[#f0f4f8]/60 mb-1">Materiale</p>
                <p className="text-[#b8a9ff] font-semibold">Premium Blød</p>
              </div>
              <div className="bg-[#1a2332]/60 backdrop-blur-sm rounded-xl p-4 border border-[#b8a9ff]/20">
                <p className="text-sm text-[#f0f4f8]/60 mb-1">Pasform</p>
                <p className="text-[#b8a9ff] font-semibold">Oversized</p>
              </div>
              <div className="bg-[#1a2332]/60 backdrop-blur-sm rounded-xl p-4 border border-[#b8a9ff]/20">
                <p className="text-sm text-[#f0f4f8]/60 mb-1">Vask</p>
                <p className="text-[#b8a9ff] font-semibold">Maskinvask</p>
              </div>
              <div className="bg-[#1a2332]/60 backdrop-blur-sm rounded-xl p-4 border border-[#b8a9ff]/20">
                <p className="text-sm text-[#f0f4f8]/60 mb-1">Levering</p>
                <p className="text-[#b8a9ff] font-semibold">2-3 dage</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="bg-[#b8a9ff] text-[#0a1128] px-8 py-4 rounded-lg text-lg font-bold hover:bg-[#d4c9ff] transition-all duration-300 shadow-lg">
                Køb Nu
              </button>
              <button className="border-2 border-[#b8a9ff] text-[#b8a9ff] px-8 py-4 rounded-lg text-lg font-bold hover:bg-[#b8a9ff] hover:text-[#0a1128] transition-all duration-300">
                Se Alle Størrelser
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
