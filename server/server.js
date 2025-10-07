import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let notes = [
  
];
let nextId=0
app.get("/notes", (req, res) => res.json(notes));

app.post("/notes", (req, res) => {
  const note = { id: nextId++, content: req.body.content };
  notes.push(note);
  res.status(204).end();
});

app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  notes = notes.filter((n) => n.id !== id);
  res.status(204).end();
});

app.listen(7070, () => console.log("Server started on http://localhost:7070"));
