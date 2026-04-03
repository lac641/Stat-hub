import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Master Statistics with Premium CBT Learning</h1>
          <p className="text-xl md:text-2xl mb-8">Experience comprehensive Statistics CBT environment with past questions, timed exams, and detailed analytics for STAT 121 and STAT 111.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition duration-300 inline-block">
              Login
            </Link>
            <Link to="/register" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition duration-300 inline-block">
              Sign Up
            </Link>
            <Link to="/admin-login" className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition duration-300 inline-block">
              Admin Login
            </Link>
          </div>
        </div>
      </header>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose Our Statistics Learning Platform?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Real CBT Environment</h3>
              <p className="text-gray-600">Practice in an interface identical to the actual Statistics (STAT 121 & STAT 111) exam.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Past Questions</h3>
              <p className="text-gray-600">Access comprehensive collection of past Statistics (STAT 121 & STAT 111) questions.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Timed Exams</h3>
              <p className="text-gray-600">2-hour countdown timer with automatic submission for STAT 121 & STAT 111.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Progress Tracking</h3>
              <p className="text-gray-600">Monitor your Statistics performance and track improvement.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;