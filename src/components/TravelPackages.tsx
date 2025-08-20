import React from 'react';
import { Clock, Users, Star, ArrowRight, Calendar, MapPin } from 'lucide-react';

const packages = [
  {
    id: 1,
    title: 'European Grand Tour',
    image: 'https://images.pexels.com/photos/2363/france-landmark-lights-night.jpg?auto=compress&cs=tinysrgb&w=800',
    duration: '14 Days',
    groupSize: '12-16 People',
    price: '$3,299',
    originalPrice: '$3,899',
    rating: 4.9,
    reviews: 234,
    destinations: ['Paris', 'Rome', 'Barcelona', 'Amsterdam'],
    includes: ['Flights', 'Hotels', 'Meals', 'Tours'],
    description: 'Experience the best of Europe with this comprehensive tour covering iconic cities and hidden gems.',
    highlights: ['Skip-the-line museum entries', 'Local food experiences', 'Expert tour guides']
  },
  {
    id: 2,
    title: 'Tropical Paradise Escape',
    image: 'https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '7 Days',
    groupSize: '8-12 People',
    price: '$2,199',
    originalPrice: '$2,599',
    rating: 4.8,
    reviews: 189,
    destinations: ['Maldives', 'Seychelles'],
    includes: ['Flights', 'Resort', 'All Meals', 'Activities'],
    description: 'Relax and unwind in pristine tropical destinations with luxury accommodations.',
    highlights: ['Overwater bungalows', 'Snorkeling tours', 'Spa treatments']
  },
  {
    id: 3,
    title: 'Asian Cultural Journey',
    image: 'https://images.pexels.com/photos/2614818/pexels-photo-2614818.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '10 Days',
    groupSize: '10-14 People',
    price: '$2,799',
    originalPrice: '$3,199',
    rating: 4.7,
    reviews: 156,
    destinations: ['Tokyo', 'Kyoto', 'Bangkok', 'Singapore'],
    includes: ['Flights', 'Hotels', 'Some Meals', 'Cultural Tours'],
    description: 'Immerse yourself in the rich cultures and traditions of Asia\'s most fascinating cities.',
    highlights: ['Temple visits', 'Cooking classes', 'Traditional ceremonies']
  }
];

const TravelPackages = () => {
  return (
    <section id="packages" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Travel Packages
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our carefully crafted travel packages designed to give you the best value and unforgettable experiences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              {/* Image Section */}
              <div className="relative overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Save {Math.round(((parseInt(pkg.originalPrice.replace('$', '').replace(',', '')) - parseInt(pkg.price.replace('$', '').replace(',', ''))) / parseInt(pkg.originalPrice.replace('$', '').replace(',', ''))) * 100)}%
                </div>
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 backdrop-blur-sm rounded-full p-2">
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-400 fill-current" size={16} />
                    <span className="text-sm font-semibold text-gray-800">{pkg.rating}</span>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{pkg.title}</h3>
                
                <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Clock size={16} />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users size={16} />
                    <span>{pkg.groupSize}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star size={16} />
                    <span>{pkg.reviews} reviews</span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {pkg.description}
                </p>

                {/* Destinations */}
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin size={16} className="text-sky-600" />
                    <span className="font-medium text-gray-800">Destinations:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {pkg.destinations.map((dest, index) => (
                      <span
                        key={index}
                        className="bg-sky-100 text-sky-700 px-2 py-1 rounded text-sm"
                      >
                        {dest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Includes */}
                <div className="mb-6">
                  <span className="font-medium text-gray-800 mb-2 block">Package Includes:</span>
                  <div className="flex flex-wrap gap-2">
                    {pkg.includes.map((item, index) => (
                      <span
                        key={index}
                        className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <span className="font-medium text-gray-800 mb-2 block">Highlights:</span>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {pkg.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-sky-600 rounded-full"></div>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-3xl font-bold text-sky-600">{pkg.price}</span>
                      <span className="text-lg text-gray-500 line-through">{pkg.originalPrice}</span>
                    </div>
                    <span className="text-sm text-gray-600">per person</span>
                  </div>
                </div>

                {/* Book Button */}
                <button className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 group-hover:bg-sky-700">
                  <Calendar size={18} />
                  <span>Book This Package</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-transparent border-2 border-sky-600 text-sky-600 hover:bg-sky-600 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
            View All Packages
          </button>
        </div>
      </div>
    </section>
  );
};

export default TravelPackages;