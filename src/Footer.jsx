<<<<<<< HEAD
import React, { useState } from 'react';
import { HiMail, HiPhone, HiLocationMarker, HiChevronDown } from 'react-icons/hi';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

function Footer() {
  const [expandedSection, setExpandedSection] = useState(null);

  const sections = {
    about: {
      title: 'About SnapBuy',
      links: [
        { label: 'About Us', href: '#' },
        { label: 'Blog', href: '#' },
        { label: 'Press', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Gift Cards', href: '#' }
      ]
    },
    help: {
      title: 'Help & Support',
      links: [
        { label: 'Contact Us', href: '#' },
        { label: 'FAQs', href: '#' },
        { label: 'Shipping Info', href: '#' },
        { label: 'Returns', href: '#' },
        { label: 'Warranty', href: '#' }
      ]
    },
    policies: {
      title: 'Policies',
      links: [
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms & Conditions', href: '#' },
        { label: 'Refund Policy', href: '#' },
        { label: 'Security', href: '#' },
        { label: 'Cookie Policy', href: '#' }
      ]
    },
    stores: {
      title: 'For Sellers',
      links: [
        { label: 'Sell on SnapBuy', href: '#' },
        { label: 'Seller Dashboard', href: '#' },
        { label: 'Seller Policies', href: '#' },
        { label: 'Brand Registration', href: '#' },
        { label: 'Advertising', href: '#' }
      ]
    }
  };

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <footer className="bg-gray-900 text-gray-200">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-3 md:px-6 py-12">
        
        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-xl p-6 md:p-8 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-orange-100">Get exclusive deals, new arrivals, and special offers delivered to your inbox!</p>
            </div>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-yellow-300 text-gray-900"
              />
              <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-6 py-3 rounded-lg transition transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Footer Sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {Object.entries(sections).map(([key, section]) => (
            <div key={key}>
              <button
                onClick={() => toggleSection(key)}
                className="md:cursor-default w-full md:w-auto flex items-center justify-between md:justify-start md:pointer-events-none"
              >
                <h4 className="text-white font-bold text-lg mb-4">{section.title}</h4>
                <HiChevronDown className={`text-2xl md:hidden transition ${expandedSection === key ? 'rotate-180' : ''}`} />
              </button>

              <ul className={`space-y-2 ${expandedSection === key || window.innerWidth >= 768 ? 'block' : 'hidden'} md:block`}>
                {section.links.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-orange-400 transition font-medium text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact & Payment Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 py-8 border-t border-gray-700">
          
          {/* Contact Info */}
          <div>
            <h5 className="text-white font-bold mb-4">Get in Touch</h5>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <HiPhone className="text-orange-500 text-xl flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm">Support: 1-800-SNAPBUY-1</p>
                  <p className="text-gray-400 text-sm">Available 24/7</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <HiMail className="text-orange-500 text-xl flex-shrink-0 mt-1" />
                <p className="text-gray-400 text-sm">support@snapbuy.com</p>
              </div>
              <div className="flex items-start gap-3">
                <HiLocationMarker className="text-orange-500 text-xl flex-shrink-0 mt-1" />
                <p className="text-gray-400 text-sm">Mumbai, India</p>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <h5 className="text-white font-bold mb-4">We Accept</h5>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-gray-800 p-3 rounded text-center text-sm font-semibold">💳 Visa</div>
              <div className="bg-gray-800 p-3 rounded text-center text-sm font-semibold">🏦 UPI</div>
              <div className="bg-gray-800 p-3 rounded text-center text-sm font-semibold">📱 Wallets</div>
              <div className="bg-gray-800 p-3 rounded text-center text-sm font-semibold">💵 COD</div>
              <div className="bg-gray-800 p-3 rounded text-center text-sm font-semibold">🏪 EMI</div>
              <div className="bg-gray-800 p-3 rounded text-center text-sm font-semibold">🔒 Net Banking</div>
            </div>
          </div>

          {/* Follow Us */}
          <div>
            <h5 className="text-white font-bold mb-4">Follow Us</h5>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition hover:scale-110 transform">
                <FaFacebook className="text-lg" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition hover:scale-110 transform">
                <FaTwitter className="text-lg" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-500 transition hover:scale-110 transform">
                <FaInstagram className="text-lg" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition hover:scale-110 transform">
                <FaLinkedin className="text-lg" />
              </a>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-y border-gray-700">
          <div className="text-center">
            <div className="text-3xl mb-2">✅</div>
            <p className="text-gray-400 text-sm font-medium">100% Authentic</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🚚</div>
            <p className="text-gray-400 text-sm font-medium">Free Shipping</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🔄</div>
            <p className="text-gray-400 text-sm font-medium">Easy Returns</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🛡️</div>
            <p className="text-gray-400 text-sm font-medium">Secure Payment</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black bg-opacity-50 px-3 md:px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center text-center md:text-left">
            <p className="text-gray-400 text-sm">
              © 2026 SnapBuy. All rights reserved.
            </p>
            <div className="flex justify-center gap-4 text-gray-400 text-xs">
              <a href="#" className="hover:text-orange-400 transition">Privacy</a>
              <span>•</span>
              <a href="#" className="hover:text-orange-400 transition">Terms</a>
              <span>•</span>
              <a href="#" className="hover:text-orange-400 transition">Cookies</a>
            </div>
            <p className="text-gray-400 text-sm">
              Made with ❤️ for shoppers worldwide
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
=======
import React from 'react';

function Footer() {
  return(
    <div className="bg-gray-800  text-sm text-white mt-5 flex p-5">
      <h2>Copyright@2022</h2>
      <h2>|||Powered by CodeYogi</h2>
    </div>
  );
  
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8
}

export default Footer;