let notes = [];
let activeId = null;

const notesList = document.getElementById('notesList');
const titleInput = document.getElementById('title');
const bodyInput = document.getElementById('body');
const newBtn = document.getElementById('newBtn');
const saveBtn = document.getElementById('saveBtn');
const deleteBtn = document.getElementById('deleteBtn');

async function loadNotes() {
  const resp = await fetch('/api/notes');
  notes = await resp.json();
  renderList();
  if (notes.length) openNote(notes[0].id);
  else clearEditor();
}
function renderList() {
  notesList.innerHTML = '';
  for (const n of notes) {
    const li = document.createElement('li');
    li.textContent = n.title || '(untitled)';
    li.dataset.id = n.id;
    li.addEventListener('click', () => openNote(n.id));
    notesList.appendChild(li);
  }
}
function clearEditor() {
  activeId = null;
  titleInput.value = '';
  bodyInput.value = '';
}
function openNote(id) {
  const n = notes.find(x => x.id === id);
  if (!n) return;
  activeId = id;
  titleInput.value = n.title;
  bodyInput.value = n.body;
  highlightActive();
}
function highlightActive() {
  [...notesList.children].forEach(li => li.classList.toggle('active', li.dataset.id === activeId));
}
newBtn.addEventListener('click', () => {
  clearEditor();
  titleInput.focus();
});
saveBtn.addEventListener('click', async () => {
  const payload = { title: titleInput.value, body: bodyInput.value };
  if (activeId) {
    const res = await fetch('/api/notes/' + activeId, {
      method: 'PUT',
      headers: {'content-type':'application/json'},
      body: JSON.stringify(payload)
    });
    const updated = await res.json();
    notes = notes.map(n => n.id === updated.id ? updated : n);
  } else {
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: {'content-type':'application/json'},
      body: JSON.stringify(payload)
    });
    const created = await res.json();
    notes.unshift(created);
    activeId = created.id;
  }
  renderList();
  highlightActive();
});
deleteBtn.addEventListener('click', async () => {
  if (!activeId) return;
  await fetch('/api/notes/' + activeId, { method: 'DELETE' });
  notes = notes.filter(n => n.id !== activeId);
  if (notes.length) openNote(notes[0].id);
  else clearEditor();
  renderList();
});
loadNotes();