import React, { useState, useMemo, useEffect } from 'react';
import { CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import { Sparkles } from 'lucide-react';
import { getProducts } from '../services/productService';
import { Product } from '../types';

const ProductSkeleton = () => (
  <div className="bg-surface rounded-2xl overflow-hidden border border-white/5 h-full flex flex-col animate-pulse">
    <div className="aspect-[4/5] bg-white/5" />
    <div className="p-5 flex-1 flex flex-col space-y-3">
      <div className="h-3 w-20 bg-white/10 rounded-full" />
      <div className="h-6 w-3/4 bg-white/10 rounded-md" />
      <div className="h-10 w-full bg-white/5 rounded-md mt-auto" />
      <div className="flex justify-between items-center pt-4 border-t border-white/5">
        <div className="h-6 w-16 bg-white/10 rounded-md" />
        <div className="h-10 w-10 bg-white/10 rounded-full" />
      </div>
    </div>
  </div>
);

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return selectedCategory === 'All' 
      ? products 
      : products.filter(p => p.category === selectedCategory);
  }, [selectedCategory, products]);

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary selection:text-white">
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0 bg-hero-glow opacity-30"></div>
        <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6">
             <Sparkles size={14} className="text-primary" />
             <span className="text-xs uppercase tracking-widest text-gray-300 font-semibold">New Collection Drop</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
            The Vision Behind <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-cyan-500 drop-shadow-[0_0_15px_rgba(217,70,239,0.5)]">Stellar</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Revolutionizing the industry with cutting-edge design and unparalleled quality. We are not just a brand; we are the future of digital craftsmanship.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <button className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-purple-600 transition-all shadow-[0_0_20px_rgba(217,70,239,0.4)] hover:shadow-[0_0_30px_rgba(217,70,239,0.6)]">
               Shop Our Collection
             </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Featured Collection</h2>
              <p className="text-gray-400">Curated gear for the next generation.</p>
            </div>
            
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all border ${
                    selectedCategory === cat 
                      ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]' 
                      : 'bg-transparent text-gray-400 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading ? (
            // Skeleton Loaders
            Array.from({ length: 4 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))
          ) : (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>

        {/* Empty State */}
        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-3xl">
            <p className="text-gray-500 text-lg">No products found in this category.</p>
          </div>
        )}

        {/* Newsletter / Story Section */}
        <div className="mt-32 relative rounded-3xl overflow-hidden border border-white/10 bg-surface">
             <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-blue-500/10"></div>
             <div className="relative z-10 p-8 md:p-20 text-center">
                 <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Join the Future?</h2>
                 <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
                     Explore our collection of groundbreaking products and become part of a community that's shaping the future of digital creation.
                 </p>
                 <button className="bg-white text-black px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform">
                     Get Started
                 </button>
             </div>
        </div>

      </main>
    </div>
  );
};

export default Home;
