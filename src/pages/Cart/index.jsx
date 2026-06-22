import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { ScrollReveal } from '../../components/common/ScrollReveal';
import { useStore } from '../../contexts/StoreContext';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useStore();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-bg-main">
        <ScrollReveal>
          <div className="text-center">
            <ShoppingBag className="w-32 h-32 text-gray-300 mx-auto mb-8" />
            <h2 className="text-4xl font-bold text-text-primary mb-4">Your cart is empty</h2>
            <p className="text-text-secondary text-xl mb-10">Looks like you haven't added anything yet</p>
            <Button onClick={() => navigate('/products')}>Continue Shopping</Button>
          </div>
        </ScrollReveal>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-bg-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h1 className="text-5xl font-bold text-text-primary mb-16">Shopping Cart</h1>
        </ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item, index) => {
              const discountedPrice = item.discount > 0
                ? (item.price * (1 - item.discount / 100)).toFixed(2)
                : item.price.toFixed(2);

              return (
                <ScrollReveal key={item.id} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-bg-card rounded-[24px] shadow-sm hover:shadow-xl transition-all duration-300 p-8 flex flex-col sm:flex-row gap-8"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full sm:w-40 h-40 object-cover rounded-[20px]"
                      onClick={() => navigate(`/product/${item.slug}`)}
                    />
                    <div className="flex-1">
                      <Link
                        to={`/product/${item.slug}`}
                        className="text-2xl font-bold text-text-primary hover:text-accent transition-colors"
                      >
                        {item.title}
                      </Link>
                      <p className="text-text-secondary text-sm mb-6">{item.category}</p>
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-10 h-10 border border-border rounded-xl flex items-center justify-center hover:bg-border transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-xl font-bold text-text-primary w-10 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-10 h-10 border border-border rounded-xl flex items-center justify-center hover:bg-border transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-text-primary">
                            ${(discountedPrice * item.quantity).toFixed(2)}
                          </p>
                          {item.discount > 0 && (
                            <p className="text-text-secondary text-sm line-through">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-6 h-6" />
                    </button>
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="lg:col-span-1">
            <ScrollReveal delay={0.2}>
              <div className="bg-bg-card rounded-[24px] shadow-sm p-10 sticky top-32">
                <h2 className="text-2xl font-bold text-text-primary mb-8">Order Summary</h2>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-text-secondary text-lg">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-text-secondary text-lg">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="border-t border-border pt-4 flex justify-between font-bold text-text-primary text-2xl">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
                <div className="mb-8">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent mb-3"
                  />
                  <Button variant="outline" className="w-full">Apply Coupon</Button>
                </div>
                <Button className="w-full" onClick={() => navigate('/checkout')}>
                  Proceed to Checkout
                </Button>
                <Button variant="outline" className="w-full mt-4" onClick={() => navigate('/products')}>
                  Continue Shopping
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
};
