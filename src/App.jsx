import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AddNote from './components/AddNote';
import NotesList from './components/NotesList';
import Alert from './components/Alert';
import Footer from './components/Footer';

const App = () => {
  const [notes, setNotes] = useState(() => {
    try {
      const raw = localStorage.getItem('keeper_notes_v1');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  const [alert, setAlert] = useState({ show: false, message: '', type: 'error' });

  useEffect(() => {
    localStorage.setItem('keeper_notes_v1', JSON.stringify(notes));
  }, [notes]);

  const addNote = (title, content) => {
    if (!title.trim() && !content.trim()) {
      showAlert('Please add a title or content before saving.', 'error');
      return;
    }

    const newNote = {
      id: Date.now(),
      title: title.trim() || 'Untitled',
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };

    setNotes(prev => [newNote, ...prev]);
    showAlert('Note added successfully!', 'success');
  };

  const deleteNote = (id) => {
    setNotes(prev => prev.filter(n => n.id !== id));
    showAlert('Note removed', 'success');
  };

  const showAlert = (message, type = 'error') => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: 'error' }), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex-1">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-lg sm:text-2xl font-semibold mb-4 text-slate-800">Create a note</h2>
          {alert.show && <Alert message={alert.message} type={alert.type} />}
          <AddNote onAdd={addNote} />
          <div className="mt-8">
            <h3 className="text-md sm:text-xl font-medium mb-3 text-slate-700">Your notes</h3>
            <NotesList notes={notes} onDelete={deleteNote} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
