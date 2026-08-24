function NoteCard({ note, onEdit, onDelete }) {
  return (
    <article className="note-card">
      <div className="note-top">
        <span className="category">{note.category}</span>
        <span className="note-date">{note.date}</span>
      </div>

      <h3>{note.title}</h3>
      <p>{note.content}</p>

      <div className="note-actions">
        <button className="small-btn" onClick={() => onEdit(note)}>
          Edit
        </button>
        <button className="small-btn delete" onClick={() => onDelete(note.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default NoteCard;