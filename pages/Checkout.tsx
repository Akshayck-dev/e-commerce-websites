import React from 'react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import { Check, Lock } from 'lucide-react';

const Checkout = () => {
  const { cart, cartTotal } = useShop();
  const shipping = 10.00;
  const taxes = cartTotal * 0.08;
  const total = cartTotal + shipping + taxes;

  return (
    <div className="min-h-screen bg-background text-white pt-10 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Form Area */}
          <div className="lg:col-span-2 space-y-8">
             
             {/* Progress */}
             <div className="flex text-sm text-gray-500 mb-8 space-x-2">
                 <span className="text-primary font-medium">Shipping</span>
                 <span>/</span>
                 <span className="text-white font-medium">Payment</span>
                 <span>/</span>
                 <span>Review</span>
             </div>

             <div className="bg-surface p-8 rounded-3xl border border-white/5 shadow-2xl">
                 <h2 className="text-2xl font-bold mb-8">Payment Information</h2>

                 {/* Payment Methods */}
                 <div className="grid grid-cols-2 gap-4 mb-8">
                     <button className="py-3 rounded-xl border border-primary bg-primary/10 text-primary font-medium">Credit Card</button>
                     <button className="py-3 rounded-xl border border-white/10 bg-transparent text-gray-400 hover:bg-white/5">PayPal</button>
                 </div>

                 <form className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm text-gray-400">Cardholder Name</label>
                        <input type="text" placeholder="John Doe" className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm text-gray-400">Card Number</label>
                        <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400">Expiration Date</label>
                            <input type="text" placeholder="MM / YY" className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400">CVV</label>
                            <input type="text" placeholder="123" className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
                        </div>
                    </div>
                 </form>

                 <div className="mt-10">
                     <h3 className="font-bold mb-4">Billing Address</h3>
                     <div className="flex items-center gap-3 bg-background p-4 rounded-xl border border-white/10">
                         <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                             <Check size={14} className="text-white" />
                         </div>
                         <span className="text-sm text-gray-300">My billing address is the same as my shipping address.</span>
                     </div>
                 </div>

                 <div className="mt-8 flex justify-between items-center">
                     <Link to="/" className="text-primary hover:text-white transition-colors">Back to Shipping</Link>
                     <button className="bg-primary hover:bg-purple-600 text-white px-8 py-3 rounded-xl font-bold shadow-[0_0_20px_rgba(217,70,239,0.3)] transition-all">
                         Continue to Review
                     </button>
                 </div>
             </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
              <div className="bg-surface p-6 rounded-3xl border border-white/5 sticky top-24">
                  <h3 className="text-xl font-bold mb-6">Order Summary</h3>
                  
                  <div className="space-y-4 mb-6">
                      {cart.map(item => (
                          <div key={item.id} className="flex justify-between text-sm">
                              <span className="text-gray-400">{item.name} (x{item.quantity})</span>
                              <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                      ))}
                  </div>

                  <div className="border-t border-white/10 pt-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                          <span className="text-gray-400">Subtotal</span>
                          <span className="font-medium">${cartTotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                          <span className="text-gray-400">Shipping</span>
                          <span className="font-medium">${shipping.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                          <span className="text-gray-400">Taxes</span>
                          <span className="font-medium">${taxes.toFixed(2)}</span>
                      </div>
                  </div>

                  <div className="border-t border-white/10 pt-4 mt-4 flex justify-between items-center">
                      <span className="text-lg font-bold">Total</span>
                      <span className="text-xl font-bold text-white">${total.toFixed(2)}</span>
                  </div>

                  <div className="mt-8 flex items-center justify-center gap-2 text-gray-500 text-xs">
                      <Lock size={12} />
                      Secure SSL Checkout
                  </div>
              </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;