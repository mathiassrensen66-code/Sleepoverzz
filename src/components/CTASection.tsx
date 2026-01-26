import { Sparkles } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

export default function CTASection() {
  const { t } = useI18n();

  const scrollToCollection = () => {
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="cta"
      className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #001f54 0%, #0a1128 100%)',
      }}
    >
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 float-animation">
        <Sparkles className="text-[#b8a9ff]/30" size={48} />
      </div>
      <div className="absolute bottom-20 right-10 float-animation" style={{ animationDelay: '1s' }}>
        <Sparkles className="text-[#b8a9ff]/30" size={64} />
      </div>
      <div className="absolute top-40 right-20 float-animation" style={{ animationDelay: '2s' }}>
        <Sparkles className="text-[#b8a9ff]/30" size={32} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#f0f4f8] mb-6">
          {t('cta.title')}
        </h2>
        <p className="text-lg sm:text-xl text-[#f0f4f8]/80 mb-12 max-w-2xl mx-auto">
          {t('cta.description')}
        </p>

        <div className="flex justify-center">
          <button
            onClick={scrollToCollection}
            className="glow-effect bg-[#b8a9ff] text-[#0a1128] px-10 py-4 rounded-full text-lg font-bold hover:bg-[#d4c9ff] transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            {t('cta.shopNow')}
          </button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="bg-[#1a2332]/50 backdrop-blur-sm rounded-2xl p-6 border border-[#b8a9ff]/20">
            <div className="text-4xl font-bold text-[#b8a9ff] mb-2">Nuuk</div>
            <div className="text-[#f0f4f8]/70">{t('cta.deliveryArea')}</div>
          </div>
          <div className="bg-[#1a2332]/50 backdrop-blur-sm rounded-2xl p-6 border border-[#b8a9ff]/20">
            <div className="text-4xl font-bold text-[#b8a9ff] mb-2">4.9★</div>
            <div className="text-[#f0f4f8]/70">{t('cta.averageRating')}</div>
          </div>
          <div className="bg-[#1a2332]/50 backdrop-blur-sm rounded-2xl p-6 border border-[#b8a9ff]/20">
            <div className="text-4xl font-bold text-[#b8a9ff] mb-2">100%</div>
            <div className="text-[#f0f4f8]/70">{t('cta.cozyGuarantee')}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
