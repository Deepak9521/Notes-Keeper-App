"use client"
import { Link } from "react-router-dom"
import "../styles/NoteCard.css"

/**
 * NoteCard component to display individual note preview
 * Shows title, content preview, tags, and action buttons
 */
const NoteCard = ({ note, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content
    return content.substring(0, maxLength) + "..."
  }

  return (
    <div className="note-card">
      <div className="note-header">
        <h3 className="note-title">{note.title}</h3>
        <span className="note-date">{formatDate(note.updatedAt)}</span>
      </div>

      <p className="note-content">{truncateContent(note.content)}</p>

      {note.tags && note.tags.length > 0 && (
        <div className="note-tags">
          {note.tags.map((tag, index) => (
            <span key={index} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="note-actions">
        <Link to={`/note/edit/${note._id}`} className="btn btn-edit">
          Edit
        </Link>
        <button onClick={() => onDelete(note._id)} className="btn btn-delete">
          Delete
        </button>
      </div>
    </div>
  )
}

export default NoteCard
