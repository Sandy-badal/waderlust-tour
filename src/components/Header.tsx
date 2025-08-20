import React, { useState } from 'react';
import { Menu, X, MapPin, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-sky-600 text-white py-2">
        <div className="container mx-auto px-4 flex flex-wrap justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Phone size={14} />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mail size={14} />
              <span>info@wanderlusttravel.com</span>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin size={14} />
            <span>New York, NY</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <MapPin className="text-sky-600" size={32} />
            <h1 className="text-2xl font-bold text-gray-800">Wanderlust Travel</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-sky-600 transition-colors duration-200 font-medium">Home</a>
            <a href="#destinations" className="text-gray-700 hover:text-sky-600 transition-colors duration-200 font-medium">Destinations</a>
            <a href="#packages" className="text-gray-700 hover:text-sky-600 transition-colors duration-200 font-medium">Packages</a>
            <a href="#guides" className="text-gray-700 hover:text-sky-600 transition-colors duration-200 font-medium">Travel Guides</a>
            <a href="#contact" className="text-gray-700 hover:text-sky-600 transition-colors duration-200 font-medium">Contact</a>
          </nav>

          <button className="hidden md:block bg-sky-600 text-white px-6 py-2 rounded-full hover:bg-sky-700 transition-colors duration-200 font-medium">
            Book Now
          </button>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-sky-600 transition-colors duration-200">Home</a>
              <a href="#destinations" className="text-gray-700 hover:text-sky-600 transition-colors duration-200">Destinations</a>
              <a href="#packages" className="text-gray-700 hover:text-sky-600 transition-colors duration-200">Packages</a>
              <a href="#guides" className="text-gray-700 hover:text-sky-600 transition-colors duration-200">Travel Guides</a>
              <a href="#contact" className="text-gray-700 hover:text-sky-600 transition-colors duration-200">Contact</a>
              <button className="bg-sky-600 text-white px-6 py-2 rounded-full hover:bg-sky-700 transition-colors duration-200 w-fit">
                Book Now
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;