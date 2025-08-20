import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    location: 'New York, USA',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    text: 'Absolutely incredible experience! The team at Wanderlust Travel took care of every detail. My trip to Bali was perfectly organized and exceeded all expectations. The local guides were knowledgeable and friendly.',
    trip: 'Bali Cultural Experience'
  },
  {
    id: 2,
    name: 'Michael Chen',
    location: 'Toronto, Canada',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    text: 'The European Grand Tour was a dream come true. Every city, every hotel, every meal was perfectly planned. I felt like a VIP throughout the entire journey. Highly recommend Wanderlust Travel!',
    trip: 'European Grand Tour'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    location: 'Los Angeles, USA',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    text: 'My honeymoon in the Maldives was pure magic. The overwater villa, the sunset dinners, the snorkeling tours - everything was flawless. Thank you for making our special trip so memorable!',
    trip: 'Maldives Honeymoon Package'
  },
  {
    id: 4,
    name: 'David Thompson',
    location: 'London, UK',
    avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    text: 'As a frequent traveler, I can confidently say Wanderlust Travel provides exceptional service. Their attention to detail and personalized recommendations made my Tokyo adventure unforgettable.',
    trip: 'Tokyo Discovery Tour'
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-sky-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            What Our Travelers Say
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say about their experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6">
                <Quote className="text-sky-200" size={40} />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 leading-relaxed mb-6 text-lg italic">
                "{testimonial.text}"
              </p>

              {/* Trip Info */}
              <div className="text-sm text-sky-600 font-medium mb-6 bg-sky-50 px-3 py-1 rounded-full inline-block">
                {testimonial.trip}
              </div>

              {/* Customer Info */}
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-sky-100"
                />
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">{testimonial.name}</h4>
                  <p className="text-gray-600">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-white rounded-2xl shadow-lg p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-sky-600 mb-2">50,000+</div>
              <div className="text-gray-600 font-medium">Happy Travelers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-sky-600 mb-2">4.9/5</div>
              <div className="text-gray-600 font-medium">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-sky-600 mb-2">150+</div>
              <div className="text-gray-600 font-medium">Countries</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-sky-600 mb-2">98%</div>
              <div className="text-gray-600 font-medium">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;