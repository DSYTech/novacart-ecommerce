import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { ProductCard } from '../../components/common/ProductCard';
import { ScrollReveal } from '../../components/common/ScrollReveal';
import { useStore } from '../../contexts/StoreContext';

export const Wishlist = () => {
  const { wishlist, addToCart, toggleWishlist } = useStore();
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-bg-main">
        <ScrollReveal>
          <div className="text-center">
            <Heart className="w-32 h-32 text-gray-300 mx-auto mb-8" />
            <h2 className="text-4xl font-bold text-text-primary mb-4">Your wishlist is empty</h2>
            <p className="text-text-secondary text-xl mb-10">Save items you love for later</p>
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
          <h1 className="text-5xl font-bold text-text-primary mb-16">Your Wishlist</h1>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlist.map((product, index) => (
            <ScrollReveal key={product.id} delay={index * 0.1}>
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
};
