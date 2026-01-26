import { Star, Quote } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useI18n } from '@/contexts/I18nContext';

interface Review {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  reviewKey: string;
  productKey: string;
  dateKey: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: 'Sarah M.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    rating: 5,
    reviewKey: 'reviews.reviews.review1',
    productKey: 'products.midnightDreams.name',
    dateKey: 'reviews.dates.daysAgo',
  },
  {
    id: 2,
    name: 'Alex K.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    rating: 5,
    reviewKey: 'reviews.reviews.review2',
    productKey: 'products.cloudNine.name',
    dateKey: 'reviews.dates.weekAgo',
  },
  {
    id: 3,
    name: 'Jamie L.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jamie',
    rating: 5,
    reviewKey: 'reviews.reviews.review3',
    productKey: 'products.starlightComfort.name',
    dateKey: 'reviews.dates.daysAgo',
  },
  {
    id: 4,
    name: 'Morgan P.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Morgan',
    rating: 5,
    reviewKey: 'reviews.reviews.review4',
    productKey: 'products.twilightPurple.name',
    dateKey: 'reviews.dates.daysAgo',
  },
  {
    id: 5,
    name: 'Taylor R.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor',
    rating: 5,
    reviewKey: 'reviews.reviews.review5',
    productKey: 'products.auroraBlanket.name',
    dateKey: 'reviews.dates.weekAgo',
  },
  {
    id: 6,
    name: 'Casey W.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Casey',
    rating: 5,
    reviewKey: 'reviews.reviews.review6',
    productKey: 'products.cosmicBlack.name',
    dateKey: 'reviews.dates.daysAgo',
  },
];

export default function ReviewsSection() {
  const { t } = useI18n();
  const [visibleReviews, setVisibleReviews] = useState<number[]>([]);

  useEffect(() => {
    // Stagger the appearance of reviews
    reviews.forEach((_, index) => {
      setTimeout(() => {
        setVisibleReviews((prev) => [...prev, index]);
      }, index * 150);
    });
  }, []);

  return (
    <section
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #001f54 0%, #0a1128 50%, #000000 100%)',
      }}
    >
      {/* Floating Quote Icons */}
      <div className="absolute top-20 left-10 opacity-10 float-animation">
        <Quote size={120} className="text-[#b8a9ff]" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-10 float-animation" style={{ animationDelay: '2s' }}>
        <Quote size={100} className="text-[#b8a9ff]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="text-[#b8a9ff] text-sm font-semibold tracking-widest uppercase px-4 py-2 bg-[#b8a9ff]/10 rounded-full border border-[#b8a9ff]/30">
              {t('reviews.badge')}
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#f0f4f8] mb-6">
            {t('reviews.title')} <span className="text-[#b8a9ff]">{t('reviews.titleHighlight')}</span> {t('reviews.titleEnd')}
          </h2>
          <p className="text-lg sm:text-xl text-[#f0f4f8]/70 max-w-3xl mx-auto">
            {t('reviews.description')}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              className={`bg-[#1a2332]/60 backdrop-blur-sm rounded-3xl p-8 border border-[#b8a9ff]/20 hover:border-[#b8a9ff]/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#b8a9ff]/20 ${
                visibleReviews.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transition: 'all 0.6s ease-out',
              }}
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-14 h-14 rounded-full border-2 border-[#b8a9ff]/30"
                />
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-[#f0f4f8]">{review.name}</h4>
                  <div className="flex items-center gap-1 mt-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-[#b8a9ff] text-[#b8a9ff]" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-[#f0f4f8]/80 leading-relaxed mb-6 italic">
                "{t(review.reviewKey)}"
              </p>

              {/* Footer */}
              <div className="pt-4 border-t border-[#b8a9ff]/10">
                <p className="text-sm text-[#b8a9ff] font-semibold">{t(review.productKey)}</p>
                <p className="text-xs text-[#f0f4f8]/50 mt-1">
                  {review.id === 2 || review.id === 5 ? t('reviews.dates.weekAgo') : review.id === 1 ? `2 ${t('reviews.dates.daysAgo')}` : review.id === 3 ? `3 ${t('reviews.dates.daysAgo')}` : review.id === 4 ? `5 ${t('reviews.dates.daysAgo')}` : `4 ${t('reviews.dates.daysAgo')}`}
                </p>
              </div>

              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote size={40} className="text-[#b8a9ff]" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
