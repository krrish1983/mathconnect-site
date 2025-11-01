import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Users, Award, BookOpen, Target } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, from course content to student support.'
    },
    {
      icon: Users,
      title: 'Student-Centric',
      description: 'Our students are at the heart of everything we do. Their success is our success.'
    },
    {
      icon: BookOpen,
      title: 'Innovation',
      description: 'We continuously innovate our teaching methods and technology to enhance learning.'
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'We maintain the highest standards of quality in our courses and educational content.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-lime-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About MATHconnect
          </h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            Empowering students to achieve their academic dreams through expert guidance and innovative learning solutions.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At MATHconnect, we believe that every student has the potential to achieve greatness. 
                Our mission is to provide world-class education that empowers students to excel in 
                competitive exams and build successful careers.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We combine traditional teaching wisdom with modern technology to create an 
                engaging and effective learning experience that prepares students for the challenges ahead.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Students learning"
                className="rounded-2xl shadow-lg"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className={`w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;