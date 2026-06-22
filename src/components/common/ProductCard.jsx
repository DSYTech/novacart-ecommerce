import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../contexts/StoreContext';

export const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const discountedPrice = product.discount > 0
    ? (product.price * (1 - product.discount / 100)).toFixed(2)
    : product.price.toFixed(2);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-bg-card rounded-[20px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group"
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-108"
          onClick={() => navigate(`/product/${product.slug}`)}
        />
        {product.discount > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute top-5 left-5 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full"
          >
            -{product.discount}%
          </motion.div>
        )}
        <div className="absolute top-5 right-5 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product);
            }}
            className="bg-bg-card p-3 rounded-full shadow-lg hover:bg-text-primary hover:text-white transition-all duration-300"
          >
            <Heart
              className={`w-5 h-5 transition-all duration-300 ${
                isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''
              }`}
            />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/product/${product.slug}`);
            }}
            className="bg-bg-card p-3 rounded-full shadow-lg hover:bg-text-primary hover:text-white transition-all duration-300"
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>
        <div className="absolute bottom-5 left-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="w-full bg-text-primary text-white py-3 rounded-xl hover:bg-accent-hover transition-all duration-300 font-semibold flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </button>
        </div>
      </div>
      <div className="p-6" onClick={() => navigate(`/product/${product.slug}`)}>
        <p className="text-text-secondary text-sm mb-2 uppercase tracking-wider">{product.category}</p>
        <h3 className="font-bold text-text-primary mb-3 text-lg leading-tight">{product.title}</h3>
        <div className="flex items-center mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'
              }`}
            />
          ))}
          <span className="text-text-secondary text-sm ml-2 font-medium">{product.rating}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-bold text-text-primary text-xl">${discountedPrice}</span>
          {product.discount > 0 && (
            <span className="text-text-secondary line-through text-sm font-medium">${product.price.toFixed(2)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
