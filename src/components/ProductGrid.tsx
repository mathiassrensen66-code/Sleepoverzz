import { useState, useEffect } from 'react';
import { Eye, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';

interface Product {
  id: number;
  nameKey: string;
  descriptionKey: string;
  price: number;
  image: string;
  color: string;
  sizes?: string[];
  gallery?: string[];
}

const products: Product[] = [
  {
    id: 1,
    nameKey: 'products.midnightDreams.name',
    descriptionKey: 'products.midnightDreams.description',
    price: 399,
    image: '/dogsfront.avif',
    color: '#001f54',
    gallery: ['/dogsfront.avif', '/dogsback.jpg'],
  },
  {
    id: 2,
    nameKey: 'products.starlightComfort.name',
    descriptionKey: 'products.starlightComfort.description',
    price: 399,
    image: '/strawfront.avif',
    color: '#1a2332',
    gallery: ['/strawfront.avif', '/strawback.jpg'],
  },
  {
    id: 3,
    nameKey: 'products.cloudNine.name',
    descriptionKey: 'products.cloudNine.description',
    price: 399,
    image: '/pinkfront.jpg',
    color: '#f0f4f8',
    gallery: ['/pinkfront.jpg', '/pinkback.jpg'],
  },
  {
    id: 4,
    nameKey: 'products.twilightPurple.name',
    descriptionKey: 'products.twilightPurple.description',
    price: 399,
    image: '/christmasfront.jpg',
    color: '#b8a9ff',
    gallery: ['/christmasfront.jpg', '/christmasback.jpg'],
  },
  {
    id: 5,
    nameKey: 'products.christmas2.name',
    descriptionKey: 'products.christmas2.description',
    price: 399,
    image: '/christmas2front.jpg',
    color: '#b8a9ff',
    gallery: ['/christmas2front.jpg', '/christmasback2.jpg'],
  },
  {
    id: 6,
    nameKey: 'products.cosmicBlack.name',
    descriptionKey: 'products.cosmicBlack.description',
    price: 450,
    image: '/star3.webp',
    color: '#000000',
    gallery: ['/star3.webp', '/star1.jpg', '/star2.jpg', '/star4.webp', '/star5.webp', '/star6.webp'],
  },
];

export default function ProductGrid() {
  const { t } = useI18n();
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const [productImageIndex, setProductImageIndex] = useState<Record<number, number>>({});
  const [lightboxProduct, setLightboxProduct] = useState<Product | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Reset to first image (front) when hover ends
  const handleMouseLeave = (productId: number) => {
    setHoveredProduct(null);
    setProductImageIndex((prev) => ({ ...prev, [productId]: 0 }));
  };

  // Auto-rotate gallery images on hover
  useEffect(() => {
    const interval = setInterval(() => {
      products.forEach((product) => {
        if (product.gallery && hoveredProduct === product.id) {
          const currentIndex = productImageIndex[product.id] || 0;
          const nextIndex = (currentIndex + 1) % product.gallery.length;
          setProductImageIndex((prev) => ({ ...prev, [product.id]: nextIndex }));
        }
      });
    }, 2000); // Change image every 2 seconds

    return () => clearInterval(interval);
  }, [hoveredProduct, productImageIndex]);

  return (
    <section
      id="products"
      className="relative py-20 px-4 sm:px-6 lg:px-8"
      style={{
        background: 'linear-gradient(to bottom, #000000 0%, #0a1128 50%, #001f54 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#f0f4f8] mb-4">
            {t('products.title')}
          </h2>
          <p className="text-lg sm:text-xl text-[#b8a9ff]/80 max-w-2xl mx-auto">
            {t('products.description')}
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-[#1a2332] rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#b8a9ff]/20 hover:-translate-y-2"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => handleMouseLeave(product.id)}
            >
              {/* Product Image */}
              <div className="relative h-96 overflow-hidden bg-white">
                {product.gallery ? (
                  <div className="relative w-full h-full">
                    <img
                      src={product.gallery[productImageIndex[product.id] || 0]}
                      alt={t(product.nameKey)}
                      className="w-full h-full object-cover transition-opacity duration-500"
                    />
                    
                    {/* Navigation Arrows */}
                    {product.gallery.length > 1 && (
                      <>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const currentIndex = productImageIndex[product.id] || 0;
                            const prevIndex = (currentIndex - 1 + product.gallery!.length) % product.gallery!.length;
                            setProductImageIndex({ ...productImageIndex, [product.id]: prevIndex });
                          }}
                          className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#1a2332]/90 hover:bg-[#1a2332] text-[#f0f4f8] rounded-full p-2 transition-all duration-200 z-10 shadow-lg opacity-0 group-hover:opacity-100 hover:scale-110"
                          aria-label="Forrige billede"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const currentIndex = productImageIndex[product.id] || 0;
                            const nextIndex = (currentIndex + 1) % product.gallery!.length;
                            setProductImageIndex({ ...productImageIndex, [product.id]: nextIndex });
                          }}
                          className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#1a2332]/90 hover:bg-[#1a2332] text-[#f0f4f8] rounded-full p-2 transition-all duration-200 z-10 shadow-lg opacity-0 group-hover:opacity-100 hover:scale-110"
                          aria-label="Næste billede"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </>
                    )}
                    
                    {/* Gallery Navigation Dots */}
                    {product.gallery.length > 1 && (
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {product.gallery.map((img, imgIndex) => (
                          <button
                            key={imgIndex}
                            onClick={(e) => {
                              e.stopPropagation();
                              setProductImageIndex({ ...productImageIndex, [product.id]: imgIndex });
                            }}
                            className={`w-2 h-2 rounded-full transition-all duration-200 ${
                              (productImageIndex[product.id] || 0) === imgIndex
                                ? 'bg-[#b8a9ff] w-6'
                                : 'bg-[#b8a9ff]/40 hover:bg-[#b8a9ff]/70'
                            }`}
                            aria-label={`View image ${imgIndex + 1}`}
                          />
                        ))}
                      </div>
                    )}
                    {/* Image count badge */}
                    {hoveredProduct === product.id && product.gallery && product.gallery.length > 1 && (
                      <div className="absolute top-4 left-4 bg-[#1a2332]/90 backdrop-blur-sm text-[#f0f4f8] px-3 py-1.5 rounded-lg text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                        {product.gallery.length} billeder
                      </div>
                    )}
                  </div>
                ) : (
                  <img
                    src={product.image}
                    alt={t(product.nameKey)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                
                {/* Quick Actions - Visible on Hover */}
                <div
                  className={`absolute top-4 right-4 flex gap-2 transition-all duration-300 ${
                    hoveredProduct === product.id
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxProduct(product);
                      setLightboxIndex(product.gallery ? (productImageIndex[product.id] ?? 0) : 0);
                    }}
                    className="bg-white/95 hover:bg-white text-[#0a1128] p-2.5 rounded-full transition-all duration-200 shadow-lg hover:scale-110"
                    title="Quick View"
                  >
                    <Eye size={18} />
                  </button>
                </div>

              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#f0f4f8] mb-2">
                  {t(product.nameKey)}
                </h3>
                <p className="text-[#f0f4f8]/70 mb-4 text-sm">{t(product.descriptionKey)}</p>

                {/* Price */}
                <div>
                  <span className="text-2xl font-bold text-[#b8a9ff]">
                    {product.price},- DKK
                  </span>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div
                className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
                  hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  boxShadow: 'inset 0 0 60px rgba(184, 169, 255, 0.2)',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Shadowbox / Lightbox */}
      <Dialog open={!!lightboxProduct} onOpenChange={(open) => !open && setLightboxProduct(null)}>
        <DialogContent
          className="max-w-5xl w-[95vw] max-h-[90vh] p-0 gap-0 border-0 bg-[#0a1128] overflow-hidden [&>button]:hidden"
          aria-describedby={undefined}
        >
          {lightboxProduct && (() => {
            const images = lightboxProduct.gallery ?? [lightboxProduct.image];
            const idx = Math.min(lightboxIndex, images.length - 1);
            const prev = () => setLightboxIndex((i) => (i - 1 + images.length) % images.length);
            const next = () => setLightboxIndex((i) => (i + 1) % images.length);
            return (
              <div className="relative flex flex-col">
                <DialogTitle className="sr-only">
                  {t(lightboxProduct.nameKey)} – {idx + 1} / {images.length}
                </DialogTitle>
                <div className="relative flex items-center justify-center bg-[#1a2332] min-h-[60vh] max-h-[85vh]">
                  <img
                    src={images[idx]}
                    alt={`${t(lightboxProduct.nameKey)} – ${idx + 1}`}
                    className="max-w-full max-h-[85vh] w-auto h-auto object-contain"
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={prev}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#1a2332]/90 hover:bg-[#1a2332] text-[#f0f4f8] rounded-full p-3 transition-all shadow-lg hover:scale-110 z-10"
                        aria-label="Forrige billede"
                      >
                        <ChevronLeft size={24} />
                      </button>
                      <button
                        onClick={next}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#1a2332]/90 hover:bg-[#1a2332] text-[#f0f4f8] rounded-full p-3 transition-all shadow-lg hover:scale-110 z-10"
                        aria-label="Næste billede"
                      >
                        <ChevronRight size={24} />
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => setLightboxProduct(null)}
                    className="absolute top-4 right-4 bg-[#1a2332]/90 hover:bg-[#1a2332] text-[#f0f4f8] rounded-full p-2.5 transition-all shadow-lg hover:scale-110 z-10"
                    aria-label="Luk"
                  >
                    <X size={22} />
                  </button>
                </div>
                <div className="flex items-center justify-between px-6 py-4 bg-[#0a1128] border-t border-[#1a2332]">
                  <p className="text-[#f0f4f8] font-medium">{t(lightboxProduct.nameKey)}</p>
                  {images.length > 1 && (
                    <p className="text-[#b8a9ff]/80 text-sm">
                      {idx + 1} / {images.length}
                    </p>
                  )}
                </div>
              </div>
            );
          })()}
        </DialogContent>
      </Dialog>
    </section>
  );
}
