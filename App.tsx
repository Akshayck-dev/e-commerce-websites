import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import CartSidebar from './components/CartSidebar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import AIChat from './components/AIChat';
import { STORE_NAME } from './constants';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isProductPage = location.pathname.includes('/product/');
  const isCheckout = location.pathname.includes('/checkout');

  return (
    <>
      <Navbar />
      <CartSidebar />
      {children}
      {!isProductPage && !isCheckout && <AIChat />}
      
      {/* Footer */}
      <footer className="bg-surface border-t border-white/10 py-16 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
                <h3 className="text-2xl font-bold text-white mb-6">{STORE_NAME}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  We curate the future. Discover apparel and technology that pushes the boundaries of possibility.
                </p>
            </div>
            <div>
                <h4 className="font-bold text-white mb-6 tracking-wide uppercase text-xs">Shop</h4>
                <ul className="space-y-3 text-sm text-gray-500">
                    <li><a href="#" className="hover:text-primary transition-colors">New Arrivals</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Best Sellers</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Apparel</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Gadgets</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold text-white mb-6 tracking-wide uppercase text-xs">Support</h4>
                <ul className="space-y-3 text-sm text-gray-500">
                    <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Returns</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Shipping</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold text-white mb-6 tracking-wide uppercase text-xs">Legal</h4>
                <ul className="space-y-3 text-sm text-gray-500">
                    <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                </ul>
            </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-white/5 text-center text-xs text-gray-600">
            © {new Date().getFullYear()} {STORE_NAME}. Built for the future.
        </div>
      </footer>
    </>
  );
};

const App = () => {
  return (
    <ShopProvider>
      <Router>
        <ScrollToTop />
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </MainLayout>
      </Router>
    </ShopProvider>
  );
};

export default App;