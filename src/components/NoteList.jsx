export function NoteList({ notes, onDelete }) {
  return (
    <div className="note-list">
      {notes.map((note) => (
        <div key={note.id} className="note-card">
          <button className="delete-btn" onClick={() => onDelete(note.id)}>x</button>
          <p>{note.content}</p>
        </div>
      ))}
    </div>
  );
}
