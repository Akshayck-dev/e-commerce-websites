import React, { useEffect, useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ArrowLeft, Star, Truck, ShieldCheck, RefreshCw, Minus, Plus, ShoppingBag, Share2, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import AIChat from '../components/AIChat';
import { getProductById } from '../services/productService';
import { Product } from '../types';

const DetailSkeleton = () => (
  <div className="animate-pulse">
    <div className="h-6 w-32 bg-white/10 rounded mb-8"></div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
      <div className="space-y-6">
        <div className="aspect-[4/5] bg-white/5 rounded-3xl border border-white/5"></div>
        <div className="grid grid-cols-4 gap-4">
          <div className="aspect-square bg-white/5 rounded-2xl"></div>
          <div className="aspect-square bg-white/5 rounded-2xl"></div>
          <div className="aspect-square bg-white/5 rounded-2xl"></div>
          <div className="aspect-square bg-white/5 rounded-2xl"></div>
        </div>
      </div>
      <div className="flex flex-col justify-center space-y-8">
        <div>
          <div className="h-6 w-24 bg-white/10 rounded-full mb-4"></div>
          <div className="h-12 w-3/4 bg-white/10 rounded mb-4"></div>
          <div className="h-6 w-48 bg-white/10 rounded"></div>
        </div>
        <div className="h-10 w-32 bg-white/10 rounded"></div>
        <div className="space-y-3">
          <div className="h-4 w-full bg-white/5 rounded"></div>
          <div className="h-4 w-full bg-white/5 rounded"></div>
          <div className="h-4 w-2/3 bg-white/5 rounded"></div>
        </div>
        <div className="flex gap-4">
           <div className="h-14 w-32 bg-white/10 rounded-full"></div>
           <div className="h-14 flex-1 bg-white/10 rounded-full"></div>
        </div>
        <div className="h-40 bg-white/5 rounded-2xl"></div>
      </div>
    </div>
  </div>
);

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useShop();
  
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Generate a set of images for the carousel
  const productImages = useMemo(() => {
    if (!product) return [];
    return [
        product.image,
        `https://picsum.photos/seed/${product.id}detail1/800/1000`,
        `https://picsum.photos/seed/${product.id}detail2/800/1000`,
        `https://picsum.photos/seed/${product.id}detail3/800/1000`
    ];
  }, [product]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProduct = async () => {
        setLoading(true);
        if (id) {
            try {
                const data = await getProductById(id);
                setProduct(data);
                setActiveImageIndex(0);
            } catch (error) {
                console.error("Failed to load product", error);
            }
        }
        setLoading(false);
    }
    fetchProduct();
  }, [id]);

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % productImages.length);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  if (loading) {
      return (
        <div className="min-h-screen pt-8 pb-16 bg-background text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <DetailSkeleton />
            </div>
        </div>
      )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-white">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <Link to="/" className="text-primary hover:underline">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-8 pb-16 bg-background text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb / Back */}
        <div className="flex justify-between items-center mb-8">
            <button 
            onClick={() => navigate(-1)} 
            className="flex items-center text-gray-400 hover:text-white transition-colors group text-sm font-medium"
            >
            <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to browsing
            </button>
            <div className="flex gap-4">
                <button className="p-2 rounded-full bg-surface hover:bg-white/10 transition-colors text-gray-400 hover:text-primary">
                    <Share2 size={20} />
                </button>
                <button className="p-2 rounded-full bg-surface hover:bg-white/10 transition-colors text-gray-400 hover:text-red-500">
                    <Heart size={20} />
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Image Carousel Section */}
          <div className="space-y-6">
             <div className="aspect-[4/5] bg-surface rounded-3xl overflow-hidden border border-white/5 relative group select-none">
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent z-10 pointer-events-none"></div>
                
                {/* Main Image */}
                <img 
                  src={productImages[activeImageIndex]} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-opacity duration-300"
                />

                {/* Navigation Arrows */}
                <button 
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:scale-110 active:scale-95"
                >
                  <ChevronLeft size={24} />
                </button>
                <button 
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:scale-110 active:scale-95"
                >
                  <ChevronRight size={24} />
                </button>

                {/* Counter Badge */}
                <div className="absolute bottom-6 right-6 z-20 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10">
                   {activeImageIndex + 1} / {productImages.length}
                </div>
             </div>

             {/* Thumbnails */}
             <div className="grid grid-cols-4 gap-4">
                {productImages.map((img, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setActiveImageIndex(idx)}
                      className={`aspect-square rounded-2xl bg-surface overflow-hidden cursor-pointer border transition-all relative group ${
                        activeImageIndex === idx 
                          ? 'border-primary ring-2 ring-primary/20 ring-offset-2 ring-offset-background' 
                          : 'border-white/5 hover:border-primary/50'
                      }`}
                    >
                        <div className={`absolute inset-0 bg-black/0 transition-colors ${activeImageIndex === idx ? 'bg-black/0' : 'group-hover:bg-black/0 bg-black/30'}`}></div>
                        <img 
                          src={img} 
                          alt={`View ${idx + 1}`} 
                          className="w-full h-full object-cover"
                        />
                    </button>
                ))}
             </div>
          </div>

          {/* Info Section */}
          <div className="flex flex-col justify-center">
            <div className="mb-4">
                <span className="text-primary text-sm font-bold uppercase tracking-widest border border-primary/20 px-3 py-1 rounded-full bg-primary/10">
                    {product.category}
                </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center gap-1">
                    <Star size={18} className="fill-primary text-primary" />
                    <span className="font-bold ml-1">{product.rating}</span>
                </div>
                <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                <span className="text-gray-400 text-sm">{product.reviews} verified reviews</span>
            </div>

            <div className="text-3xl font-bold text-white mb-8 flex items-baseline gap-2">
                ${product.price.toFixed(2)}
                <span className="text-sm text-gray-500 font-normal">USD</span>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-10 border-l-2 border-primary/50 pl-6">
                {product.description}
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <div className="flex items-center border border-white/20 rounded-full px-6 py-4 bg-surface w-fit">
                    <button className="text-gray-400 hover:text-white transition-colors"><Minus size={18}/></button>
                    <span className="w-12 text-center font-bold">1</span>
                    <button className="text-gray-400 hover:text-white transition-colors"><Plus size={18}/></button>
                </div>
                <button 
                  onClick={() => addToCart(product)}
                  className="flex-1 bg-primary text-white py-4 rounded-full font-bold hover:bg-purple-600 transition-all shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:shadow-[0_0_30px_rgba(217,70,239,0.5)] flex items-center justify-center gap-3 text-lg"
                >
                    <ShoppingBag size={22} />
                    Add to Cart
                </button>
            </div>

            {/* Features List */}
            <div className="bg-surface rounded-2xl p-8 border border-white/5">
                <h3 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Tech Specs</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {product.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-gray-300 text-sm">
                            <span className="w-2 h-2 bg-primary rounded-full mr-3 shadow-[0_0_8px_#d946ef]"></span>
                            {feature}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
                <div className="flex flex-col items-center text-center gap-2">
                    <Truck size={24} className="text-gray-400"/>
                    <span className="text-xs font-semibold text-gray-300">Free Shipping</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                    <ShieldCheck size={24} className="text-gray-400"/>
                    <span className="text-xs font-semibold text-gray-300">Secure Checkout</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                    <RefreshCw size={24} className="text-gray-400"/>
                    <span className="text-xs font-semibold text-gray-300">30-Day Returns</span>
                </div>
            </div>
          </div>
        </div>
      </div>

      <AIChat currentProduct={product} />
    </div>
  );
};

export default ProductDetail;