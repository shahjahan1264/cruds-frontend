import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getNotes, createNote, deleteNote, updateNote } from '../services/Api';
import './NotesPage.css';

function NotesPage() {
  const navigate = useNavigate();

  // State
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: "", content: "" });
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch notes on mount
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
      const token = localStorage.getItem("token");
  if (!token) {
    console.warn("No token found. Skipping fetchNotes.");
    return;
  }   
    try {
      const res = await getNotes();
      setNotes(res.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to fetch notes.");
       if (err.response?.status === 401) {
      setError("You are not authorized. Please log in.");
    } else {
      setError("An unexpected error occurred while fetching notes.");
    }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title) {
      return setError("Title is required");
    }

    try {
      if (editingId) {
        await updateNote(editingId, form);
      } else {
        await createNote(form);
      }

     
      setForm({ title: "", content: "" });
      setEditingId(null);
      fetchNotes();
    } catch (err) {
      setError("Failed to save note");
    }
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setForm({ title: note.title, content: note.content });
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm({ title: "", content: "" });
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      setNotes(notes.filter(note => note.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className='notes-container' style={{ padding: 20 }}>
      <h2>Your Notes</h2>
      <button onClick={handleLogout} className='logout-button' style={{ float: "right" }}>Logout</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit} className="note-form" style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <br />
        <textarea
          placeholder="Content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />
        <br />
        <button type="submit">
          {editingId ? "Update Note" : "Add Note"}
        </button>

        {editingId && (
          <button type="button" onClick={handleCancel} className='cancel' style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        )}
      </form>

      <ul>
        {notes.map(note => (
          <li key={note.id} className='note-item' style={{ marginBottom: 10 }}>
            <strong>{note.title}</strong>
            <p>{note.content}</p>
            <button className='edit' onClick={() => handleEdit(note)}>Edit</button>
            <button className='delete'
              onClick={() => handleDelete(note.id)}
              style={{ marginLeft: "5px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotesPage;
