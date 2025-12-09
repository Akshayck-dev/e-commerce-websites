import React from 'react';
import { Plus, Star } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useShop();

  return (
    <div className="group relative bg-surface rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(217,70,239,0.15)] flex flex-col h-full">
      <Link to={`/product/${product.id}`} className="block relative aspect-[4/5] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 duration-500"></div>
        <img 
          src={product.image} 
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full flex items-center gap-1">
             <Star size={12} className="fill-primary text-primary" />
             <span className="text-xs font-semibold text-white">{product.rating}</span>
        </div>
      </Link>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-2 text-[10px] text-primary font-bold uppercase tracking-widest">{product.category}</div>
        <Link to={`/product/${product.id}`} className="block mb-2">
            <h3 className="font-bold text-white text-lg leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
        </Link>
        <p className="text-gray-500 text-xs line-clamp-2 mb-4 flex-1">{product.description}</p>
        
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <span className="text-xl font-bold text-white">${product.price}</span>
          <button 
            onClick={(e) => {
                e.preventDefault();
                addToCart(product);
            }}
            className="p-2.5 bg-white/5 hover:bg-primary text-white rounded-full transition-all hover:scale-110 active:scale-95 border border-white/10 hover:border-primary"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;