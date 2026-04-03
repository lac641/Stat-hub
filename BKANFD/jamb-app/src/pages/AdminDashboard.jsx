import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LectureNotes from '../pages/LectureNotes';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({ totalUsers: 0, totalPins: 0, usedPins: 0, unusedPins: 0, totalQuestions: 0 });
  const [pins, setPins] = useState([]);
  const [users, setUsers] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [pinCount, setPinCount] = useState(100);
  const [searchPin, setSearchPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');
  const [newQuestion, setNewQuestion] = useState({
    subject: '',
    question: '',
    optionA: '',
    optionB: '',
    optionC: '',
    optionD: '',
    correctAnswer: '',
    year: '',
  });

  const subjects = ['STAT 121', 'STAT 111'];

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const statsRes = await axios.get('http://localhost:5000/api/admin/dashboard', config);
      setStats(statsRes.data);

      const pinsRes = await axios.get('http://localhost:5000/api/admin/pins', config);
      setPins(Array.isArray(pinsRes.data) ? pinsRes.data : []);

      const usersRes = await axios.get('http://localhost:5000/api/admin/users', config);
      setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);

      const questionsRes = await axios.get('http://localhost:5000/api/admin/questions', config);
      setQuestions(Array.isArray(questionsRes.data) ? questionsRes.data : []);
    } catch (err) {
      console.error('Error fetching data:', err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const generatePins = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post('http://localhost:5000/api/admin/pins/generate', { count: parseInt(pinCount) }, config);
      setUploadMessage(`✅ Successfully generated ${pinCount} pins!`);
      setTimeout(() => setUploadMessage(''), 3000);
      fetchData();
    } catch (err) {
      setUploadMessage(`❌ Error: ${err.response?.data?.message || 'Failed to generate pins'}`);
      setTimeout(() => setUploadMessage(''), 3000);
    } finally {
      setLoading(false);
    }
  };

  const exportPinsCSV = () => {
    const csv = [['PIN Code', 'Status', 'Used By', 'Date Used'], ...pins.map(p => [
      p.pinCode,
      p.status,
      p.usedBy?.name || 'N/A',
      p.dateUsed ? new Date(p.dateUsed).toLocaleDateString() : 'N/A'
    ])].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `activation-pins-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const addQuestion = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post('http://localhost:5000/api/admin/questions', newQuestion, config);
      setUploadMessage('✅ Question added successfully!');
      setNewQuestion({
        subject: '',
        question: '',
        optionA: '',
        optionB: '',
        optionC: '',
        optionD: '',
        correctAnswer: '',
        year: '',
      });
      setTimeout(() => setUploadMessage(''), 3000);
      fetchData();
    } catch (err) {
      setUploadMessage(`❌ Error: ${err.response?.data?.message || 'Failed to add question'}`);
      setTimeout(() => setUploadMessage(''), 3000);
    } finally {
      setLoading(false);
    }
  };

  const uploadQuestionsCSV = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' } };
      await axios.post('http://localhost:5000/api/admin/upload-questions', formData, config);
      setUploadMessage(`✅ Questions uploaded successfully!`);
      setTimeout(() => setUploadMessage(''), 3000);
      fetchData();
    } catch (err) {
      setUploadMessage(`❌ Error: ${err.response?.data?.message || 'Failed to upload questions'}`);
      setTimeout(() => setUploadMessage(''), 3000);
    } finally {
      setLoading(false);
      e.target.value = '';
    }
  };

  const uploadLectureNotes = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' } };
      await axios.post('http://localhost:5000/api/admin/upload-lecture-notes', formData, config);
      setUploadMessage(`✅ Lecture notes uploaded successfully!`);
      setTimeout(() => setUploadMessage(''), 3000);
      fetchData();
    } catch (err) {
      setUploadMessage(`❌ Error: ${err.response?.data?.message || 'Failed to upload lecture notes'}`);
      setTimeout(() => setUploadMessage(''), 3000);
    } finally {
      setLoading(false);
      e.target.value = '';
    }
  };

  const deleteUser = async (id) => {
    if (window.confirm('Delete this user?')) {
      try {
        const token = localStorage.getItem('token');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        await axios.delete(`http://localhost:5000/api/admin/users/${id}`, config);
        fetchData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const deleteQuestion = async (id) => {
    if (window.confirm('Delete this question?')) {
      try {
        const token = localStorage.getItem('token');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        await axios.delete(`http://localhost:5000/api/admin/questions/${id}`, config);
        fetchData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const filteredPins = pins.filter(p => p.pinCode?.includes(searchPin));

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Admin Dashboard</h1>

        {uploadMessage && (
          <div className={`mb-4 p-4 rounded-lg text-center font-semibold ${uploadMessage.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {uploadMessage}
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-300">
          {['dashboard', 'pins', 'questions', 'users', 'lecture-notes', 'upload'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-semibold ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-800'}`}
            >
              {tab === 'lecture-notes' ? 'Lecture Notes' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Total Users</h3>
              <p className="text-3xl font-bold text-blue-600">{stats.totalUsers}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Total Pins</h3>
              <p className="text-3xl font-bold text-blue-600">{stats.totalPins}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Used Pins</h3>
              <p className="text-3xl font-bold text-green-600">{stats.usedPins}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Unused Pins</h3>
              <p className="text-3xl font-bold text-orange-600">{stats.unusedPins}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Total Questions</h3>
              <p className="text-3xl font-bold text-purple-600">{stats.totalQuestions || questions.length}</p>
            </div>
          </div>
        )}

        {activeTab === 'pins' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Generate Pins</h2>
              <div className="space-y-3">
                <input
                  type="number"
                  min="1"
                  max="5000"
                  value={pinCount}
                  onChange={(e) => setPinCount(parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Number of pins to generate"
                />
                <p className="text-sm text-gray-600">Generate up to 5000 pins at once</p>
                <button
                  onClick={generatePins}
                  disabled={loading}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
                >
                  {loading ? 'Generating...' : 'Generate Pins'}
                </button>
                <button
                  onClick={exportPinsCSV}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Export as CSV
                </button>
              </div>
            </div>

            <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-800">All Pins ({filteredPins.length})</h2>
                <input
                  type="text"
                  placeholder="Search pin code..."
                  value={searchPin}
                  onChange={(e) => setSearchPin(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="overflow-y-auto max-h-96">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100 sticky top-0">
                    <tr>
                      <th className="px-3 py-2 text-left">PIN Code</th>
                      <th className="px-3 py-2 text-left">Status</th>
                      <th className="px-3 py-2 text-left">Used By</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPins.map(pin => (
                      <tr key={pin._id} className="border-t">
                        <td className="px-3 py-2 font-mono">{pin.pinCode}</td>
                        <td className="px-3 py-2">
                          <span className={`px-2 py-1 text-xs rounded ${pin.status === 'used' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {pin.status}
                          </span>
                        </td>
                        <td className="px-3 py-2">{pin.usedBy?.name || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'questions' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Add Question</h2>
              <form onSubmit={addQuestion} className="space-y-3">
                <select
                  value={newQuestion.subject}
                  onChange={(e) => setNewQuestion({ ...newQuestion, subject: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Subject</option>
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <input
                  type="text"
                  placeholder="Question"
                  value={newQuestion.question}
                  onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Option A"
                  value={newQuestion.optionA}
                  onChange={(e) => setNewQuestion({ ...newQuestion, optionA: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Option B"
                  value={newQuestion.optionB}
                  onChange={(e) => setNewQuestion({ ...newQuestion, optionB: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Option C"
                  value={newQuestion.optionC}
                  onChange={(e) => setNewQuestion({ ...newQuestion, optionC: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Option D"
                  value={newQuestion.optionD}
                  onChange={(e) => setNewQuestion({ ...newQuestion, optionD: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select
                  value={newQuestion.correctAnswer}
                  onChange={(e) => setNewQuestion({ ...newQuestion, correctAnswer: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Correct Answer</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                  <option value="D">D</option>
                </select>
                <input
                  type="number"
                  placeholder="Year"
                  value={newQuestion.year}
                  onChange={(e) => setNewQuestion({ ...newQuestion, year: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition"
                >
                  {loading ? 'Adding...' : 'Add Question'}
                </button>
              </form>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Questions ({questions.length})</h2>
              <div className="overflow-y-auto max-h-96 space-y-2">
                {questions.slice(0, 50).map(q => (
                  <div key={q._id} className="p-3 bg-gray-100 rounded-lg text-sm">
                    <div className="font-semibold text-gray-700">{q.subject}</div>
                    <div className="text-gray-600 mb-2">{q.question.substring(0, 60)}...</div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">Ans: {q.correctAnswer} | {q.year}</span>
                      <button
                        onClick={() => deleteQuestion(q._id)}
                        className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Users ({users.length})</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Email</th>
                    <th className="px-4 py-2 text-left">Pin</th>
                    <th className="px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user._id} className="border-t">
                      <td className="px-4 py-2">{user.name}</td>
                      <td className="px-4 py-2">{user.email}</td>
                      <td className="px-4 py-2 font-mono text-sm">{user.activationPin}</td>
                      <td className="px-4 py-2">
                        <button
                          onClick={() => deleteUser(user._id)}
                          className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'lecture-notes' && (
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Lecture Notes Management</h2>
            <LectureNotes />
          </div>
        )}

        {activeTab === 'upload' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Upload Questions (CSV)</h2>
              <p className="text-sm text-gray-600 mb-4">CSV format: subject,question,optionA,optionB,optionC,optionD,correctAnswer,year</p>
              <label className="block">
                <input
                  type="file"
                  accept=".csv"
                  onChange={uploadQuestionsCSV}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </label>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Upload Lecture Notes (JSON)</h2>
              <p className="text-sm text-gray-600 mb-4">JSON format: {"{subject: string, topics: [...]}"}...</p>
              <label className="block">
                <input
                  type="file"
                  accept=".json"
                  onChange={uploadLectureNotes}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;