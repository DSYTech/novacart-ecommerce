import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Truck,
  Shield,
  RotateCcw,
  Star,
  ArrowRight,
  Timer,
  Camera,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { ProductCard } from '../../components/common/ProductCard';
import { ScrollReveal } from '../../components/common/ScrollReveal';
import { products } from '../../data/products';

export const Home = () => {
  const navigate = useNavigate();
  const featuredProducts = products.slice(0, 4);
  const bestSellers = products.slice(4, 8);

  const categories = [
    { title: 'Men', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=1000&fit=crop' },
    { title: 'Women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=1000&fit=crop' },
    { title: 'Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=1000&fit=crop' },
    { title: 'Accessories', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&h=1000&fit=crop' },
  ];

  const collections = [
    { title: 'Luxury Watches', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&h=1000&fit=crop' },
    { title: 'Premium Bags', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=1000&fit=crop' },
    { title: 'Designer Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=1000&fit=crop' },
    { title: 'Exclusive Accessories', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=1000&fit=crop' },
  ];

  const brands = ['Nike', 'Adidas', 'Puma', 'Apple', 'Sony', 'Levis'];

  const stats = [
    { value: '50,000+', label: 'Happy Customers' },
    { value: '500+', label: 'Premium Products' },
    { value: '120+', label: 'Luxury Brands' },
    { value: '98%', label: 'Customer Satisfaction' },
  ];

  const whyChooseUs = [
    { icon: Truck, title: 'Free Worldwide Shipping', description: 'On all orders over $100' },
    { icon: Shield, title: 'Secure Payments', description: '100% secure transactions' },
    { icon: RotateCcw, title: '30-Day Returns', description: 'Easy and hassle-free returns' },
    { icon: Star, title: 'Premium Quality', description: 'Guaranteed satisfaction' },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      text: 'Absolutely love the quality! The products exceeded my expectations. Will definitely shop again!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      text: 'Premium products at amazing prices. The customer service is exceptional!',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      text: 'Best shopping experience I have had. Fast shipping and beautiful packaging!',
      rating: 5,
    },
  ];

  const instagramImages = [
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop',
  ];

  return (
    <div className="min-h-screen bg-bg-main">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-bg-main relative overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6 leading-tight">
              Elevate Your
              <span className="text-accent block">Everyday Style</span>
            </h1>
            <p className="text-xl text-text-secondary mb-10 leading-relaxed">
              Discover premium lifestyle products that combine timeless design with exceptional quality.
            </p>
            <div className="flex flex-wrap gap-5">
              <Button onClick={() => navigate('/products')}>
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="secondary" onClick={() => navigate('/products')}>
                Explore Collection
              </Button>
            </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-accent/20 to-accent/10 rounded-[40px] blur-xl"></div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=800&fit=crop"
                  alt="Luxury Fashion"
                  className="w-full h-[500px] lg:h-[600px] object-cover rounded-[30px] shadow-2xl"
                />
              </motion.div>
            </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-20 bg-bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="relative rounded-[30px] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-text-primary via-accent to-text-primary opacity-90"></div>
            <img
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1600&h=600&fit=crop"
              alt="Summer Collection"
              className="w-full h-[400px] object-cover mix-blend-overlay opacity-30"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-10">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-bold mb-4"
              >
                SUMMER COLLECTION 2025
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-xl md:text-2xl mb-8 opacity-90"
              >
                Discover timeless luxury crafted for modern lifestyles.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Button
                  variant="secondary"
                  onClick={() => navigate('/products')}
                  className="bg-white text-accent hover:bg-opacity-90"
                >
                  Shop Collection
                </Button>
              </motion.div>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">Shop by Category</h2>
            <p className="text-text-secondary text-lg">Explore our curated collections</p>
          </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <ScrollReveal key={category.title} delay={index * 0.1}>
                <motion.div
                whileHover={{ y: -10 }}
                onClick={() => navigate('/products')}
                className="relative group cursor-pointer overflow-hidden rounded-[24px]"
              >
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-text-primary/70 to-transparent"></div>
                <div className="absolute bottom-8 left-0 right-0 text-center text-white">
                  <h3 className="text-2xl font-bold">{category.title}</h3>
                </div>
              </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">Featured Products</h2>
            <p className="text-text-secondary text-lg">Our best-selling items</p>
          </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 0.1}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.4}>
            <div className="text-center mt-16">
            <Button onClick={() => navigate('/products')}>View All Products</Button>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">Why Choose Us</h2>
            <p className="text-text-secondary text-lg">Experience luxury shopping at its finest</p>
          </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                whileHover={{ y: -8 }}
                className="bg-bg-main p-10 rounded-[24px] text-center shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{item.title}</h3>
                <p className="text-text-secondary">{item.description}</p>
              </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 bg-bg-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">Featured Collections</h2>
            <p className="text-text-secondary text-lg">Discover our premium collections</p>
          </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((collection, index) => (
              <ScrollReveal key={collection.title} delay={index * 0.1}>
                <motion.div
                whileHover={{ y: -8 }}
                onClick={() => navigate('/products')}
                className="relative group cursor-pointer overflow-hidden rounded-[24px]"
              >
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-text-primary/80 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-2xl font-bold text-white mb-3">{collection.title}</h3>
                  <div className="flex items-center gap-2 text-white font-medium group-hover:gap-4 transition-all duration-300">
                    <span>Explore</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">Best Sellers</h2>
            <p className="text-text-secondary text-lg">Most loved by our customers</p>
          </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 0.1}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale */}
      <section className="py-20 bg-gradient-to-r from-text-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-bg-card rounded-[30px] p-10 md:p-16 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Timer className="w-8 h-8 text-accent" />
              <span className="text-accent font-bold text-xl uppercase tracking-wider">Flash Sale</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-text-primary mb-6">UP TO 50% OFF</h2>
            <p className="text-text-secondary text-xl mb-10">Limited time offer on selected items</p>
            <Button onClick={() => navigate('/products')}>Shop Now</Button>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Shop by Brand */}
      <section className="py-20 bg-bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">Shop by Brand</h2>
            <p className="text-text-secondary text-lg">Trusted luxury brands</p>
          </div>
          </ScrollReveal>

          <div className="overflow-hidden">
            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="flex gap-16 whitespace-nowrap"
            >
              {[...brands, ...brands].map((brand, index) => (
                <div
                  key={`${brand}-${index}`}
                  className="text-3xl font-bold text-text-primary/20 hover:text-accent transition-colors cursor-pointer"
                >
                  {brand}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Customer Stats */}
      <section className="py-20 bg-bg-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-8"
              >
                <div className="text-5xl md:text-6xl font-bold text-accent mb-3">{stat.value}</div>
                <p className="text-text-secondary text-lg font-medium">{stat.label}</p>
              </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">What Our Customers Say</h2>
            <p className="text-text-secondary text-lg">Real stories from real customers</p>
          </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                whileHover={{ y: -8 }}
                className="bg-bg-main p-10 rounded-[24px] shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-6 h-6 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-text-secondary text-lg mb-8 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-text-primary">{testimonial.name}</h4>
                  </div>
                </div>
              </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="py-20 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">Follow Us</h2>
            <p className="text-text-secondary text-lg">@novacart on Instagram</p>
          </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramImages.map((image, index) => (
              <ScrollReveal key={index} delay={index * 0.05}>
                <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative group overflow-hidden rounded-[20px] cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Instagram ${index + 1}`}
                  className="w-full h-48 md:h-56 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-text-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Camera className="w-10 h-10 text-white" />
                </div>
              </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-gradient-to-r from-accent to-accent-hover rounded-[30px] p-10 md:p-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Stay Updated</h2>
            <p className="text-white/90 text-xl mb-10">Subscribe to get special offers and updates</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-4 rounded-xl text-text-primary focus:outline-none"
              />
              <Button
                variant="secondary"
                className="bg-white text-accent hover:bg-opacity-90"
              >
                Subscribe
              </Button>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
