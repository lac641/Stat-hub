import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './LectureNotes.css';

const LectureNotes = ({ subject: propSubject, isEmbedded = false }) => {
  const [notes, setNotes] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(propSubject || 'STAT 121');
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    subject: propSubject || 'STAT 121'
  });
  const [selectedImages, setSelectedImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (propSubject) {
      setSelectedSubject(propSubject);
    }
  }, [propSubject]);

  const fetchNotes = useCallback(async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `http://localhost:5000/api/lecture-notes/subject/${selectedSubject}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNotes(response.data);
    } catch (err) {
      setError('Failed to fetch notes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selectedSubject]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedImages(files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Title and content are required');
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const formDataToSend = new FormData();

      formDataToSend.append('title', formData.title);
      formDataToSend.append('content', formData.content);
      formDataToSend.append('subject', formData.subject);

      selectedImages.forEach(image => {
        formDataToSend.append('images', image);
      });

      if (editingNote) {
        await axios.put(
          `http://localhost:5000/api/lecture-notes/${editingNote._id}`,
          formDataToSend,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(
          'http://localhost:5000/api/lecture-notes',
          formDataToSend,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      setFormData({ title: '', content: '', subject: selectedSubject });
      setSelectedImages([]);
      setShowForm(false);
      setEditingNote(null);
      fetchNotes();
    } catch (err) {
      setError('Failed to save note');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setFormData({
      title: note.title,
      content: note.content,
      subject: note.subject
    });
    setSelectedImages([]);
    setShowForm(true);
  };

  const handleDelete = async (noteId) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      await axios.delete(
        `http://localhost:5000/api/lecture-notes/${noteId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchNotes();
    } catch (err) {
      setError('Failed to delete note');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteImage = async (noteId, imageIndex) => {
    if (!window.confirm('Are you sure you want to delete this image?')) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete(
        `http://localhost:5000/api/lecture-notes/${noteId}/image/${imageIndex}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchNotes();
    } catch (err) {
      setError('Failed to delete image');
      console.error(err);
    }
  };

  const resetForm = () => {
    setFormData({ title: '', content: '', subject: selectedSubject });
    setSelectedImages([]);
    setEditingNote(null);
    setShowForm(false);
    setError('');
  };

  return (
    <div className="lecture-notes-container">
      {!isEmbedded && (
        <div className="lecture-notes-header">
          <h1>Lecture Notes</h1>
          <div className="subject-selector">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              <option value="STAT 121">STAT 121</option>
              <option value="STAT 111">STAT 111</option>
            </select>
          </div>
          <button
            className="add-note-btn"
            onClick={() => setShowForm(true)}
          >
            Add New Note
          </button>
        </div>
      )}

      {isEmbedded && (
        <div className="embedded-header">
          <h2>Study Materials - {selectedSubject}</h2>
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      {showForm && !isEmbedded && (
        <div className="note-form-overlay">
          <div className="note-form">
            <h2>{editingNote ? 'Edit Note' : 'Add New Note'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title:</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Subject:</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                >
                  <option value="STAT 121">STAT 121</option>
                  <option value="STAT 111">STAT 111</option>
                </select>
              </div>

              <div className="form-group">
                <label>Content:</label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  rows="10"
                  required
                />
              </div>

              <div className="form-group">
                <label>Images (optional):</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                />
                {selectedImages.length > 0 && (
                  <div className="selected-images">
                    {selectedImages.map((image, index) => (
                      <span key={index} className="image-name">
                        {image.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="form-actions">
                <button type="submit" disabled={loading}>
                  {loading ? 'Saving...' : (editingNote ? 'Update' : 'Add Note')}
                </button>
                <button type="button" onClick={resetForm}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="notes-list">
        {loading && notes.length === 0 ? (
          <div className="loading">Loading notes...</div>
        ) : notes.length === 0 ? (
          <div className="no-notes">No notes found for {selectedSubject}</div>
        ) : (
          notes.map(note => (
            <div key={note._id} className="note-card">
              <div className="note-header">
                <h3>{note.title}</h3>
                {!isEmbedded && (
                  <div className="note-actions">
                    <button onClick={() => handleEdit(note)}>Edit</button>
                    <button onClick={() => handleDelete(note._id)}>Delete</button>
                  </div>
                )}
              </div>

              <div className="note-meta">
                <span className="subject">{note.subject}</span>
                <span className="date">
                  {new Date(note.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="note-content">
                {note.content.split('\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {note.images && note.images.length > 0 && (
                <div className="note-images">
                  {note.images.map((image, index) => (
                    <div key={index} className="image-container">
                      <img
                        src={`http://localhost:5000/uploads/${image.filename || image.path}`}
                        alt={image.originalName}
                        className="note-image"
                      />
                      {!isEmbedded && (
                        <button
                          className="delete-image-btn"
                          onClick={() => handleDeleteImage(note._id, index)}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default LectureNotes;