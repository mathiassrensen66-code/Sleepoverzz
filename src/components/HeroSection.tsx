import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface Star {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: number;
}

export default function HeroSection() {
  const { t } = useI18n();
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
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
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden"
    >
      {/* Full-bleed image – fylder hele heroen */}
      <div className="absolute inset-0">
        <img
          src="/hero.png"
          alt="SleepoverZz hoodies"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Mørk overlay over hele billedet – gør teksten læsbar */}
        <div
          className="absolute inset-0 pointer-events-none bg-[#0a1128]/60"
        />
        {/* Radial gradient: ekstra mørk i midten hvor teksten er */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 90% 70% at 50% 45%, rgba(10,17,40,0.75) 0%, rgba(0,31,84,0.4) 55%, transparent 85%)',
          }}
        />
        {/* Bund-gradient for dybde */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 50%)',
          }}
        />
      </div>

      {/* Stjerner over billedet */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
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

      {/* Tekst overlay – centreret */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center items-center text-center px-6 sm:px-10 lg:px-16 xl:px-24 py-24 lg:py-0">
        <div className="max-w-2xl mx-auto">
          <div className="inline-block mb-6">
            <span className="text-[#b8a9ff] text-sm font-semibold tracking-widest uppercase px-5 py-2.5 bg-[#b8a9ff]/10 rounded-full border border-[#b8a9ff]/30 backdrop-blur-sm">
              {t('hero.badge')}
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#f0f4f8] mb-4 tracking-tight leading-none">
            {t('hero.title')}<span className="text-[#b8a9ff]">{t('hero.titleHighlight')}</span>
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-[#b8a9ff] mb-6 font-light">
            {t('hero.subtitle')}
          </p>
          <p className="text-base sm:text-lg text-[#f0f4f8]/85 mb-10 max-w-lg mx-auto leading-relaxed">
            {t('hero.description')}
          </p>
          <button
            onClick={scrollToProducts}
            className="glow-effect bg-[#b8a9ff] text-[#0a1128] px-10 py-4 rounded-full text-lg font-bold hover:bg-[#d4c9ff] transition-all duration-300 hover:scale-105 shadow-2xl"
          >
            {t('hero.exploreCollection')}
          </button>
          <div className="flex flex-wrap items-center justify-center gap-6 text-[#f0f4f8]/70 text-sm mt-12">
            <div className="flex items-center gap-2">
              <span className="text-[#b8a9ff] text-lg">★★★★★</span>
              <span>{t('hero.rating')}</span>
            </div>
            <div className="h-5 w-px bg-[#f0f4f8]/20" />
            <span>{t('hero.happyCustomers')}</span>
            <div className="h-5 w-px bg-[#f0f4f8]/20" />
            <span>{t('hero.freeShipping')}</span>
          </div>
        </div>
      </div>

      {/* Scroll-pil */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="text-[#f0f4f8]/70" size={28} />
      </div>
    </section>
  );
}
