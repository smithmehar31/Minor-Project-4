import { useEffect, useState } from "react";
import NoteCard from "./NoteCard";

function NotesApp() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (e) => {
    e.preventDefault();

    if (title.trim() === "" || content.trim() === "") return;

    const newNote = {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      category,
      date: new Date().toLocaleString()
    };

    setNotes([newNote, ...notes]);
    clearForm();
  };

  const clearForm = () => {
    setTitle("");
    setContent("");
    setCategory("General");
    setEditingId(null);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const updateNote = (e) => {
    e.preventDefault();

    if (title.trim() === "" || content.trim() === "") return;

    setNotes(
      notes.map((note) =>
        note.id === editingId
          ? {
              ...note,
              title: title.trim(),
              content: content.trim(),
              category,
              date: new Date().toLocaleString()
            }
          : note
      )
    );

    clearForm();
  };

  const filteredNotes = notes.filter((note) => {
    const text = `${note.title} ${note.content} ${note.category}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <section>
      <div className="section-heading">
        <div>
          <h2>My Notes</h2>
          <p>Write down ideas, reminders and important information.</p>
        </div>
        <span className="note-count">{notes.length} Notes</span>
      </div>

      <form
        className="note-form"
        onSubmit={editingId ? updateNote : addNote}
      >
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>General</option>
          <option>College</option>
          <option>Personal</option>
          <option>Ideas</option>
        </select>

        <textarea
          placeholder="Write your note..."
          rows="5"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="form-actions">
          <button type="submit" className="primary-btn">
            {editingId ? "Update Note" : "Add Note"}
          </button>
          {editingId && (
            <button type="button" className="cancel-btn" onClick={clearForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="notes-grid">
        {filteredNotes.length === 0 ? (
          <div className="empty-box">
            <div className="empty-icon">✎</div>
            <h3>No notes found</h3>
            <p>Create a note or try a different search.</p>
          </div>
        ) : (
          filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={startEdit}
              onDelete={deleteNote}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default NotesApp;