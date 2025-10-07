import { useEffect, useState } from "react";
import {NoteList} from "./components/NoteList";
import {NoteForm} from "./components/NoteForm";
import "./index.css";

const API_URL = "http://localhost:7070/notes";

export function App() {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setNotes(data);
    } catch (e) {
      console.error("Ошибка загрузки заметок", e);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (content) => {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: 0, content }),
    });
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchNotes();
  };

  return (
    <div className="app">
      <div className="header">
        <h1>Notes</h1>
        <button className="refresh" onClick={fetchNotes}>
          🔄
        </button>
      </div>
      <NoteList notes={notes} onDelete={deleteNote} />
      <NoteForm onAdd={addNote} />
    </div>
  );
}
