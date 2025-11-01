import React from 'react';
import { Clock, Users, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeaturedCourses: React.FC = () => {
  const courses = [
    {
      id: 1,
      title: 'JEE Main Complete Course',
      description: 'Comprehensive preparation for JEE Main with expert faculty and proven methodology.',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
price: '₹1,999/-',
      originalPrice: '₹25,999',
      duration: '12 months',
      students: '15,234',
      rating: 4.8,
      category: 'JEE',
      sections: ['Lecture Notes', 'Mind Maps', 'Test Series (Chapter Wise, Part Test, Full Test)']
    },
    {
      id: 2,
      title: 'JEE Advanced Mathematics',
      description: 'Advanced mathematics concepts for JEE Advanced.',
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
price: '₹3,999/-',
      originalPrice: '₹18,999',
      duration: '10 months',
      students: '9,876',
      rating: 4.8,
      category: 'JEE',
      sections: ['Lecture Notes', 'Mind Maps', 'Test Series (Chapter Wise, Part Test, Full Test)']
    },
    {
      id: 3,
      title: 'Olympiad Preparation Course',
      description: 'Complete preparation for Mathematics Olympiad with challenging problems and solutions.',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
price: '₹1,999/-',
      originalPrice: '₹11,999',
      duration: '12 months',
      students: '13,567',
      rating: 4.5,
      category: 'Olympiad',
      sections: ['Lecture Notes', 'Mind Maps', 'Test Series (Chapter Wise, Part Test, Full Test)']
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Courses
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our most popular courses designed by expert educators to help you achieve your academic goals.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border">
              {/* Course Image */}
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {course.category}
                  </span>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {course.description}
                </p>

                {/* Course Sections */}
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Course Sections:</h4>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    {course.sections.map((section, idx) => (
                      <li key={idx}>{section}</li>
                    ))}
                  </ul>
                </div>

                {/* Course Stats */}
                <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{course.students}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    <span>{course.rating}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-green-600">
                      {course.price}
                    </span>
                    <span className="text-lg text-gray-400 line-through">
                      {course.originalPrice}
                    </span>
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  to={`/courses/${course.id}`}
                  className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Enroll Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            to="/courses"
            className="inline-flex items-center space-x-2 bg-lime-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-lime-900 transition-colors"
          >
            <span>View All Courses</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;