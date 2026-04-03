import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state;

  if (!result) return <div>No result data</div>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-lg w-full text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Exam Completed!</h1>
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-4">Your Score: {result.score.toFixed(2)}%</h2>
          <p className="text-xl text-gray-600">Correct Answers: {result.correct} out of {result.total}</p>
        </div>
        <button
          onClick={() => navigate('/dashboard')}
          className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default ResultPage;