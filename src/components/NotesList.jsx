import React from 'react';
import Note from './Note';

const NotesList = ({ notes, onDelete }) => {
  if (!notes || notes.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <p className="text-slate-500">No notes yet. Add your first note above ✨</p>
      </div>
    );
  }

  return (
    <div id="notes" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {notes.map(note => (
        <Note key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default NotesList;
