import { motion } from 'framer-motion';
import { ScrollReveal } from '../../components/common/ScrollReveal';
import { siteConfig } from '../../constants/siteConfig';

export const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-bg-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-20">
            <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-6">About {siteConfig.brandName}</h1>
            <p className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto">
              {siteConfig.tagline}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <ScrollReveal>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-accent/20 to-accent/10 rounded-[30px] blur-xl" />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop"
                  alt="About Us"
                  className="w-full h-96 lg:h-[500px] object-cover rounded-[30px] shadow-2xl"
                />
              </motion.div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div>
              <h2 className="text-4xl font-bold text-text-primary mb-8">Our Story</h2>
              <p className="text-text-secondary text-lg leading-relaxed mb-6">
                Founded with a passion for exceptional quality and timeless design, {siteConfig.brandName} has been
                curating premium lifestyle products for discerning customers around the world.
              </p>
              <p className="text-text-secondary text-lg leading-relaxed mb-6">
                We believe that every item you own should bring joy and add value to your life. That's why we
                carefully select each product in our collection, ensuring it meets our high standards of
                craftsmanship, sustainability, and style.
              </p>
              <p className="text-text-secondary text-lg leading-relaxed">
                From fashion to accessories, every piece tells a story of dedication to excellence and a
                commitment to helping you express your unique style.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <div className="bg-bg-card rounded-[30px] p-16">
            <h2 className="text-4xl font-bold text-text-primary mb-12 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                {
                  title: 'Quality',
                  description: 'We never compromise on quality. Every product is carefully selected and tested.',
                },
                {
                  title: 'Sustainability',
                  description: 'We are committed to ethical sourcing and eco-friendly practices.',
                },
                {
                  title: 'Customer First',
                  description: 'Your satisfaction is our top priority. We are here to help you.',
                },
              ].map((value, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8 }}
                  className="bg-bg-main p-10 rounded-[24px] text-center shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <h3 className="text-2xl font-bold text-text-primary mb-4">{value.title}</h3>
                  <p className="text-text-secondary text-lg">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};
