import Navigation from './Navigation';
import HeroSection from './HeroSection';
import FeaturesSection from './FeaturesSection';
import ProductGrid from './ProductGrid';
import StorySection from './StorySection';
import ReviewsSection from './ReviewsSection';
import CTASection from './CTASection';
import Footer from './Footer';
import { Toaster } from '@/components/ui/toaster';

function Home() {
  return (
    <div className="w-full min-h-screen bg-[#0a1128]">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <ProductGrid />
      <StorySection />
      <ReviewsSection />
      <CTASection />
      <Footer />
      <Toaster />
    </div>
  );
}

export default Home;
