import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Clock, FileText, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { pb } from '../lib/pocketbase';

const TestSeries: React.FC = () => {
  const testSeries = [
    {
      id: 1,
      title: 'JEE Main Mock Test Series',
      description: 'Complete mock test series for JEE Main preparation with detailed analysis.',
      tests: 25,
      duration: '3 hours each',
      students: '12,345',
      price: '₹2,999',
      originalPrice: '₹4,999',
      category: 'JEE Main'
    },
    {
      id: 2,
      title: 'JEE Advanced Test Series',
      description: 'Advanced level mock tests for JEE Advanced preparation.',
      tests: 20,
      duration: '3 hours each',
      students: '5,432',
      price: '₹3,499',
      originalPrice: '₹5,999',
      category: 'JEE Advanced'
    },
    {
      id: 3,
      title: 'Olympiad Mock Test Series',
      description: 'Challenging mock tests for Olympiad preparation with solutions.',
      tests: 15,
      duration: '2 hours each',
      students: '3,210',
      price: '₹1,999',
      originalPrice: '₹3,499',
      category: 'Olympiad'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-sky-400 to-green-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Test Series
          </h1>
          <p className="text-xl text-sky-100 max-w-3xl mx-auto">
            Practice with our comprehensive test series designed to simulate real exam conditions and boost your confidence.
          </p>
        </div>
      </section>

      {/* Test Series Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {pb.authStore.isValid ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testSeries.map((test) => (
                <div key={test.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8">
                  <div className="mb-6">
                    <span className="bg-sky-400 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {test.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {test.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {test.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-sky-400" />
                      <span className="text-gray-700">{test.tests} Mock Tests</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-green-600" />
                      <span className="text-gray-700">{test.duration}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-yellow-500" />
                      <span className="text-gray-700">{test.students} enrolled</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-green-600">
                        {test.price}
                      </span>
                      <span className="text-lg text-gray-400 line-through">
                        {test.originalPrice}
                      </span>
                    </div>
                  </div>

                  <button className="w-full bg-sky-400 text-white py-3 px-4 rounded-lg font-semibold hover:bg-sky-500 transition-colors">
                    Start Test Series
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow p-8 text-center">
              <h3 className="text-2xl font-semibold mb-2">Login Required</h3>
              <p className="text-gray-600 mb-6">Please log in with valid credentials to access test series.</p>
              <Link to="/admin/login" className="inline-block bg-lime-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-lime-900">
                Go to Login
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TestSeries;