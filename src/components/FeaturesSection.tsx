import { Moon, Cloud, Sparkles, Heart, Shield, Zap } from 'lucide-react';

const features = [
  {
    icon: Moon,
    title: 'Night Mode Fabric',
    description: 'Temperature-regulating material that keeps you cozy all night long',
    color: '#b8a9ff',
  },
  {
    icon: Cloud,
    title: 'Cloud-Soft Interior',
    description: 'Brushed fleece lining that feels like sleeping on clouds',
    color: '#d4c9ff',
  },
  {
    icon: Sparkles,
    title: 'Dream Pockets',
    description: 'Oversized kangaroo pockets perfect for snacks, phones, or just warming your hands',
    color: '#b8a9ff',
  },
  {
    icon: Heart,
    title: 'Self-Care Design',
    description: 'Crafted with mental wellness in mind - comfort is self-care',
    color: '#d4c9ff',
  },
  {
    icon: Shield,
    title: 'Lifetime Cozy',
    description: 'Premium quality that lasts through countless cozy nights',
    color: '#b8a9ff',
  },
  {
    icon: Zap,
    title: 'Instant Comfort',
    description: 'Feel the difference the moment you slip it on',
    color: '#d4c9ff',
  },
];

export default function FeaturesSection() {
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
              Why SleepoverZz
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#f0f4f8] mb-6">
            Engineered for <span className="text-[#b8a9ff]">Ultimate Comfort</span>
          </h2>
          <p className="text-lg sm:text-xl text-[#f0f4f8]/70 max-w-3xl mx-auto">
            Every detail is designed to wrap you in the perfect blend of style, comfort, and quality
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
                  {feature.title}
                </h3>
                <p className="text-[#f0f4f8]/70 leading-relaxed">
                  {feature.description}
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
