import React from 'react';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';

const guides = [
  {
    id: 1,
    title: 'Ultimate Guide to Backpacking Through Southeast Asia',
    excerpt: 'Everything you need to know about planning an epic adventure through Thailand, Vietnam, Cambodia, and Laos on a budget.',
    image: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Alex Chen',
    date: 'March 15, 2024',
    readTime: '8 min read',
    category: 'Adventure Travel',
    tags: ['Backpacking', 'Southeast Asia', 'Budget Travel']
  },
  {
    id: 2,
    title: 'Best Hidden Gems in Europe for 2024',
    excerpt: 'Discover lesser-known European destinations that offer incredible experiences without the crowds of popular tourist spots.',
    image: 'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Maria Rodriguez',
    date: 'March 10, 2024',
    readTime: '6 min read',
    category: 'Destination Guide',
    tags: ['Europe', 'Hidden Gems', 'Culture']
  },
  {
    id: 3,
    title: 'Photography Tips for Capturing Perfect Travel Moments',
    excerpt: 'Professional photographer shares insider secrets for taking stunning travel photos that will make your friends jealous.',
    image: 'https://images.pexels.com/photos/1059078/pexels-photo-1059078.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'David Kim',
    date: 'March 8, 2024',
    readTime: '10 min read',
    category: 'Photography',
    tags: ['Photography', 'Travel Tips', 'Cameras']
  },
  {
    id: 4,
    title: 'Sustainable Travel: How to Explore Responsibly',
    excerpt: 'Learn how to minimize your environmental impact while traveling and support local communities around the world.',
    image: 'https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Emma Thompson',
    date: 'March 5, 2024',
    readTime: '7 min read',
    category: 'Sustainable Travel',
    tags: ['Sustainability', 'Eco-friendly', 'Responsible Travel']
  },
  {
    id: 5,
    title: 'Food Lover\'s Guide to Street Food Around the World',
    excerpt: 'Embark on a culinary journey exploring the best street food destinations and must-try dishes from every continent.',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'James Wilson',
    date: 'March 1, 2024',
    readTime: '9 min read',
    category: 'Food & Culture',
    tags: ['Food', 'Street Food', 'Culture']
  },
  {
    id: 6,
    title: 'Digital Nomad\'s Guide to Working While Traveling',
    excerpt: 'Essential tips and tools for maintaining productivity and staying connected while living the digital nomad lifestyle.',
    image: 'https://images.pexels.com/photos/1181472/pexels-photo-1181472.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Sophie Anderson',
    date: 'February 28, 2024',
    readTime: '12 min read',
    category: 'Digital Nomad',
    tags: ['Remote Work', 'Digital Nomad', 'Productivity']
  }
];

const TravelGuides = () => {
  return (
    <section id="guides" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Travel Guides & Tips
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Expert advice, insider tips, and comprehensive guides to help you plan the perfect trip
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {guides.map((guide) => (
            <article
              key={guide.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={guide.image}
                  alt={guide.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-sky-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {guide.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 leading-tight group-hover:text-sky-600 transition-colors">
                  {guide.title}
                </h3>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {guide.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {guide.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <User size={14} />
                      <span>{guide.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{guide.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={14} />
                    <span>{guide.readTime}</span>
                  </div>
                </div>

                {/* Read More Button */}
                <button className="flex items-center space-x-2 text-sky-600 font-semibold hover:text-sky-700 transition-colors group-hover:space-x-3">
                  <span>Read More</span>
                  <ArrowRight size={16} className="transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-20 bg-gradient-to-r from-sky-600 to-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Stay Updated with Travel Tips</h3>
          <p className="text-sky-100 mb-8 text-lg">
            Subscribe to our newsletter and get the latest travel guides, tips, and exclusive deals delivered to your inbox
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-sky-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap">
              Subscribe Now
            </button>
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="bg-transparent border-2 border-sky-600 text-sky-600 hover:bg-sky-600 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default TravelGuides;