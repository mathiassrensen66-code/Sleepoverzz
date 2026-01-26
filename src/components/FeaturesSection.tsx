import { Moon, Cloud, Sparkles, Heart, Shield, Zap } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

export default function FeaturesSection() {
  const { t } = useI18n();
  
  const features = [
    {
      icon: Moon,
      titleKey: 'features.nightMode.title',
      descriptionKey: 'features.nightMode.description',
      color: '#b8a9ff',
    },
    {
      icon: Cloud,
      titleKey: 'features.cloudSoft.title',
      descriptionKey: 'features.cloudSoft.description',
      color: '#d4c9ff',
    },
    {
      icon: Sparkles,
      titleKey: 'features.dreamPockets.title',
      descriptionKey: 'features.dreamPockets.description',
      color: '#b8a9ff',
    },
    {
      icon: Heart,
      titleKey: 'features.selfCare.title',
      descriptionKey: 'features.selfCare.description',
      color: '#d4c9ff',
    },
    {
      icon: Shield,
      titleKey: 'features.lifetime.title',
      descriptionKey: 'features.lifetime.description',
      color: '#b8a9ff',
    },
    {
      icon: Zap,
      titleKey: 'features.instant.title',
      descriptionKey: 'features.instant.description',
      color: '#d4c9ff',
    },
  ];
  return (
    <section
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a1128 0%, #1a2332 50%, #001f54 100%)',
      }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#b8a9ff] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#001f54] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="text-[#b8a9ff] text-sm font-semibold tracking-widest uppercase px-4 py-2 bg-[#b8a9ff]/10 rounded-full border border-[#b8a9ff]/30">
              {t('features.badge')}
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#f0f4f8] mb-6">
            {t('features.title')} <span className="text-[#b8a9ff]">{t('features.titleHighlight')}</span>
          </h2>
          <p className="text-lg sm:text-xl text-[#f0f4f8]/70 max-w-3xl mx-auto">
            {t('features.description')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-[#1a2332]/40 backdrop-blur-sm rounded-3xl p-8 border border-[#b8a9ff]/20 hover:border-[#b8a9ff]/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#b8a9ff]/20"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {/* Icon Container */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"
                  style={{
                    background: `linear-gradient(135deg, ${feature.color}40 0%, ${feature.color}20 100%)`,
                    boxShadow: `0 8px 32px ${feature.color}30`,
                  }}
                >
                  <Icon className="text-[#b8a9ff]" size={32} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-[#f0f4f8] mb-3 group-hover:text-[#b8a9ff] transition-colors duration-300">
                  {t(feature.titleKey)}
                </h3>
                <p className="text-[#f0f4f8]/70 leading-relaxed">
                  {t(feature.descriptionKey)}
                </p>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at center, ${feature.color}10 0%, transparent 70%)`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
