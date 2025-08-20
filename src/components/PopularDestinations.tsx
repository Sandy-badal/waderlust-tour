import React from 'react';
import { MapPin, Star, ArrowRight } from 'lucide-react';

const destinations = [
  {
    id: 1,
    name: 'Paris, France',
    image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 'From $899',
    rating: 4.8,
    reviews: 2847,
    description: 'The City of Light awaits with its iconic landmarks and romantic charm.',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Seine River Cruise']
  },
  {
    id: 2,
    name: 'Bali, Indonesia',
    image: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 'From $699',
    rating: 4.9,
    reviews: 1923,
    description: 'Tropical paradise with stunning beaches and rich cultural heritage.',
    highlights: ['Beautiful Beaches', 'Ancient Temples', 'Rice Terraces']
  },
  {
    id: 3,
    name: 'Tokyo, Japan',
    image: 'https://images.pexels.com/photos/2614818/pexels-photo-2614818.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 'From $1299',
    rating: 4.7,
    reviews: 3156,
    description: 'A perfect blend of traditional culture and modern innovation.',
    highlights: ['Cherry Blossoms', 'Modern Architecture', 'Authentic Cuisine']
  },
  {
    id: 4,
    name: 'Santorini, Greece',
    image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 'From $1099',
    rating: 4.8,
    reviews: 2034,
    description: 'Breathtaking sunsets and pristine white-washed architecture.',
    highlights: ['Sunset Views', 'Wine Tasting', 'Historic Villages']
  },
  {
    id: 5,
    name: 'Dubai, UAE',
    image: 'https://images.pexels.com/photos/1470502/pexels-photo-1470502.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 'From $999',
    rating: 4.6,
    reviews: 1876,
    description: 'Luxury shopping, ultramodern architecture, and desert adventures.',
    highlights: ['Burj Khalifa', 'Desert Safari', 'Gold Souk']
  },
  {
    id: 6,
    name: 'Maldives',
    image: 'https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 'From $1599',
    rating: 4.9,
    reviews: 1456,
    description: 'Ultimate tropical getaway with overwater bungalows.',
    highlights: ['Crystal Waters', 'Water Sports', 'Luxury Resorts']
  }
];

const PopularDestinations = () => {
  return (
    <section id="destinations" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Popular Destinations
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover the world's most breathtaking destinations, carefully curated for unforgettable experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <div
              key={destination.id}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-semibold text-gray-800">
                  {destination.price}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1 text-gray-600">
                    <MapPin size={16} />
                    <h3 className="text-xl font-bold text-gray-800">{destination.name}</h3>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-400 fill-current" size={16} />
                    <span className="text-sm font-medium text-gray-600">
                      {destination.rating} ({destination.reviews})
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {destination.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {destination.highlights.map((highlight, index) => (
                    <span
                      key={index}
                      className="bg-sky-100 text-sky-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <button className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2 group-hover:bg-sky-700">
                  <span>Explore Destination</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-transparent border-2 border-sky-600 text-sky-600 hover:bg-sky-600 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
            View All Destinations
          </button>
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;