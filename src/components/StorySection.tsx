import { useEffect, useState } from 'react';

export default function StorySection() {
  const [isVisible, setIsVisible] = useState(false);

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
                Our Story
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#f0f4f8] mb-8 leading-tight">
              Born from a Dream of <span className="text-[#b8a9ff]">Perfect Comfort</span>
            </h2>

            <div className="space-y-6 text-[#f0f4f8]/80 text-lg leading-relaxed">
              <p>
                It started with a simple question: <span className="text-[#b8a9ff] font-semibold">Why can't everyday clothes feel like a warm hug?</span>
              </p>

              <p>
                Late one night, wrapped in a blanket, scrolling through endless options that promised comfort but delivered disappointment, we decided to create something different. Something that would make you never want to leave the house—or at least make staying in feel like the best decision ever.
              </p>

              <p>
                We spent months perfecting the fabric, the fit, the feel. Testing materials at 3 AM. Adjusting pocket sizes. Making sure every stitch contributed to that <span className="text-[#b8a9ff] font-semibold">cloud-like sensation</span> we were chasing.
              </p>

              <p className="text-[#b8a9ff] font-semibold text-xl">
                The result? Hoodies that feel like a sleepover with your best friend—every single day.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <div className="bg-[#1a2332]/60 backdrop-blur-sm rounded-2xl px-6 py-4 border border-[#b8a9ff]/20">
                <div className="text-2xl font-bold text-[#b8a9ff]">2+ Years</div>
                <div className="text-sm text-[#f0f4f8]/60">In Development</div>
              </div>
              <div className="bg-[#1a2332]/60 backdrop-blur-sm rounded-2xl px-6 py-4 border border-[#b8a9ff]/20">
                <div className="text-2xl font-bold text-[#b8a9ff]">50+</div>
                <div className="text-sm text-[#f0f4f8]/60">Fabric Tests</div>
              </div>
              <div className="bg-[#1a2332]/60 backdrop-blur-sm rounded-2xl px-6 py-4 border border-[#b8a9ff]/20">
                <div className="text-2xl font-bold text-[#b8a9ff]">100%</div>
                <div className="text-sm text-[#f0f4f8]/60">Passion Driven</div>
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
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden border-4 border-[#b8a9ff]/30 shadow-2xl shadow-[#b8a9ff]/20">
                <img
                  src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80"
                  alt="Cozy hoodie lifestyle"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128] via-transparent to-transparent opacity-60" />
              </div>

              {/* Floating Stats Cards */}
              <div className="absolute -top-6 -left-6 bg-[#1a2332] rounded-2xl p-6 border border-[#b8a9ff]/30 shadow-xl float-animation">
                <div className="text-3xl font-bold text-[#b8a9ff] mb-1">10K+</div>
                <div className="text-sm text-[#f0f4f8]/70">Cozy Nights</div>
              </div>

              <div className="absolute -bottom-6 -right-6 bg-[#1a2332] rounded-2xl p-6 border border-[#b8a9ff]/30 shadow-xl float-animation" style={{ animationDelay: '1s' }}>
                <div className="text-3xl font-bold text-[#b8a9ff] mb-1">∞</div>
                <div className="text-sm text-[#f0f4f8]/70">Comfort Level</div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-1/2 -left-12 w-24 h-24 bg-[#b8a9ff] rounded-full blur-2xl opacity-30 animate-pulse" />
              <div className="absolute bottom-1/4 -right-12 w-32 h-32 bg-[#001f54] rounded-full blur-2xl opacity-40 animate-pulse" style={{ animationDelay: '2s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
