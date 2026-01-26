import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import LanguageSwitcher from './LanguageSwitcher';
import { BANNER_HEIGHT } from './TopBanner';

export default function Navigation() {
  const { t } = useI18n();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a1128] shadow-lg'
          : 'bg-[#0a1128]/60 backdrop-blur-sm'
      }`}
      style={{ top: BANNER_HEIGHT }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-[#b8a9ff]/50 focus:ring-offset-2 focus:ring-offset-[#0a1128] rounded font-bold text-xl text-[#f0f4f8] hover:text-[#b8a9ff] transition-colors"
            aria-label="SleepoverZz – til forsiden"
          >
            Sleepover<span className="text-[#b8a9ff]">Zz</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-[#f0f4f8] hover:text-[#b8a9ff] transition-colors duration-200"
            >
              {t('nav.home')}
            </button>
            <button
              onClick={() => scrollToSection('products')}
              className="text-[#f0f4f8] hover:text-[#b8a9ff] transition-colors duration-200"
            >
              {t('nav.products')}
            </button>
            <button
              onClick={() => scrollToSection('faq-section')}
              className="text-[#f0f4f8] hover:text-[#b8a9ff] transition-colors duration-200"
            >
              {t('nav.faq')}
            </button>
            <LanguageSwitcher />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#f0f4f8] hover:text-[#b8a9ff] transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0a1128] border-t border-[#1a2332]">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <button
              onClick={() => scrollToSection('hero')}
              className="block w-full text-left text-[#f0f4f8] hover:text-[#b8a9ff] py-2 transition-colors"
            >
              {t('nav.home')}
            </button>
            <button
              onClick={() => scrollToSection('products')}
              className="block w-full text-left text-[#f0f4f8] hover:text-[#b8a9ff] py-2 transition-colors"
            >
              {t('nav.products')}
            </button>
            <button
              onClick={() => scrollToSection('faq-section')}
              className="block w-full text-left text-[#f0f4f8] hover:text-[#b8a9ff] py-2 transition-colors"
            >
              {t('nav.faq')}
            </button>
            <div className="py-2">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
