import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ExamPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const subject = location.state?.subject;

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(() => {
    const savedTime = localStorage.getItem('examTimeLeft');
    return savedTime ? parseInt(savedTime) : 7200;
  }); // 2 hours in seconds
  const [examStarted, setExamStarted] = useState(false);

  const submitExam = useCallback(async () => {
    console.log('Submitting exam...');
    console.log('Answers:', answers);
    console.log('Subject:', subject);
    
    try {
      const token = localStorage.getItem('token');
      console.log('Token exists:', !!token);
      
      const config = { headers: { Authorization: `Bearer ${token}` } };
      console.log('Making API call to submit exam...');
      
      const res = await axios.post('http://localhost:5000/api/exam/submit', { answers, subject }, config);
      console.log('Submit response:', res.data);
      
      localStorage.removeItem('examTimeLeft');
      navigate('/result', { state: res.data });
    } catch (err) {
      console.error('Submit exam error:', err);
      console.error('Error response:', err.response?.data);
    }
  }, [answers, subject, navigate]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (questionIndex, answer) => {
    setAnswers({ ...answers, [questionIndex]: answer });
  };

  const goToQuestion = (index) => {
    setCurrentQuestion(index);
  };

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const res = await axios.get(`http://localhost:5000/api/exam/questions?subject=${subject}`, config);
        setQuestions(res.data);
        setExamStarted(true);
      } catch (err) {
        console.error(err);
      }
    };
    fetchQuestions();
  }, [subject]);

  useEffect(() => {
    if (examStarted && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
        localStorage.setItem('examTimeLeft', timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      submitExam();
    }
  }, [timeLeft, examStarted, submitExam]);

  if (questions.length === 0) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-xl">Loading...</div>
    </div>
  );

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className={`bg-blue-600 text-white py-4 px-6 flex justify-between items-center ${timeLeft < 600 ? 'bg-red-600' : ''}`}>
        <div className="text-xl font-bold">
          Time Left: {formatTime(timeLeft)}
        </div>
        <h2 className="text-2xl font-bold">{subject} Exam</h2>
      </div>

      <div className="flex flex-1 flex-col lg:flex-row">
        <div className="flex-1 p-6">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-6">Question {currentQuestion + 1}</h3>
            <p className="text-lg mb-6 leading-relaxed">{question.question}</p>
            <div className="space-y-4">
              {['A', 'B', 'C', 'D'].map(option => (
                <label key={option} className="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer transition duration-200">
                  <input
                    type="radio"
                    name={`question-${currentQuestion}`}
                    value={option}
                    checked={answers[currentQuestion] === option}
                    onChange={() => handleAnswer(currentQuestion, option)}
                    className="mr-4"
                  />
                  <span className="font-semibold mr-3">{option}.</span>
                  <span>{question[`option${option}`]}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full lg:w-80 p-6">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="grid grid-cols-5 gap-2 mb-6">
              {questions.map((_, index) => (
                <button
                  key={index}
                  className={`p-3 rounded font-semibold transition duration-200 ${
                    answers[index] ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'
                  }`}
                  onClick={() => goToQuestion(index)}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 border-t border-gray-200 flex justify-between items-center">
        <button
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
          className="px-6 py-3 bg-gray-500 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition duration-200"
        >
          Previous
        </button>
        <button
          onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
          disabled={currentQuestion === questions.length - 1}
          className="px-6 py-3 bg-gray-500 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition duration-200"
        >
          Next
        </button>
        <button
          onClick={submitExam}
          className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200 font-semibold"
        >
          Submit Exam
        </button>
      </div>
    </div>
  );
};

export default ExamPage;