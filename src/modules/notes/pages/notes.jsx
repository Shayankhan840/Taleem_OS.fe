import { useState } from 'react';

export default function UserNotes() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    
    // Typically you'd send this to your Express backend here
    const noteObj = { id: Date.now(), text: newNote };
    setNotes([noteObj, ...notes]);
    setNewNote('');
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">My Notes</h2>
      
      <form onSubmit={handleAddNote} className="mb-6">
        <textarea 
          className="w-full p-2 border rounded"
          rows="3"
          placeholder="Write a note..."
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
        />
        <button type="submit" className="mt-2 bg-blue-600 text-white px-4 py-2 rounded">
          Save Note
        </button>
      </form>

      <div className="space-y-3">
        {notes.map(note => (
          <div key={note.id} className="p-3 border rounded bg-gray-50">
            {note.text}
          </div>
        ))}
      </div>
    </div>
  );
}