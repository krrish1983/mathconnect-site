import React from 'react';
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './src/pages/Home';
import Courses from './src/pages/Courses';
import TestSeries from './src/pages/TestSeries';
import StudyMaterial from './src/pages/StudyMaterial';
import Results from './src/pages/Results';
import About from './src/pages/About';
import Contact from './src/pages/Contact';
import NotFound from './src/pages/NotFound';
import AdminLogin from './src/pages/admin/AdminLogin';
import AdminLayout from './src/pages/admin/AdminLayout';
import AdminUploads from './src/pages/admin/Uploads';
import AdminQuestions from './src/pages/admin/QuestionBank';
import AdminCreateTest from './src/pages/admin/CreateTest';

const App: React.FC = () => {
  return (
    <Theme appearance="inherit" radius="large" scaling="100%">
      <Router>
        <main className="min-h-screen font-inter">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/test-series" element={<TestSeries />} />
            <Route path="/study-material" element={<StudyMaterial />} />
            <Route path="/results" element={<Results />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Admin */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminLayout />}> 
              <Route index element={<AdminUploads />} />
              <Route path="uploads" element={<AdminUploads />} />
              <Route path="questions" element={<AdminQuestions />} />
              <Route path="tests" element={<AdminCreateTest />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            newestOnTop
            closeOnClick
            pauseOnHover
          />
        </main>
      </Router>
    </Theme>
  );
}

export default App;
