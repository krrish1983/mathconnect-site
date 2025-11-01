import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeaturedCourses from '../components/FeaturedCourses';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <FeaturedCourses />
      <Features />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Home;