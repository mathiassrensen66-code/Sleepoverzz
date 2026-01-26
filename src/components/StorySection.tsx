import { useEffect, useState } from 'react';
import { useI18n } from '@/contexts/I18nContext';

const storyImages = ['/fullstack.png', '/Stacked.png'];

export default function StorySection() {
  const { t } = useI18n();
  const [isVisible, setIsVisible] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setImageIndex((i) => (i + 1) % storyImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    const element = document.getElementById('story-section');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section
      id="story-section"
      className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #000000 0%, #0a1128 50%, #1a2332 100%)',
      }}
    >
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#b8a9ff] rounded-full blur-3xl opacity-10 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#001f54] rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Story Content */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="inline-block mb-6">
              <span className="text-[#b8a9ff] text-sm font-semibold tracking-widest uppercase px-4 py-2 bg-[#b8a9ff]/10 rounded-full border border-[#b8a9ff]/30">
                {t('story.badge')}
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#f0f4f8] mb-8 leading-tight">
              {t('story.title')}
            </h2>

            <div className="space-y-6 text-[#f0f4f8]/80 text-lg leading-relaxed">
              <p>{t('story.paragraph1')}</p>
              <p>{t('story.paragraph2')}</p>
              <p>{t('story.paragraph3')}</p>
              <p className="text-[#b8a9ff] font-semibold text-xl">{t('story.paragraph4')}</p>
              <p>{t('story.paragraph5')}</p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <div className="bg-[#1a2332]/60 backdrop-blur-sm rounded-2xl px-6 py-4 border border-[#b8a9ff]/20">
                <div className="text-2xl font-bold text-[#b8a9ff]">{t('story.yearsInDev')}</div>
                <div className="text-sm text-[#f0f4f8]/60">{t('story.inDevelopment')}</div>
              </div>
              <div className="bg-[#1a2332]/60 backdrop-blur-sm rounded-2xl px-6 py-4 border border-[#b8a9ff]/20">
                <div className="text-2xl font-bold text-[#b8a9ff]">{t('story.fabricTests')}</div>
                <div className="text-sm text-[#f0f4f8]/60">{t('story.fabricTestsLabel')}</div>
              </div>
              <div className="bg-[#1a2332]/60 backdrop-blur-sm rounded-2xl px-6 py-4 border border-[#b8a9ff]/20">
                <div className="text-2xl font-bold text-[#b8a9ff]">{t('story.passionDriven')}</div>
                <div className="text-sm text-[#f0f4f8]/60">{t('story.passionDrivenLabel')}</div>
              </div>
            </div>
          </div>

          {/* Right Side - Visual Element */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="relative">
              {/* Billeder der roterer: fullstack + Stacked */}
              <div className="relative z-0 rounded-3xl overflow-hidden border-4 border-[#b8a9ff]/30 shadow-2xl shadow-[#b8a9ff]/20 h-[600px] bg-[#1a2332]">
                {storyImages.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={i === 0 ? 'SleepoverZz – varme, hygge og komfort' : 'Omhyggeligt pakket – klar til dig'}
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
                      i === imageIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128] via-transparent to-transparent opacity-50 pointer-events-none z-10" />
              </div>

              {/* Floating Stats Cards – foran billeder */}
              <div className="absolute -top-6 -left-6 z-20 bg-[#1a2332] rounded-2xl p-6 border border-[#b8a9ff]/30 shadow-xl float-animation">
                <div className="text-3xl font-bold text-[#b8a9ff]">{t('story.cozyNights')}</div>
                {t('story.cozyNightsLabel') && (
                  <div className="text-sm text-[#f0f4f8]/70 mt-1">{t('story.cozyNightsLabel')}</div>
                )}
              </div>

              <div className="absolute -bottom-6 -right-6 z-20 bg-[#1a2332] rounded-2xl p-6 border border-[#b8a9ff]/30 shadow-xl float-animation" style={{ animationDelay: '1s' }}>
                <div className="text-3xl font-bold text-[#b8a9ff] mb-1">{t('story.comfortLevel')}</div>
                <div className="text-sm text-[#f0f4f8]/70">{t('story.comfortLevelLabel')}</div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-1/2 -left-12 z-10 w-24 h-24 bg-[#b8a9ff] rounded-full blur-2xl opacity-30 animate-pulse" />
              <div className="absolute bottom-1/4 -right-12 z-10 w-32 h-32 bg-[#001f54] rounded-full blur-2xl opacity-40 animate-pulse" style={{ animationDelay: '2s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
