import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a1128] shadow-lg'
          : 'bg-[#0a1128]/60 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-[#f0f4f8] tracking-wide">
              SleepoverZz
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-[#f0f4f8] hover:text-[#b8a9ff] transition-colors duration-200"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('products')}
              className="text-[#f0f4f8] hover:text-[#b8a9ff] transition-colors duration-200"
            >
              Products
            </button>
            <button
              onClick={() => scrollToSection('cta')}
              className="text-[#f0f4f8] hover:text-[#b8a9ff] transition-colors duration-200"
            >
              Shop
            </button>
            <button className="bg-[#b8a9ff] text-[#0a1128] px-6 py-2 rounded-full font-semibold hover:bg-[#d4c9ff] transition-all duration-200 shadow-lg">
              Cart (0)
            </button>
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
              Home
            </button>
            <button
              onClick={() => scrollToSection('products')}
              className="block w-full text-left text-[#f0f4f8] hover:text-[#b8a9ff] py-2 transition-colors"
            >
              Products
            </button>
            <button
              onClick={() => scrollToSection('cta')}
              className="block w-full text-left text-[#f0f4f8] hover:text-[#b8a9ff] py-2 transition-colors"
            >
              Shop
            </button>
            <button className="w-full bg-[#b8a9ff] text-[#0a1128] px-6 py-2 rounded-full font-semibold hover:bg-[#d4c9ff] transition-all duration-200 shadow-lg">
              Cart (0)
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
