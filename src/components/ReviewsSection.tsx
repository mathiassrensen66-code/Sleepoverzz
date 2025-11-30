import { Star, Quote } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Review {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  review: string;
  product: string;
  date: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: 'Sarah M.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    rating: 5,
    review: "This hoodie changed my life! I literally never want to take it off. It's like being wrapped in a warm hug all day long.",
    product: 'Midnight Dreams Hoodie',
    date: '2 days ago',
  },
  {
    id: 2,
    name: 'Alex K.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    rating: 5,
    review: 'Best purchase ever! The quality is incredible and the oversized fit is perfect. I bought three more!',
    product: 'Cloud Nine Hoodie',
    date: '1 week ago',
  },
  {
    id: 3,
    name: 'Jamie L.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jamie',
    rating: 5,
    review: 'As someone who works from home, this hoodie is my uniform now. Comfortable, stylish, and so cozy!',
    product: 'Starlight Comfort Hoodie',
    date: '3 days ago',
  },
  {
    id: 4,
    name: 'Morgan P.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Morgan',
    rating: 5,
    review: 'The fabric is so soft and the fit is amazing. I feel like I'm floating on clouds. 10/10 recommend!',
    product: 'Twilight Purple Hoodie',
    date: '5 days ago',
  },
  {
    id: 5,
    name: 'Taylor R.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor',
    rating: 5,
    review: 'Finally found the perfect hoodie! The oversized fit is exactly what I wanted. Worth every penny.',
    product: 'Aurora Blanket Hoodie',
    date: '1 week ago',
  },
  {
    id: 6,
    name: 'Casey W.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Casey',
    rating: 5,
    review: 'This is not just a hoodie, it's a lifestyle. I'm obsessed with how comfortable and stylish it is!',
    product: 'Cosmic Black Hoodie',
    date: '4 days ago',
  },
];

export default function ReviewsSection() {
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
              Customer Love
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#f0f4f8] mb-6">
            What Our <span className="text-[#b8a9ff]">Cozy Community</span> Says
          </h2>
          <p className="text-lg sm:text-xl text-[#f0f4f8]/70 max-w-3xl mx-auto">
            Join thousands of happy customers who've discovered their perfect comfort companion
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
                "{review.review}"
              </p>

              {/* Footer */}
              <div className="pt-4 border-t border-[#b8a9ff]/10">
                <p className="text-sm text-[#b8a9ff] font-semibold">{review.product}</p>
                <p className="text-xs text-[#f0f4f8]/50 mt-1">{review.date}</p>
              </div>

              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote size={40} className="text-[#b8a9ff]" />
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-20 flex flex-wrap justify-center items-center gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#b8a9ff] mb-1">4.9/5.0</div>
            <div className="text-sm text-[#f0f4f8]/60">Average Rating</div>
          </div>
          <div className="h-12 w-px bg-[#b8a9ff]/20" />
          <div className="text-center">
            <div className="text-3xl font-bold text-[#b8a9ff] mb-1">10,000+</div>
            <div className="text-sm text-[#f0f4f8]/60">Happy Customers</div>
          </div>
          <div className="h-12 w-px bg-[#b8a9ff]/20" />
          <div className="text-center">
            <div className="text-3xl font-bold text-[#b8a9ff] mb-1">98%</div>
            <div className="text-sm text-[#f0f4f8]/60">Would Recommend</div>
          </div>
        </div>
      </div>
    </section>
  );
}
