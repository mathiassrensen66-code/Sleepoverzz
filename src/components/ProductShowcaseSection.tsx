import { useEffect, useState } from 'react';
import { useI18n } from '@/contexts/I18nContext';
import {
  Cloud,
  RefreshCw,
  Maximize2,
  Pocket,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Star,
} from 'lucide-react';

const designThumbnails = [
  { image: '/dogsfront.avif', nameKey: 'products.midnightDreams.name' },
  { image: '/strawfront.avif', nameKey: 'products.starlightComfort.name' },
  { image: '/pinkfront.jpg', nameKey: 'products.cloudNine.name' },
  { image: '/christmasfront.jpg', nameKey: 'products.twilightPurple.name' },
  { image: '/star3.webp', nameKey: 'products.cosmicBlack.name' },
];

const highlights = [
  { icon: Cloud, labelKey: 'productShowcase.highlight1' },
  { icon: RefreshCw, labelKey: 'productShowcase.highlight2' },
  { icon: Maximize2, labelKey: 'productShowcase.highlight3' },
  { icon: Pocket, labelKey: 'productShowcase.highlight4' },
] as const;

export default function ProductShowcaseSection() {
  const { t } = useI18n();
  const [isVisible, setIsVisible] = useState(false);
  const [fullDescriptionOpen, setFullDescriptionOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.1 }
    );
    const el = document.getElementById('product-showcase');
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  const scrollToCollection = () => {
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="product-showcase"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #001f54 0%, #0a1128 35%, #1a2332 100%)',
      }}
    >
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-20 right-0 w-96 h-96 bg-[#b8a9ff] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 left-0 w-80 h-80 bg-[#001f54] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-16 sm:space-y-20">
        {/* 1. Klar overskrift – én sætning */}
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#f0f4f8] leading-tight max-w-3xl mx-auto">
            {t('productShowcase.headline')}
          </h2>
        </div>

        {/* 2. Primært visuelt fokus – lifestyle / produkt i brug */}
        <div
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#b8a9ff]/20 shadow-2xl shadow-[#b8a9ff]/10 aspect-[16/10] sm:aspect-[16/9] max-h-[60vh] bg-[#1a2332]">
            <img
              src="/fullstack.png"
              alt="SleepoverZz – komfort der kan ses og mærkes"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128]/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* 3. 3–4 visuelle highlights – ikon + én linje */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          {highlights.map(({ icon: Icon, labelKey }) => (
            <div
              key={labelKey}
              className="flex items-center gap-4 p-5 rounded-2xl bg-[#1a2332]/60 border border-[#b8a9ff]/20 hover:border-[#b8a9ff]/40 transition-colors"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#b8a9ff]/15 flex items-center justify-center">
                <Icon className="text-[#b8a9ff]" size={24} />
              </div>
              <p className="text-[#f0f4f8] font-medium text-sm sm:text-base">
                {t(labelKey)}
              </p>
            </div>
          ))}
        </div>

        {/* 4. Design-showcase – thumbnails + Se flere designs */}
        <div
          className={`space-y-6 transition-all duration-700 delay-150 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {designThumbnails.map(({ image, nameKey }) => (
              <button
                key={image}
                onClick={scrollToCollection}
                className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border-2 border-[#b8a9ff]/20 hover:border-[#b8a9ff]/60 transition-all duration-300 hover:scale-105 bg-white flex-shrink-0"
              >
                <img
                  src={image}
                  alt={t(nameKey)}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
          <div className="text-center">
            <button
              onClick={scrollToCollection}
              className="inline-flex items-center gap-2 text-[#b8a9ff] font-semibold hover:text-[#d4c9ff] transition-colors"
            >
              {t('productShowcase.seeMoreDesigns')}
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* 5. Close-ups / detaljer – tillid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <div className="relative aspect-[4/5] min-h-[260px] rounded-2xl overflow-hidden border border-[#b8a9ff]/20 bg-[#1a2332] group hover:border-[#b8a9ff]/40 transition-colors">
            <img
              src="/Stacked.png"
              alt="Omhyggeligt pakket – klar til dig"
              className="absolute inset-0 w-full h-full object-contain object-center group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
          <div className="relative aspect-[4/5] min-h-[260px] rounded-2xl overflow-hidden border border-[#b8a9ff]/20 bg-[#1a2332] group hover:border-[#b8a9ff]/40 transition-colors">
            <img
              src="/star3.webp"
              alt="Print og kvalitet"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
        </div>

        {/* 6. Social proof – diskret */}
        <div
          className={`text-center space-y-4 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <div className="flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={20} className="fill-[#b8a9ff] text-[#b8a9ff]" />
            ))}
          </div>
          <p className="text-[#f0f4f8]/90 text-lg sm:text-xl italic max-w-xl mx-auto">
            &ldquo;{t('productShowcase.quote')}&rdquo;
          </p>
          <p className="text-[#b8a9ff]/80 text-sm">
            {t('productShowcase.lovedBy')} · {t('productShowcase.giftIdea')}
          </p>
        </div>

        {/* CTA + valgfri fuld beskrivelse */}
        <div className="flex flex-col items-center gap-8 pt-4">
          <button
            onClick={scrollToCollection}
            className="bg-[#b8a9ff] text-[#0a1128] px-10 py-4 rounded-full text-lg font-bold hover:bg-[#d4c9ff] transition-all duration-300 hover:scale-105 shadow-xl"
          >
            {t('hero.exploreCollection')}
          </button>

          {/* Expandable fuld produktbeskrivelse – "kommer senere" */}
          <div className="w-full max-w-2xl">
            <button
              onClick={() => setFullDescriptionOpen(!fullDescriptionOpen)}
              className="flex items-center justify-center gap-2 w-full py-3 text-[#b8a9ff]/80 text-sm font-medium hover:text-[#b8a9ff] transition-colors"
            >
              {fullDescriptionOpen ? t('productShowcase.readLess') : t('productShowcase.readMore')}
              {fullDescriptionOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {fullDescriptionOpen && (
              <div className="mt-6 space-y-4 text-left text-[#f0f4f8]/80 text-sm leading-relaxed">
                <p>{t('productShowcase.desc1')}</p>
                <p>{t('productShowcase.desc2')}</p>
                <p>{t('productShowcase.desc3')}</p>
                <p>{t('productShowcase.desc4')}</p>
                <p>{t('productShowcase.desc5')}</p>
                <p className="pt-2">
                  <span className="text-[#b8a9ff] font-semibold">{t('productShowcase.closing1')}</span>
                  <br />
                  <span className="text-[#b8a9ff] font-semibold">{t('productShowcase.closing2')}</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
