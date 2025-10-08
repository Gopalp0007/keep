import React from 'react';

const Note = ({ note, onDelete }) => {
  const { id, title, content, createdAt } = note;
  const shortDate = new Date(createdAt).toLocaleString();

  return (
    <article className="bg-white p-4 rounded-lg shadow-sm flex flex-col justify-between">
      <div>
        <h4 className="text-slate-800 font-semibold mb-1 truncate">{title}</h4>
        <p className="text-sm text-slate-600 whitespace-pre-line break-words">{content || <span className="text-slate-400">— no content —</span>}</p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-xs text-slate-400">{shortDate}</div>
        <div className="flex gap-2">
          <button
            onClick={() => onDelete(id)}
            className="text-sm px-3 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 focus:outline-none"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default Note;
