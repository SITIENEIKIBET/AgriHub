import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[var(--agri-green-900)] via-[var(--agri-green-800)] to-[var(--agri-green-900)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white/10 backdrop-blur-sm p-2.5 rounded-xl">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Kitale AgriHub</h3>
                <p className="text-sm text-white/80">Growing Success Together</p>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              Your trusted partner for premium agricultural solutions in Trans Nzoia County. Empowering farmers with quality fertilizers and expert knowledge.
            </p>
            <div className="flex gap-3">
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2.5 rounded-lg transition-all duration-300 hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2.5 rounded-lg transition-all duration-300 hover:scale-110">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2.5 rounded-lg transition-all duration-300 hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2.5 rounded-lg transition-all duration-300 hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-white/80 hover:text-white transition-colors hover:translate-x-1 inline-block duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-white/80 hover:text-white transition-colors hover:translate-x-1 inline-block duration-300">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/80 hover:text-white transition-colors hover:translate-x-1 inline-block duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/knowledge" className="text-white/80 hover:text-white transition-colors hover:translate-x-1 inline-block duration-300">
                  Knowledge Center
                </Link>
              </li>
              <li>
                <Link to="/quote" className="text-white/80 hover:text-white transition-colors hover:translate-x-1 inline-block duration-300">
                  Get a Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Our Products</h4>
            <ul className="space-y-3">
              <li className="text-white/80">UREA (46-0-0)</li>
              <li className="text-white/80">CAN (27-0-0)</li>
              <li className="text-white/80">DAP (18-46-0)</li>
              <li className="text-white/80">NPK Blends</li>
              <li className="text-white/80">Organic Fertilizers</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/80">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>Superstore Railways, Kitale Town<br />Trans Nzoia County, Kenya</span>
              </li>
              <li className="flex items-center gap-3 text-white/80">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>+254 792 810 370</span>
              </li>
              <li className="flex items-center gap-3 text-white/80">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>sitieneikibet@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/70 text-sm">
          <p>&copy; {new Date().getFullYear()} Kitale AgriHub. All rights reserved. | Serving Trans Nzoia County with Pride</p>
        </div>
      </div>
    </footer>
  );
}
