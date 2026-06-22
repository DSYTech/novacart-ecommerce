import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { ScrollReveal } from '../../components/common/ScrollReveal';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-bg-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-20">
            <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-6">Contact Us</h1>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <ScrollReveal>
            <div className="space-y-8">
              {[
                {
                  icon: MapPin,
                  title: 'Address',
                  description: '123 Luxury Street, Fashion District, NY 10001',
                },
                {
                  icon: Phone,
                  title: 'Phone',
                  description: '+1 (555) 123-4567',
                },
                {
                  icon: Mail,
                  title: 'Email',
                  description: 'support@novacart.com',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -4 }}
                  className="bg-bg-card p-8 rounded-[24px] shadow-sm hover:shadow-xl transition-all duration-300 flex items-start gap-6"
                >
                  <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-text-primary mb-2">{item.title}</h3>
                    <p className="text-text-secondary text-lg">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-2">
            <div className="bg-bg-card rounded-[24px] shadow-sm p-10">
              {isSubmitted ? (
                <div className="text-center py-16">
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Send className="w-12 h-12 text-green-600" />
                  </div>
                  <h2 className="text-4xl font-bold text-text-primary mb-4">Message Sent!</h2>
                  <p className="text-text-secondary text-xl">
                    Thank you for contacting us. We'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-3">Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-3">Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-text-secondary mb-3">Subject</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div className="mb-10">
                    <label className="block text-sm font-medium text-text-secondary mb-3">Message</label>
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-6 py-4 border border-border rounded-xl bg-bg-soft focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    />
                  </div>
                  <Button type="submit" className="w-full md:w-auto">
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};
