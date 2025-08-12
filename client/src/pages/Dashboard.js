"use client"


import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import NoteCard from "../components/NoteCard";
import { notesAPI } from "../services/api";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await notesAPI.getAllNotes();
        setNotes(response.data);
      } catch (err) {
        setError("Failed to fetch notes. " + (err.response?.data?.message || err.message));
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);

  const handleDeleteNote = async (noteId) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      try {
        await notesAPI.deleteNote(noteId);
        setNotes(notes.filter((note) => note._id !== noteId));
      } catch (err) {
        setError("Failed to delete note. " + (err.response?.data?.message || err.message));
      }
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading your notes...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>My Notes</h1>
        <Link to="/note/new" className="btn btn-primary">
          + New Note
        </Link>
      </div>
      {error && <div className="error-message">{error}</div>}
      <div className="notes-grid">
        {notes.length === 0 ? (
          <div className="no-notes">
            <p>No notes yet. Create your first note!</p>
            <Link to="/note/new" className="btn btn-primary">
              Create Note
            </Link>
          </div>
        ) : (
          notes.map((note) => (
            <NoteCard key={note._id} note={note} onDelete={handleDeleteNote} />
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
