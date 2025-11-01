import React from 'react';
import { Video, FileText, Users, Trophy, Clock, Headphones } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Video,
      title: 'Live & Recorded Classes',
      description: 'Access live interactive sessions and recorded lectures anytime, anywhere.',
      color: 'bg-green-600'
    },
    {
      icon: FileText,
      title: 'Study Materials',
      description: 'Comprehensive notes, practice papers, and reference materials.',
      color: 'bg-yellow-500'
    },
    {
      icon: Users,
      title: 'Expert Faculty',
      description: 'Learn from experienced teachers with proven track records.',
      color: 'bg-sky-400'
    },
    {
      icon: Trophy,
      title: 'Mock Tests',
      description: 'Regular assessments and mock tests to track your progress.',
      color: 'bg-lime-800'
    },
    {
      icon: Clock,
      title: 'Flexible Schedule',
      description: 'Study at your own pace with flexible timing options.',
      color: 'bg-green-600'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Get instant help and support whenever you need it.',
      color: 'bg-yellow-500'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose MATHconnect?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide everything you need to succeed in your academic journey with cutting-edge technology and expert guidance.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-600 to-lime-800 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Start Your Journey?
            </h3>
            <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of successful students and take the first step towards achieving your dreams in JEE and Olympiad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors">
                View Pricing
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;