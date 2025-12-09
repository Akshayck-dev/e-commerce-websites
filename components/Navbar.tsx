import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, User, Hexagon } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import { STORE_NAME } from '../constants';

const Navbar = () => {
  const { toggleCart, cartCount } = useShop();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
             <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 -ml-2 text-gray-400">
               {isMobileMenuOpen ? <X size={24}/> : <Menu size={24} />}
             </button>
             <Link to="/" className="flex items-center gap-2 group">
               <div className="relative">
                 <Hexagon className="text-primary fill-primary/20 group-hover:rotate-90 transition-transform duration-500" size={32} strokeWidth={1.5} />
                 <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                 </div>
               </div>
               <span className="text-2xl font-bold text-white tracking-tight">
                 {STORE_NAME}
               </span>
             </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            <Link to="/" className="text-gray-300 hover:text-white font-medium transition-colors hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Shop</Link>
            <a href="#" className="text-gray-300 hover:text-white font-medium transition-colors hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Collections</a>
            <a href="#" className="text-gray-300 hover:text-white font-medium transition-colors hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">About</a>
            <a href="#" className="text-gray-300 hover:text-white font-medium transition-colors hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Journal</a>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-white transition-colors hidden sm:block">
              <Search size={22} strokeWidth={1.5} />
            </button>
            <button className="p-2 text-gray-400 hover:text-white transition-colors hidden sm:block">
              <User size={22} strokeWidth={1.5} />
            </button>
            <button 
              onClick={toggleCart}
              className="p-2 text-gray-400 hover:text-white transition-colors relative"
            >
              <ShoppingBag size={22} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 -mr-1 -mt-1 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border border-background shadow-[0_0_10px_#d946ef]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-surface border-t border-white/10 absolute w-full px-4 py-4 shadow-2xl flex flex-col space-y-4">
           <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-white font-medium">Shop</Link>
           <a href="#" className="text-gray-400 font-medium">Collections</a>
           <a href="#" className="text-gray-400 font-medium">About</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;