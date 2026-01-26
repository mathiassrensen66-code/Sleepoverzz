import TopBanner from './TopBanner';
import Navigation from './Navigation';
import HeroSection from './HeroSection';
import ProductGrid from './ProductGrid';
import StorySection from './StorySection';
import ReviewsSection from './ReviewsSection';
import FAQSection from './FAQSection';
import CTASection from './CTASection';
import Footer from './Footer';
import { Toaster } from '@/components/ui/toaster';

function Home() {
  return (
    <div className="w-full min-h-screen bg-[#0a1128]">
      <TopBanner />
      <Navigation />
      <HeroSection />
      <ProductGrid />
      <StorySection />
      <ReviewsSection />
      <FAQSection />
      <CTASection />
      <Footer />
      <Toaster />
    </div>
  );
}

export default Home;
