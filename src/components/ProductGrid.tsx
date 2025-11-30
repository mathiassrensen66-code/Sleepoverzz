import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  color: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Midnight Dreams Hoodie',
    description: 'Ultra-soft oversized hoodie in deep navy',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80',
    color: '#001f54',
  },
  {
    id: 2,
    name: 'Starlight Comfort Hoodie',
    description: 'Cozy oversized fit with celestial vibes',
    price: 84.99,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80',
    color: '#1a2332',
  },
  {
    id: 3,
    name: 'Cloud Nine Hoodie',
    description: 'Plush oversized hoodie in soft white',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80',
    color: '#f0f4f8',
  },
  {
    id: 4,
    name: 'Twilight Purple Hoodie',
    description: 'Dreamy purple oversized comfort',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',
    color: '#b8a9ff',
  },
  {
    id: 5,
    name: 'Cosmic Black Hoodie',
    description: 'Sleek oversized hoodie for night owls',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80',
    color: '#000000',
  },
  {
    id: 6,
    name: 'Aurora Blanket Hoodie',
    description: 'Extra oversized wearable blanket',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80',
    color: '#0a1128',
  },
];

export default function ProductGrid() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const { toast } = useToast();

  const handleAddToCart = (product: Product) => {
    toast({
      title: 'Added to Cart',
      description: `${product.name} has been added to your cart.`,
    });
  };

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
            Cozy Collection
          </h2>
          <p className="text-lg sm:text-xl text-[#b8a9ff] max-w-2xl mx-auto">
            Discover our range of oversized hoodies designed for ultimate comfort
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-[#1a2332] rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#b8a9ff]/20 hover:-translate-y-2"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a2332] via-transparent to-transparent opacity-60" />
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#f0f4f8] mb-2">
                  {product.name}
                </h3>
                <p className="text-[#f0f4f8]/70 mb-4">{product.description}</p>

                {/* Price and Add to Cart - Visible on Hover */}
                <div
                  className={`transition-all duration-300 ${
                    hoveredProduct === product.id
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#b8a9ff]">
                      ${product.price}
                    </span>
                    <Button
                      onClick={() => handleAddToCart(product)}
                      className="bg-[#b8a9ff] text-[#0a1128] hover:bg-[#d4c9ff] rounded-full px-6 py-2 font-semibold transition-all duration-200 shadow-lg"
                    >
                      <ShoppingCart className="mr-2" size={18} />
                      Add to Cart
                    </Button>
                  </div>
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
    </section>
  );
}
