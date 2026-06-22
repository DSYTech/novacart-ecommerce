import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingCart, User, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { siteConfig } from '../../constants/siteConfig';
import { useStore } from '../../contexts/StoreContext';
import { products } from '../../data/products';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-bg-card shadow-lg py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-3xl font-bold text-text-primary">
            {siteConfig.logo}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            <Link to="/" className="text-text-primary hover:text-accent transition-colors font-medium">
              Home
            </Link>
            <Link to="/products" className="text-text-primary hover:text-accent transition-colors font-medium">
              Shop
            </Link>
            <Link to="/products" className="text-text-primary hover:text-accent transition-colors font-medium">
              Categories
            </Link>
            <Link to="/about" className="text-text-primary hover:text-accent transition-colors font-medium">
              About
            </Link>
            <Link to="/contact" className="text-text-primary hover:text-accent transition-colors font-medium">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-5">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-3 text-text-primary hover:text-accent hover:bg-bg-soft rounded-full transition-all duration-300"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link to="/wishlist" className="relative p-3 text-text-primary hover:text-accent hover:bg-bg-soft rounded-full transition-all duration-300">
              <Heart className="w-5 h-5" />
            </Link>
            <Link to="/cart" className="relative p-3 text-text-primary hover:text-accent hover:bg-bg-soft rounded-full transition-all duration-300">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-accent text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button className="p-3 text-text-primary hover:text-accent hover:bg-bg-soft rounded-full transition-all duration-300">
              <User className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-3 text-text-primary hover:bg-bg-soft rounded-full"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg-card border-t border-border"
          >
            <div className="px-4 py-6 space-y-4">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 text-text-primary font-medium hover:text-accent transition-colors"
              >
                Home
              </Link>
              <Link
                to="/products"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 text-text-primary font-medium hover:text-accent transition-colors"
              >
                Shop
              </Link>
              <Link
                to="/products"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 text-text-primary font-medium hover:text-accent transition-colors"
              >
                Categories
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 text-text-primary font-medium hover:text-accent transition-colors"
              >
                About
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 text-text-primary font-medium hover:text-accent transition-colors"
              >
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-bg-card z-50 p-6"
          >
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-3xl font-bold text-text-primary">Search Products</h2>
                <button onClick={() => setIsSearchOpen(false)} className="p-3 hover:bg-bg-soft rounded-full transition-all">
                  <X className="w-8 h-8" />
                </button>
              </div>
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 text-lg border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                autoFocus
              />
              {searchQuery && (
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="cursor-pointer group"
                      onClick={() => {
                        navigate(`/product/${product.slug}`);
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-56 object-cover rounded-2xl mb-4 transition-transform duration-300 group-hover:scale-105"
                      />
                      <h3 className="font-bold text-text-primary mb-1">{product.title}</h3>
                      <p className="text-text-secondary font-medium">${product.price.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
