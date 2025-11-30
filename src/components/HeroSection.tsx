import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface Star {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: number;
}

export default function HeroSection() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    // Generate random stars
    const generatedStars = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 3,
    }));
    setStars(generatedStars);
  }, []);

  const scrollToProducts = () => {
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #0a1128 0%, #001f54 50%, #000000 100%)',
      }}
    >
      {/* Animated Stars */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star absolute rounded-full bg-white"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="float-animation">
          {/* Badge */}
          <div className="inline-block mb-6">
            <span className="text-[#b8a9ff] text-sm font-semibold tracking-widest uppercase px-6 py-3 bg-[#b8a9ff]/10 rounded-full border border-[#b8a9ff]/30 backdrop-blur-sm">
              ✨ Where Comfort Meets Style
            </span>
          </div>

          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-[#f0f4f8] mb-6 tracking-tight leading-none">
            Sleepover<span className="text-[#b8a9ff]">Zz</span>
          </h1>
          <p className="text-2xl sm:text-3xl md:text-4xl text-[#b8a9ff] mb-6 font-light">
            Ultimate Comfort Awaits
          </p>
          <p className="text-lg sm:text-xl md:text-2xl text-[#f0f4f8]/80 mb-12 max-w-3xl mx-auto leading-relaxed">
            Wrap yourself in the coziest oversized hoodies designed for dreamy nights, lazy days, and everything in between
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button
            onClick={scrollToProducts}
            className="glow-effect bg-[#b8a9ff] text-[#0a1128] px-10 py-5 rounded-full text-xl font-bold hover:bg-[#d4c9ff] transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            Explore Collection
          </button>
          <button
            className="border-2 border-[#b8a9ff] text-[#b8a9ff] px-10 py-5 rounded-full text-xl font-bold hover:bg-[#b8a9ff] hover:text-[#0a1128] transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
          >
            Watch Story
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center items-center gap-8 text-[#f0f4f8]/70">
          <div className="flex items-center gap-2">
            <span className="text-[#b8a9ff] text-2xl">★★★★★</span>
            <span className="text-sm">4.9/5 Rating</span>
          </div>
          <div className="h-6 w-px bg-[#f0f4f8]/20" />
          <div className="text-sm">10,000+ Happy Customers</div>
          <div className="h-6 w-px bg-[#f0f4f8]/20" />
          <div className="text-sm">Free Shipping Worldwide</div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-[#f0f4f8]/60" size={32} />
        </div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#000000] to-transparent" />
    </section>
  );
}
