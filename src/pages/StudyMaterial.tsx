import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Download, FileText, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { pb } from '../lib/pocketbase';

const StudyMaterial: React.FC = () => {
  const materials = [
    {
      id: 1,
      title: 'JEE Main Physics Notes',
      description: 'Comprehensive physics notes covering all JEE Main topics.',
      type: 'PDF',
      size: '15 MB',
      downloads: '25,432',
      category: 'JEE Main',
      icon: FileText
    },
    {
      id: 2,
      title: 'JEE Advanced Mathematics Notes',
      description: 'Advanced mathematics notes for JEE Advanced preparation.',
      type: 'PDF',
      size: '12 MB',
      downloads: '18,976',
      category: 'JEE Advanced',
      icon: BookOpen
    },
    {
      id: 3,
      title: 'Olympiad Problem Sets',
      description: 'Challenging problem sets for Olympiad preparation with solutions.',
      type: 'PDF',
      size: '8 MB',
      downloads: '10,145',
      category: 'Olympiad',
      icon: FileText
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-yellow-500 to-lime-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Study Materials
          </h1>
          <p className="text-xl text-yellow-100 max-w-3xl mx-auto">
            Access comprehensive study materials, notes, and resources to enhance your learning experience.
          </p>
        </div>
      </section>

      {/* Study Materials Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {pb.authStore.isValid ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {materials.map((material) => {
                const IconComponent = material.icon;
                return (
                  <div key={material.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8">
                    <div className="flex items-center justify-between mb-6">
                      <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {material.category}
                      </span>
                      <IconComponent className="w-8 h-8 text-lime-800" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      {material.title}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {material.description}
                    </p>

                    <div className="space-y-2 mb-6 text-sm text-gray-500">
                      <div className="flex justify-between">
                        <span>Type:</span>
                        <span className="font-medium">{material.type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Size:</span>
                        <span className="font-medium">{material.size}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Downloads:</span>
                        <span className="font-medium">{material.downloads}</span>
                      </div>
                    </div>

                    <button className="w-full bg-yellow-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-yellow-600 transition-colors flex items-center justify-center space-x-2">
                      <Download className="w-5 h-5" />
                      <span>Download</span>
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow p-8 text-center">
              <h3 className="text-2xl font-semibold mb-2">Login Required</h3>
              <p className="text-gray-600 mb-6">Please log in with valid credentials to access study materials.</p>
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

export default StudyMaterial;