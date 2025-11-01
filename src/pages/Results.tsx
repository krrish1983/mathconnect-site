import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Trophy, Star, TrendingUp } from 'lucide-react';

const Results: React.FC = () => {
  // Performer details removed as requested

  const stats = [
    { label: 'Top 100 Ranks', value: '150+', icon: Trophy, color: 'text-yellow-500' },
    { label: 'Success Rate', value: '95%', icon: TrendingUp, color: 'text-green-600' },
    { label: 'Average Score', value: '85%', icon: Star, color: 'text-sky-400' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-lime-800 to-green-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Results
          </h1>
          <p className="text-xl text-lime-100 max-w-3xl mx-auto">
            Celebrating the success of our students who achieved their dreams with dedication and our guidance.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-8 text-center">
                  <IconComponent className={`w-12 h-12 ${stat.color} mx-auto mb-4`} />
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Performer details removed as requested */}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Results;