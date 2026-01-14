import { useState } from 'react';

const NotesItem = ({ note, onDeleteNote, onEditNote }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);

  // Save edited note
  const handleSave = () => {
    if (editTitle.trim() && editContent.trim()) {
      onEditNote(note.id, editTitle, editContent);
      setIsEditing(false);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setEditTitle(note.title);
    setEditContent(note.content);
    setIsEditing(false);
  };

  // Confirm before deleting
  const handleDelete = () => {
    const confirmed = window.confirm('Are you sure you want to delete this note?');
    if (confirmed) {
      onDeleteNote(note.id);
    }
  };

  return (
    <div className="notes-item">
      {isEditing ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            rows="4"
          />
          <div className="action-buttons">
            <button onClick={handleSave} className="save-btn">
              Save
            </button>
            <button onClick={handleCancel} className="cancel-btn">
              Cancel
            </button>
            <button onClick={handleDelete} className="delete-btn">
              Delete
            </button>
          </div>
        </>
      ) : (
        <>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <div className="action-buttons">
            <button onClick={() => setIsEditing(true)} className="edit-btn">
              Edit
            </button>
            <button onClick={handleDelete} className="delete-btn">
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default NotesItem;
