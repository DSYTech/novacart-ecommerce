import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart, Minus, Plus } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { ProductCard } from '../../components/common/ProductCard';
import { ScrollReveal } from '../../components/common/ScrollReveal';
import { products } from '../../data/products';
import { useStore } from '../../contexts/StoreContext';

export const ProductDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-bg-main">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-text-primary mb-6">Product not found</h2>
          <Button onClick={() => navigate('/products')}>Back to Shop</Button>
        </div>
      </div>
    );
  }

  const discountedPrice = product.discount > 0
    ? (product.price * (1 - product.discount / 100)).toFixed(2)
    : product.price.toFixed(2);

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen pt-32 pb-20 bg-bg-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <ScrollReveal>
            <div className="relative">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-[500px] lg:h-[600px] object-cover rounded-[30px] shadow-2xl"
              />
              {product.discount > 0 && (
                <div className="absolute top-6 left-6 bg-accent text-white text-sm font-bold px-4 py-2 rounded-full">
                  -{product.discount}%
                </div>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              <p className="text-text-secondary text-sm uppercase tracking-wider mb-3">{product.category}</p>
              <h1 className="text-4xl lg:text-5xl font-bold text-text-primary mb-6">{product.title}</h1>
              <div className="flex items-center gap-2 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
                <span className="text-text-secondary ml-2">{product.rating}</span>
              </div>
              <div className="flex items-center gap-4 mb-8">
                <span className="text-4xl font-bold text-text-primary">${discountedPrice}</span>
                {product.discount > 0 && (
                  <span className="text-2xl text-text-secondary line-through">${product.price.toFixed(2)}</span>
                )}
              </div>
              <p className="text-text-secondary text-lg leading-relaxed mb-10">{product.description}</p>

              <div className="flex items-center gap-8 mb-10">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 border border-border rounded-xl flex items-center justify-center hover:bg-border transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="text-2xl font-bold text-text-primary w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 border border-border rounded-xl flex items-center justify-center hover:bg-border transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button
                  className="flex-1"
                  onClick={() => addToCart(product, quantity)}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  onClick={() => toggleWishlist(product)}
                >
                  <Heart className={`w-5 h-5 mr-2 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                  {isInWishlist(product.id) ? 'In Wishlist' : 'Add to Wishlist'}
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {relatedProducts.length > 0 && (
          <div>
            <ScrollReveal>
              <h2 className="text-4xl font-bold text-text-primary mb-12 text-center">Related Products</h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((relatedProduct, index) => (
                <ScrollReveal key={relatedProduct.id} delay={index * 0.1}>
                  <ProductCard product={relatedProduct} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
