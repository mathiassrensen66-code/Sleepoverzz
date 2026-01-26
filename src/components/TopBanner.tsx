import { useI18n } from '@/contexts/I18nContext';
import { Truck } from 'lucide-react';

const BANNER_HEIGHT = 44;

export { BANNER_HEIGHT };

function MarqueeSegment() {
  const { t } = useI18n();
  const text = t('banner.delivery');
  return (
    <div className="flex shrink-0 items-center gap-10 whitespace-nowrap">
      <span className="flex items-center gap-2.5">
        <Truck className="h-4 w-4 shrink-0 text-[#1a1532]/70" aria-hidden strokeWidth={2} />
        <span>{text}</span>
      </span>
      <span className="text-[#1a1532]/30 text-lg leading-none" aria-hidden>·</span>
      <span className="flex items-center gap-2.5">
        <Truck className="h-4 w-4 shrink-0 text-[#1a1532]/70" aria-hidden strokeWidth={2} />
        <span>{text}</span>
      </span>
      <span className="text-[#1a1532]/30 text-lg leading-none" aria-hidden>·</span>
      <span className="flex items-center gap-2.5">
        <Truck className="h-4 w-4 shrink-0 text-[#1a1532]/70" aria-hidden strokeWidth={2} />
        <span>{text}</span>
      </span>
      <span className="text-[#1a1532]/30 text-lg leading-none" aria-hidden>·</span>
    </div>
  );
}

export default function TopBanner() {
  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] overflow-hidden"
      style={{ height: BANNER_HEIGHT }}
      role="marquee"
      aria-live="polite"
    >
      {/* Baggrund: blød gradient + lys top-kant */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #f5f2fc 0%, #e8e2f8 35%, #d4c9f5 70%, #c4b5ef 100%)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.6), 0 1px 0 rgba(0,0,0,0.04)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(26,21,50,0.08), transparent)' }}
        aria-hidden
      />

      {/* Marquee – fire kopier, loop -25% så teksten altid kører uden pause */}
      <div className="relative flex h-full w-full items-center overflow-hidden">
        <div className="marquee-track flex min-w-max items-center gap-0 text-[15px] font-medium tracking-wide text-[#1a1532]/90">
          <MarqueeSegment />
          <MarqueeSegment />
          <MarqueeSegment />
          <MarqueeSegment />
        </div>
      </div>
    </div>
  );
}
