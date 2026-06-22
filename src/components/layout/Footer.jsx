import { Link } from 'react-router-dom';
import { siteConfig } from '../../constants/siteConfig';

export const Footer = () => {
  return (
    <footer className="bg-text-primary text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-bold mb-6">{siteConfig.logo}</h3>
            <p className="text-white/70 mb-8 text-lg leading-relaxed">
              {siteConfig.footer.description}
            </p>
            <div className="flex flex-wrap gap-4">
              {siteConfig.socialLinks.facebook && (
                <a href={siteConfig.socialLinks.facebook} className="text-white/70 hover:text-white transition-colors font-medium">
                  Facebook
                </a>
              )}
              {siteConfig.socialLinks.instagram && (
                <a href={siteConfig.socialLinks.instagram} className="text-white/70 hover:text-white transition-colors font-medium">
                  Instagram
                </a>
              )}
              {siteConfig.socialLinks.twitter && (
                <a href={siteConfig.socialLinks.twitter} className="text-white/70 hover:text-white transition-colors font-medium">
                  Twitter
                </a>
              )}
              {siteConfig.socialLinks.pinterest && (
                <a href={siteConfig.socialLinks.pinterest} className="text-white/70 hover:text-white transition-colors font-medium">
                  Pinterest
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {siteConfig.footer.quickLinks.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="text-white/70 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Customer Service</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/70 hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition-colors">
                  Shipping
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition-colors">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition-colors">
                  Track Order
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Policies</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/70 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60">
            © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
          </p>
          <div className="flex gap-4 text-white/60">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>Amex</span>
            <span>PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
