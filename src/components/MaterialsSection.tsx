import { useState, useEffect, useRef } from 'react';
import { useI18n } from '@/contexts/I18nContext';

interface MaterialShowcase {
  image: string;
  titleKey: string;
  descriptionKey: string;
  features: string[];
}

const showcases: MaterialShowcase[] = [
  {
    image: '/star1.jpg',
    titleKey: 'materials.fabric.title',
    descriptionKey: 'materials.fabric.description',
    features: [
      'materials.fabric.feature1',
      'materials.fabric.feature2',
      'materials.fabric.feature3',
    ],
  },
  {
    image: '/star2.jpg',
    titleKey: 'materials.print.title',
    descriptionKey: 'materials.print.description',
    features: [
      'materials.print.feature1',
      'materials.print.feature2',
      'materials.print.feature3',
    ],
  },
  {
    image: '/star3.webp',
    titleKey: 'materials.fit.title',
    descriptionKey: 'materials.fit.description',
    features: [
      'materials.fit.feature1',
      'materials.fit.feature2',
      'materials.fit.feature3',
    ],
  },
  {
    image: '/star4.webp',
    titleKey: 'materials.details.title',
    descriptionKey: 'materials.details.description',
    features: [
      'materials.details.feature1',
      'materials.details.feature2',
      'materials.details.feature3',
    ],
  },
];

export default function MaterialsSection() {
  const { t } = useI18n();
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate items one by one
            showcases.forEach((_, index) => {
              setTimeout(() => {
                setVisibleItems((prev) => [...prev, index]);
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #000000 0%, #0a1128 50%, #001f54 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="text-[#b8a9ff] text-sm font-semibold tracking-widest uppercase px-4 py-2 bg-[#b8a9ff]/10 rounded-full border border-[#b8a9ff]/30">
              {t('materials.badge')}
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#f0f4f8] mb-6">
            {t('materials.title')} <span className="text-[#b8a9ff]">{t('materials.titleHighlight')}</span>
          </h2>
          <p className="text-lg sm:text-xl text-[#f0f4f8]/70 max-w-3xl mx-auto">
            {t('materials.description')}
          </p>
        </div>

        {/* Material Showcase with Images */}
        <div className="space-y-12">
          {showcases.map((showcase, index) => {
            const isVisible = visibleItems.includes(index);
            const isEven = index % 2 === 0;
            
            return (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{
                  transitionDelay: `${index * 0.2}s`,
                }}
              >
                {/* Image Section */}
                <div className={`relative h-96 overflow-hidden rounded-3xl bg-white ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <img
                    src={showcase.image}
                    alt={t(showcase.titleKey)}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Floating Badge */}
                  <div className="absolute top-6 left-6 bg-[#1a2332]/90 backdrop-blur-sm rounded-xl px-4 py-2 border border-[#b8a9ff]/30">
                    <span className="text-[#b8a9ff] text-sm font-semibold">
                      {index + 1}/{showcases.length}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className={`p-8 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <h3 className="text-3xl font-bold text-[#f0f4f8] mb-4 group-hover:text-[#b8a9ff] transition-colors duration-300">
                    {t(showcase.titleKey)}
                  </h3>
                  <p className="text-[#f0f4f8]/80 text-lg leading-relaxed mb-6">
                    {t(showcase.descriptionKey)}
                  </p>
                  
                  {/* Features List */}
                  <div className="space-y-3">
                    {showcase.features.map((featureKey, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#b8a9ff] flex-shrink-0" />
                        <span className="text-[#f0f4f8]/70">{t(featureKey)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
