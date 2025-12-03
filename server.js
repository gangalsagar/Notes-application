// server.js
const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const DATA_FILE = path.join(__dirname, 'notes.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

async function readNotes() {
  try {
    const txt = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(txt || '[]');
  } catch (e) {
    if (e.code === 'ENOENT') return [];
    throw e;
  }
}
async function writeNotes(notes) {
  await fs.writeFile(DATA_FILE, JSON.stringify(notes, null, 2), 'utf8');
}

app.get('/api/notes', async (req, res) => {
  const notes = await readNotes();
  res.json(notes);
});
app.post('/api/notes', async (req, res) => {
  const { title = '', body = '' } = req.body;
  const notes = await readNotes();
  const note = { id: Date.now().toString(), title, body, updated: new Date().toISOString() };
  notes.unshift(note);
  await writeNotes(notes);
  res.status(201).json(note);
});
app.put('/api/notes/:id', async (req, res) => {
  const id = req.params.id;
  const { title, body } = req.body;
  const notes = await readNotes();
  const idx = notes.findIndex(n => n.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  notes[idx] = { ...notes[idx], title, body, updated: new Date().toISOString() };
  await writeNotes(notes);
  res.json(notes[idx]);
});
app.delete('/api/notes/:id', async (req, res) => {
  const id = req.params.id;
  let notes = await readNotes();
  notes = notes.filter(n => n.id !== id);
  await writeNotes(notes);
  res.status(204).end();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
