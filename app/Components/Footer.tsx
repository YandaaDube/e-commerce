import Image from "next/image";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Image
              src="/logo.png"
              alt="Yander Wigs Logo"
              width={120}
              height={40}
              className="brightness-0 invert"
            />
            <p className="text-gray-300 text-sm leading-relaxed">
              Redefine your beauty with our handcrafted wigs. Premium quality, flawless results, seamless extensions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#FAD4E9]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-[#FAD4E9] transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#FAD4E9] transition-colors">Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#FAD4E9] transition-colors">Gallery</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#FAD4E9] transition-colors">Testimonials</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#FAD4E9] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#FAD4E9]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-[#FAD4E9] transition-colors">Bodywave Wigs</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#FAD4E9] transition-colors">HD Lace Wigs</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#FAD4E9] transition-colors">Glueless Wigs</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#FAD4E9] transition-colors">Custom Installations</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#FAD4E9] transition-colors">Maintenance</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#FAD4E9]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Contact Us
            </h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p>📍 9333 Mkhosana<br />Shopping Centre, CA 90210</p>
              <p>📞 +263 78 242 9687</p>
              <p>✉️ info@yanderwigs.com</p>
              <p>🕒 Mon-Fri: 9AM-7PM<br />Sat-Sun: 10AM-5PM</p>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-700 pt-8 pb-4">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg font-semibold text-[#FAD4E9] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Stay Updated
            </h3>
            <p className="text-gray-300 text-sm mb-4">Subscribe to our newsletter for the latest trends and exclusive offers.</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400"
              />
              <button className="bg-[#FAD4E9] text-black px-6 py-2 rounded-lg hover:bg-pink-300 transition-colors font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-4 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2025i Yander Wigs. All rights reserved.</p>
            <div className="flex space-x-6 mt-2 md:mt-0">
              <a href="#" className="hover:text-[#FAD4E9] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#FAD4E9] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#FAD4E9] transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;