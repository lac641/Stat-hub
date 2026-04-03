import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import LectureNotes from './LectureNotes';
import AIChatbot from '../components/AIChatbot';

const DashboardPage = () => {
  const [scores, setScores] = useState([]);
  const [userName, setUserName] = useState('');
  const [userSubjects, setUserSubjects] = useState([]);
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [isSelectingSubjects, setIsSelectingSubjects] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);
  const [showAllQuestions, setShowAllQuestions] = useState(false);
  const [selectedLectureSubject, setSelectedLectureSubject] = useState(null);
  const [error, setError] = useState('');

  const detailedScores = scores
    .filter(score => {
      try {
        return Array.isArray(score.examDetails) && score.examDetails.length > 0;
      } catch (e) {
        console.error('Error filtering score:', score, e);
        return false;
      }
    })
    .sort((a, b) => {
      try {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        return dateB - dateA;
      } catch (e) {
        console.error('Error sorting scores:', e);
        return 0;
      }
    });
  const navigate = useNavigate();

  const subjectOptions = [
    'STAT 121', 'STAT 111'
  ];

  useEffect(() => {
    const token = localStorage.getItem('token');
    console.log('Dashboard: Token found:', !!token);
    
    if (!token) {
      console.log('Dashboard: No token, redirecting to login');
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        console.log('Dashboard: Fetching user data and scores...');
        const config = { headers: { Authorization: `Bearer ${token}` } };

        // Fetch user profile to get selected subjects and name
        const userRes = await axios.get('http://localhost:5000/api/auth/profile', config);
        const subjects = userRes.data.subjects || [];
        const name = userRes.data.name || userRes.data.email || 'User';
        setUserName(name);
        setUserSubjects(subjects);
        
        // If no subjects selected, show subject selection
        if (subjects.length === 0) {
          setIsSelectingSubjects(true);
        }

        // Fetch scores
        const scoresRes = await axios.get('http://localhost:5000/api/exam/scores', config);
        console.log('Dashboard: Scores fetched successfully:', scoresRes.data);
        console.log('Dashboard: First score details:', scoresRes.data[0]);
        setScores(scoresRes.data);
      } catch (err) {
        console.error('Dashboard: Error fetching data:', err);
        // If token is invalid or absent, force login
        if (err.response?.status === 401 || err.response?.status === 403) {
          localStorage.removeItem('token');
          navigate('/login');
          return;
        }

        // Generic API errors: allow subject selection (so user can try to save again)
        setScores([]);
        setUserSubjects([]);
        setIsSelectingSubjects(true);
      }
    };
    fetchData();
  }, [navigate]);

  const handleSubjectChange = (subject) => {
    const updatedSubjects = selectedSubjects.includes(subject)
      ? selectedSubjects.filter(s => s !== subject)
      : [...selectedSubjects, subject];
    setSelectedSubjects(updatedSubjects);
  };

  const saveSubjects = async () => {
    if (selectedSubjects.length !== 2) {
      setError('Please select exactly 2 Statistics courses');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      setError('Your session has expired. Please log in again.');
      navigate('/login');
      return;
    }

    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      await axios.put(
        'http://localhost:5000/api/auth/profile',
        { subjects: selectedSubjects },
        config
      );
      
      setUserSubjects(selectedSubjects);
      setIsSelectingSubjects(false);
      setError('');
    } catch (err) {
      console.error('Error saving subjects:', err);
      setError(err.response?.data?.message || 'Failed to save subjects. Please try again.');
    }
  };

  const startExam = (subject) => {
    navigate('/exam', { state: { subject } });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const viewExamDetails = (score) => {
    setSelectedExam(score);
  };

  const closeExamDetails = () => {
    setSelectedExam(null);
  };

  const toggleAllQuestions = () => {
    setShowAllQuestions(!showAllQuestions);
  };

  if (isSelectingSubjects) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl w-full">
          <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Select Your Subjects</h1>
          <p className="text-center text-gray-600 mb-6">Choose exactly 2 Statistics courses (STAT 121 or STAT 111)</p>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            {subjectOptions.map(subject => (
              <label key={subject} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedSubjects.includes(subject)}
                  onChange={() => handleSubjectChange(subject)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-lg font-medium">{subject}</span>
              </label>
            ))}
          </div>
          
          {selectedSubjects.length > 0 && (
            <p className="text-center text-gray-600 mb-4">
              Selected: {selectedSubjects.length} subject{selectedSubjects.length !== 1 ? 's' : ''}
            </p>
          )}
          
          <button 
            onClick={saveSubjects}
            disabled={selectedSubjects.length !== 2}
            className={`w-full py-3 rounded-lg font-semibold transition duration-300 ${
              selectedSubjects.length === 2 
                ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                : 'bg-gray-400 text-gray-200 cursor-not-allowed'
            }`}
          >
            {selectedSubjects.length === 2 ? 'Save Subjects & Continue' : `Select ${2 - selectedSubjects.length} more subject${2 - selectedSubjects.length !== 1 ? 's' : ''}`}
          </button>
          
          {error && <p className="text-red-500 text-center mt-4">{error}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-4xl font-bold">Welcome, {userName}! 👋</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold transition duration-300"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto py-12 px-4">
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Select Subject to Start Exam</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {userSubjects.map(subject => (
              <button
                key={subject}
                onClick={() => startExam(subject)}
                className="bg-white hover:bg-blue-50 text-gray-800 font-semibold py-6 px-4 rounded-lg shadow-md hover:shadow-lg transition duration-300 border border-gray-200"
              >
                {subject}
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Previous Scores</h2>
          {scores.length > 0 ? (
            <div className="space-y-8">
              {/* Passed Exams */}
              <div>
                <h3 className="text-2xl font-semibold text-green-600 mb-4">Passed Exams</h3>
                {scores.filter(score => score.score >= 50).length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {scores.filter(score => score.score >= 50).map((score, index) => (
                      <div 
                        key={index} 
                        className="bg-green-50 border border-green-200 p-6 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition duration-300"
                        onClick={() => viewExamDetails(score)}
                      >
                        <h4 className="text-xl font-semibold text-gray-800 mb-2">{score.subject}</h4>
                        <p className="text-2xl font-bold text-green-600">{score.score.toFixed(2)}%</p>
                        <p className="text-gray-600">Correct: {score.correct}/{score.totalQuestions}</p>
                        <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                          Passed
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-gray-600">No passed exams yet.</p>
                )}
              </div>

              {/* Failed Exams */}
              <div>
                <h3 className="text-2xl font-semibold text-red-600 mb-4">Failed Exams</h3>
                {scores.filter(score => score.score < 50).length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {scores.filter(score => score.score < 50).map((score, index) => (
                      <div 
                        key={index} 
                        className="bg-red-50 border border-red-200 p-6 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition duration-300"
                        onClick={() => viewExamDetails(score)}
                      >
                        <h4 className="text-xl font-semibold text-gray-800 mb-2">{score.subject}</h4>
                        <p className="text-2xl font-bold text-red-600">{score.score.toFixed(2)}%</p>
                        <p className="text-gray-600">Correct: {score.correct}/{score.totalQuestions}</p>
                        <span className="inline-block mt-2 px-3 py-1 bg-red-100 text-red-800 text-sm font-medium rounded-full">
                          Failed
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-gray-600">No failed exams.</p>
                )}
              </div>
            </div>
          ) : (
            <p className="text-center text-gray-600 text-lg">No scores yet. Take an exam to see your results!</p>
          )}
        </section>

        {/* All Recent Questions Section */}
        <section className="mb-12">
          <div className="flex justify-center mb-8">
            <button
              onClick={toggleAllQuestions}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition duration-300"
            >
              {showAllQuestions ? 'Hide All Questions' : 'Show All Recent Questions'}
            </button>
          </div>

          {showAllQuestions && (
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">All Recent Questions</h2>

              {scores.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600 text-lg">No scores are available yet. Complete an exam first.</p>
                </div>
              ) : detailedScores.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">📝</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">No detailed question answers found</h3>
                  <p className="text-gray-600 mb-4">Your current score history exists, but detailed question data was not stored for these exams.</p>
                  <p className="text-sm text-gray-500">Take a new exam to activate full question-by-question review.</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {detailedScores.map((score, scoreIndex) => (
                    <div key={scoreIndex} className="bg-white rounded-lg shadow-md p-6">
                      <div className="border-b pb-4 mb-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">
                          {score && score.subject ? score.subject : 'Unknown'} - {score && score.date ? new Date(score.date).toLocaleDateString() : 'No date'}
                        </h3>
                        <div className="flex items-center space-x-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${score.score >= 50 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {score.score >= 50 ? 'Passed' : 'Failed'} - {score.score ? score.score.toFixed(2) : '0'}%
                          </span>
                          <span className="text-gray-600">Correct: {score.correct || 0}/{score.totalQuestions || 0}</span>
                        </div>
                      </div>

                      <div className="space-y-6">
                        {Array.isArray(score.examDetails) && score.examDetails.map((detail, questionIndex) => (
                          <div key={questionIndex} className="border rounded-lg p-4">
                            <h4 className="font-semibold text-lg mb-3">
                              Question {questionIndex + 1}: {detail && detail.question ? detail.question : 'No question text'}
                            </h4>
                            <div className="space-y-2">
                              {Array.isArray(detail.options) && detail.options.map((option, optIndex) => {
                                const isUserAnswer = detail.userAnswer === optIndex;
                                const isCorrectAnswer = detail.correctAnswer === optIndex;

                                let bgColor = 'bg-white';
                                let textColor = 'text-gray-700';
                                let borderColor = 'border-gray-200';

                                if (isCorrectAnswer) {
                                  bgColor = 'bg-green-100';
                                  textColor = 'text-green-800';
                                  borderColor = 'border-green-300';
                                } else if (isUserAnswer && !detail.isCorrect) {
                                  bgColor = 'bg-red-100';
                                  textColor = 'text-red-800';
                                  borderColor = 'border-red-300';
                                }

                                return (
                                  <div key={optIndex} className={`p-3 border rounded-lg ${bgColor} ${textColor} ${borderColor}`}>
                                    <span className="font-medium">{String.fromCharCode(65 + optIndex)}. {option}</span>
                                    {isCorrectAnswer && <span className="ml-2 text-green-600 font-bold">✓ Correct Answer</span>}
                                    {isUserAnswer && !detail.isCorrect && <span className="ml-2 text-red-600 font-bold">✗ Your Answer</span>}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Exam Details Modal */}
      {selectedExam && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">
                  {selectedExam.subject} Exam Review
                </h2>
                <button
                  onClick={closeExamDetails}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              <div className="mt-4 flex items-center space-x-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  selectedExam.score >= 50 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {selectedExam.score >= 50 ? 'Passed' : 'Failed'}
                </span>
                <span className="text-lg font-semibold">
                  Score: {selectedExam.score.toFixed(2)}%
                </span>
                <span className="text-gray-600">
                  Correct: {selectedExam.correct}/{selectedExam.totalQuestions}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              {selectedExam.examDetails ? (
                <div className="space-y-6">
                  {selectedExam.examDetails.map((detail, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <h3 className="font-semibold text-lg mb-3">
                        Question {index + 1}: {detail.question}
                      </h3>
                      <div className="space-y-2">
                        {detail.options.map((option, optIndex) => {
                          const isUserAnswer = detail.userAnswer === optIndex;
                          const isCorrectAnswer = detail.correctAnswer === optIndex;
                          
                          let bgColor = 'bg-white';
                          let textColor = 'text-gray-700';
                          let borderColor = 'border-gray-200';
                          
                          if (isCorrectAnswer) {
                            bgColor = 'bg-green-100';
                            textColor = 'text-green-800';
                            borderColor = 'border-green-300';
                          } else if (isUserAnswer && !detail.isCorrect) {
                            bgColor = 'bg-red-100';
                            textColor = 'text-red-800';
                            borderColor = 'border-red-300';
                          }
                          
                          return (
                            <div
                              key={optIndex}
                              className={`p-3 border rounded-lg ${bgColor} ${textColor} ${borderColor}`}
                            >
                              <span className="font-medium">
                                {String.fromCharCode(65 + optIndex)}. {option}
                              </span>
                              {isCorrectAnswer && (
                                <span className="ml-2 text-green-600 font-bold">✓ Correct Answer</span>
                              )}
                              {isUserAnswer && !detail.isCorrect && (
                                <span className="ml-2 text-red-600 font-bold">✗ Your Answer</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">📚</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Detailed Review Not Available
                  </h3>
                  <p className="text-gray-600 mb-4">
                    This exam was taken before the detailed review feature was added.
                  </p>
                  <p className="text-sm text-gray-500">
                    Future exams will include full question-by-question analysis with your answers highlighted.
                  </p>
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <p className="text-blue-800 font-medium">
                      💡 Tip: Take a new exam to see the detailed review feature in action!
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Lecture Notes Section */}
      <div className="max-w-6xl mx-auto py-12 px-4">
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Study Materials & Lecture Notes</h2>
          {userSubjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {userSubjects.map((subject) => (
                <button
                  key={subject}
                  onClick={() => setSelectedLectureSubject(subject)}
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300"
                >
                  <h3 className="text-xl font-bold mb-2">{subject}</h3>
                  <p className="text-sm">📚 View lecture notes & study materials</p>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-600">Select your subjects to access lecture notes.</p>
          )}
        </section>
      </div>

      {/* Lecture Notes Modal */}
      {selectedLectureSubject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Study Materials</h2>
                <button
                  onClick={() => setSelectedLectureSubject(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="p-6">
              <LectureNotes subject={selectedLectureSubject} isEmbedded={true} />
            </div>
          </div>
        </div>
      )}

      {/* AI Chatbot */}
      <AIChatbot />
    </div>
  );
};

export default DashboardPage;