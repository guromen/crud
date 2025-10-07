import { useState } from "react";

export function NoteForm({ onAdd }) {
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    onAdd(content);
    setContent("");
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <label>New Note</label>
      <div className="input-box">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">Добавить</button>
      </div>
    </form>
  );
}
