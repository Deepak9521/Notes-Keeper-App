"use client"

import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { notesAPI } from "../services/api"
import "../styles/NoteForm.css"

/**
 * NoteForm page component
 * Handles both creating new notes and editing existing ones
 */
const NoteForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    tags: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditing = Boolean(id)

  const fetchNote = async () => {
    try {
      setLoading(true)
      const response = await notesAPI.getNoteById(id)
      const note = response.data
      setFormData({
        title: note.title,
        content: note.content,
        tags: note.tags ? note.tags.join(", ") : "",
      })
    } catch (error) {
      setError("Failed to fetch note")
      console.error("Error fetching note:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isEditing) {
      fetchNote()
    }
  }, [id, isEditing])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const noteData = {
        title: formData.title,
        content: formData.content,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0),
      }

      if (isEditing) {
        await notesAPI.updateNote(id, noteData)
      } else {
        await notesAPI.createNote(noteData)
      }

      navigate("/dashboard")
    } catch (error) {
      setError(error.response?.data?.message || "Failed to save note")
    } finally {
      setLoading(false)
    }
  }

  if (loading && isEditing) {
    return (
      <div className="note-form-container">
        <div className="loading">Loading note...</div>
      </div>
    )
  }

  return (
    <div className="note-form-container">
      <div className="note-form-card">
        <h2>{isEditing ? "Edit Note" : "Create New Note"}</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="note-form">
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter note title"
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              required
              placeholder="Write your note content here..."
              rows="10"
            />
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags</label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="Enter tags separated by commas (e.g., work, personal, ideas)"
            />
            <small className="form-help">Separate multiple tags with commas</small>
          </div>

          <div className="form-actions">
            <button type="button" onClick={() => navigate("/dashboard")} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving..." : isEditing ? "Update Note" : "Create Note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default NoteForm
