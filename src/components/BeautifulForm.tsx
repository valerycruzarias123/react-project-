import React, { useState } from 'react';
import { Send } from 'lucide-react';

export default function BeautifulForm() {
  
  const [notes, setNotes] = useState<{ id: number; text: string }[]>([]);
  const [noteText, setNoteText] = useState("");

  const addNote = (e: React.FormEvent) => {
    e.preventDefault();

    if (noteText.trim() === "") return;

    const newNote = {
      id: Date.now(),
      text: noteText
    };

    setNotes([...notes, newNote]);
    setNoteText("");
  };
  return (
    <div className="glass-panel" style={{ padding: '2.5rem', width: '100%', maxWidth: '400px' }}>
      <h2 style={{ marginBottom: '0.5rem', fontSize: '1.8rem', fontWeight: 600 }}>Mis notas</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Escribe una nota aquí</p>
      
      <form onSubmit={addNote}>
        <div className="input-group">
          <input 
            type="text" 
            name="name"
            id="name"
            className="input-field" 
            placeholder="Escribe una nota..."
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            required
          />
      <div>
        

        {notes.map((note) => (
          <div key={note.id}>
            <p>{note.text}</p>
          </div>
        ))}

      </div>

    </div>

        <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
          <span>Añadir nota</span>
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}  
