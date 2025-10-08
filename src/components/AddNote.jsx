import React, { useState } from 'react';

const AddNote = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    onAdd(title, content);
    // clear only if added something
    if (title.trim() || content.trim()) {
      setTitle('');
      setContent('');
    }
  };

  return (
    <form id="create" onSubmit={handleAdd} className="bg-white rounded-lg shadow p-4 sm:p-6">
      <div className="mb-3">
        <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
        <input
          className="w-full border border-slate-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          placeholder="Add a short title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium text-slate-700 mb-1">Content</label>
        <textarea
          className="w-full border border-slate-200 rounded px-3 py-2 min-h-[90px] focus:outline-none focus:ring-2 focus:ring-emerald-200 resize-none"
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-slate-500">Tip: keep notes short for quick scanning</div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-300"
        >
          Add Note
        </button>
      </div>
    </form>
  );
};

export default AddNote;
