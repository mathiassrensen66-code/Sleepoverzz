import { useEffect, useState } from 'react';
import { useI18n } from '@/contexts/I18nContext';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const FAQ_IDS = ['q1', 'q2', 'q3', 'q4'] as const;

export default function FAQSection() {
  const { t } = useI18n();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.15 }
    );
    const el = document.getElementById('faq-section');
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <section
      id="faq-section"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0a1128 0%, #001f54 30%, #0a1128 70%, #000000 100%)',
      }}
    >
      {/* Skyagtige baggrunde – bløde blur-orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-[10%] w-72 h-72 rounded-full bg-[#b8a9ff]/15 blur-3xl cloud-float opacity-60" />
        <div className="absolute top-40 right-[15%] w-96 h-64 rounded-full bg-white/10 blur-3xl cloud-float opacity-50" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-32 left-[20%] w-80 h-80 rounded-full bg-[#b8a9ff]/10 blur-3xl cloud-float opacity-50" style={{ animationDelay: '4s' }} />
        <div className="absolute bottom-20 right-[10%] w-64 h-72 rounded-full bg-white/5 blur-3xl cloud-drift opacity-60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-48 rounded-full bg-[#b8a9ff]/8 blur-3xl cloud-float opacity-40" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block mb-4">
            <span className="text-[#b8a9ff] text-sm font-semibold tracking-widest uppercase px-4 py-2 bg-[#b8a9ff]/10 rounded-full border border-[#b8a9ff]/30">
              {t('faq.badge')}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f0f4f8] mb-4">
            {t('faq.title')} <span className="text-[#b8a9ff]">{t('faq.titleHighlight')}</span>
          </h2>
          <p className="text-[#f0f4f8]/70 text-lg max-w-xl mx-auto">
            {t('faq.description')}
          </p>
        </motion.div>

        {/* Cloud-accordion */}
        <AccordionPrimitive.Root
          type="single"
          collapsible
          className="space-y-4"
        >
          {FAQ_IDS.map((id, index) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={cn(
                  'rounded-3xl overflow-hidden',
                  'bg-gradient-to-br from-[#f0f4f8]/12 via-[#e8ecf2]/10 to-[#dde2e8]/8',
                  'backdrop-blur-sm border border-white/20 shadow-xl shadow-[#b8a9ff]/5',
                  'cloud-float hover:border-[#b8a9ff]/30 transition-colors duration-300'
                )}
                style={{ animationDelay: `${index * 0.5}s` }}
              >
                <AccordionPrimitive.Item value={id} className="border-0">
                  <AccordionPrimitive.Header className="flex">
                    <AccordionPrimitive.Trigger
                      className={cn(
                        'group flex flex-1 items-center justify-between gap-4 w-full text-left px-6 sm:px-8 py-5 sm:py-6',
                        'text-[#f0f4f8] font-semibold text-base sm:text-lg',
                        'hover:text-[#b8a9ff] transition-colors duration-200',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8a9ff]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1128] rounded-3xl',
                        'data-[state=open]:text-[#b8a9ff] data-[state=open]:pb-2'
                      )}
                    >
                      <span className="pr-4">{t(`faq.items.${id}`)}</span>
                      <ChevronDown
                        className="w-5 h-5 shrink-0 text-[#b8a9ff]/70 transition-transform duration-300 group-data-[state=open]:rotate-180"
                        aria-hidden
                      />
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>
                  <AccordionPrimitive.Content
                    className={cn(
                      'overflow-hidden text-[#f0f4f8]/85 text-sm sm:text-base leading-relaxed',
                      'data-[state=closed]:animate-accordion-cloud-up data-[state=open]:animate-accordion-cloud-down'
                    )}
                  >
                    <div className="px-6 sm:px-8 pb-6 pt-0 space-y-4">
                      {id === 'q4' && (
                        <p className="rounded-2xl bg-[#b8a9ff]/20 border border-[#b8a9ff]/40 px-5 py-4 text-[#f0f4f8] font-semibold text-center">
                          {t('faq.items.a4highlight')}
                        </p>
                      )}
                      <p className="rounded-2xl bg-white/5 border border-white/10 px-5 py-4">
                        {t(`faq.items.a${id.slice(1)}`)}
                      </p>
                    </div>
                  </AccordionPrimitive.Content>
                </AccordionPrimitive.Item>
              </motion.div>
            ))}
        </AccordionPrimitive.Root>
      </div>
    </section>
  );
}
