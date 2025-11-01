import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Arjun Sharma',
      role: 'JEE Advanced AIR 45',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      content: 'MATHconnect helped me crack JEE Advanced with their excellent teaching methodology and comprehensive study materials. The mock tests were particularly helpful.',
      rating: 5,
      exam: 'JEE Advanced'
    },
    {
      id: 2,
      name: 'Priya Patel',
      role: 'Olympiad Gold Medalist',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      content: 'The Olympiad preparation was amazing! The challenging problems and detailed solutions helped me achieve a gold medal. Highly recommended!',
      rating: 5,
      exam: 'Olympiad'
    },
    {
      id: 3,
      name: 'Rahul Kumar',
      role: 'JEE Main AIR 234',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      content: 'The JEE Main preparation was excellent. The study materials and regular tests helped me score well. Highly recommended!',
      rating: 5,
      exam: 'JEE Main'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from our successful students who achieved their dreams with MATHconnect.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gradient-to-br from-green-50 to-lime-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6">
                <Quote className="w-8 h-8 text-green-600 opacity-20" />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-green-600 font-medium">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Exam Badge */}
              <div className="absolute top-6 left-6">
                <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  {testimonial.exam}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
              50,000+
            </div>
            <div className="text-gray-600">Happy Students</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-yellow-500 mb-2">
              95%
            </div>
            <div className="text-gray-600">Success Rate</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-sky-400 mb-2">
              500+
            </div>
            <div className="text-gray-600">Top Ranks</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-lime-800 mb-2">
              10+
            </div>
            <div className="text-gray-600">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;