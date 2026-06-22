import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, CreditCard, MapPin, Truck } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { ScrollReveal } from '../../components/common/ScrollReveal';
import { useStore } from '../../contexts/StoreContext';

export const Checkout = () => {
  const { cart, cartTotal, clearCart } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else {
      clearCart();
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-bg-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h1 className="text-5xl font-bold text-text-primary mb-16">Checkout</h1>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex items-center justify-center gap-4 mb-16">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg ${
                    s <= step ? 'bg-accent text-white' : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {s < step ? <Check className="w-7 h-7" /> : s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-24 h-1 mx-4 ${s < step ? 'bg-accent' : 'bg-gray-200'}`}
                  />
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <ScrollReveal>
                  <div className="bg-bg-card rounded-[24px] shadow-sm p-10">
                    <h2 className="text-3xl font-bold text-text-primary mb-8 flex items-center gap-3">
                      <MapPin className="w-8 h-8 text-accent" />
                      Shipping Address
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">First Name</label>
                        <input
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">Last Name</label>
                        <input
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-text-secondary mb-2">Email</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-text-secondary mb-2">Address</label>
                        <input
                          type="text"
                          required
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">City</label>
                        <input
                          type="text"
                          required
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">ZIP Code</label>
                        <input
                          type="text"
                          required
                          value={formData.zipCode}
                          onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                          className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-text-secondary mb-2">Country</label>
                        <input
                          type="text"
                          required
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                    </div>
                    <div className="mt-10">
                      <Button type="submit" className="w-full md:w-auto">
                        Continue to Payment
                      </Button>
                    </div>
                  </div>
                </ScrollReveal>
              )}

              {step === 2 && (
                <ScrollReveal>
                  <div className="bg-bg-card rounded-[24px] shadow-sm p-10">
                    <h2 className="text-3xl font-bold text-text-primary mb-8 flex items-center gap-3">
                      <CreditCard className="w-8 h-8 text-accent" />
                      Payment Method
                    </h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">Card Number</label>
                        <input
                          type="text"
                          required
                          value={formData.cardNumber}
                          onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">Cardholder Name</label>
                        <input
                          type="text"
                          required
                          value={formData.cardName}
                          onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                          className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-text-secondary mb-2">Expiry Date</label>
                          <input
                            type="text"
                            required
                            value={formData.expiryDate}
                            onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                            placeholder="MM/YY"
                            className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-text-secondary mb-2">CVV</label>
                          <input
                            type="text"
                            required
                            value={formData.cvv}
                            onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                            placeholder="123"
                            className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4 mt-10">
                      <Button type="button" variant="outline" onClick={() => setStep(1)}>
                        Back
                      </Button>
                      <Button type="submit">
                        Place Order
                      </Button>
                    </div>
                  </div>
                </ScrollReveal>
              )}

              {step === 3 && (
                <ScrollReveal>
                  <div className="bg-bg-card rounded-[24px] shadow-sm p-16 text-center">
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                      <Check className="w-12 h-12 text-green-600" />
                    </div>
                    <h2 className="text-4xl font-bold text-text-primary mb-6">Order Placed Successfully!</h2>
                    <p className="text-text-secondary text-xl mb-12">
                      Thank you for your purchase. We'll send you a confirmation email shortly.
                    </p>
                    <div className="bg-bg-alt rounded-[20px] p-8 mb-12">
                      <div className="flex items-center justify-center gap-3 mb-4">
                        <Truck className="w-8 h-8 text-accent" />
                        <span className="text-lg font-medium text-text-primary">Estimated Delivery: 3-5 Business Days</span>
                      </div>
                    </div>
                    <Button type="button" onClick={() => navigate('/')}>
                      Continue Shopping
                    </Button>
                  </div>
                </ScrollReveal>
              )}
            </form>
          </div>

          {step < 3 && (
            <div className="lg:col-span-1">
              <ScrollReveal delay={0.2}>
                <div className="bg-bg-card rounded-[24px] shadow-sm p-10 sticky top-32">
                  <h2 className="text-2xl font-bold text-text-primary mb-8">Order Summary</h2>
                  <div className="space-y-6 mb-8">
                    {cart.map((item) => {
                      const discountedPrice = item.discount > 0
                        ? (item.price * (1 - item.discount / 100)).toFixed(2)
                        : item.price.toFixed(2);
                      return (
                        <div key={item.id} className="flex gap-4">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-20 h-20 object-cover rounded-[12px]"
                          />
                          <div className="flex-1">
                            <p className="font-semibold text-text-primary">{item.title}</p>
                            <p className="text-text-secondary text-sm">Qty: {item.quantity}</p>
                          </div>
                          <p className="font-bold text-text-primary">
                            ${(discountedPrice * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                  <div className="border-t border-border pt-6 space-y-4">
                    <div className="flex justify-between text-text-secondary text-lg">
                      <span>Subtotal</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-text-secondary text-lg">
                      <span>Shipping</span>
                      <span>Free</span>
                    </div>
                    <div className="flex justify-between font-bold text-text-primary text-2xl pt-4 border-t border-border">
                      <span>Total</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
