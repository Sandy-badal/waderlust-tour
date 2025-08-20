import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <MapPin className="text-sky-400" size={32} />
              <h3 className="text-2xl font-bold">Wanderlust Travel</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Your trusted partner in creating unforgettable travel experiences. We've been helping explorers discover the world since 2010.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 hover:bg-sky-600 p-3 rounded-full transition-colors duration-200">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-sky-600 p-3 rounded-full transition-colors duration-200">
                <Twitter size={20} />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-sky-600 p-3 rounded-full transition-colors duration-200">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-sky-600 p-3 rounded-full transition-colors duration-200">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-300 hover:text-sky-400 transition-colors">Home</a></li>
              <li><a href="#destinations" className="text-gray-300 hover:text-sky-400 transition-colors">Destinations</a></li>
              <li><a href="#packages" className="text-gray-300 hover:text-sky-400 transition-colors">Travel Packages</a></li>
              <li><a href="#guides" className="text-gray-300 hover:text-sky-400 transition-colors">Travel Guides</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-sky-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-sky-400 transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-sky-400 transition-colors">Flight Booking</a></li>
              <li><a href="#" className="text-gray-300 hover:text-sky-400 transition-colors">Hotel Reservations</a></li>
              <li><a href="#" className="text-gray-300 hover:text-sky-400 transition-colors">Tour Packages</a></li>
              <li><a href="#" className="text-gray-300 hover:text-sky-400 transition-colors">Travel Insurance</a></li>
              <li><a href="#" className="text-gray-300 hover:text-sky-400 transition-colors">Visa Assistance</a></li>
              <li><a href="#" className="text-gray-300 hover:text-sky-400 transition-colors">Car Rental</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin className="text-sky-400 flex-shrink-0" size={20} />
                <span className="text-gray-300">123 Travel Street, New York, NY 10001</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-sky-400 flex-shrink-0" size={20} />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-sky-400 flex-shrink-0" size={20} />
                <span className="text-gray-300">info@wanderlusttravel.com</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="mt-6">
              <h5 className="font-semibold mb-3">Stay Updated</h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-l-lg bg-gray-800 text-white border-r-0 focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
                <button className="bg-sky-600 hover:bg-sky-700 px-4 py-2 rounded-r-lg transition-colors">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Awards & Certifications */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-sky-400 mb-1">Award Winner</div>
              <div className="text-gray-400 text-sm">Best Travel Agency 2023</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-sky-400 mb-1">Certified</div>
              <div className="text-gray-400 text-sm">IATA Approved Agent</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-sky-400 mb-1">Trusted</div>
              <div className="text-gray-400 text-sm">SSL Secure Booking</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-sky-400 mb-1">24/7</div>
              <div className="text-gray-400 text-sm">Customer Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-gray-950 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 Wanderlust Travel. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-sky-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-sky-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-sky-400 transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-sky-400 transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;