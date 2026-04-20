import React from 'react';
import { Link } from 'react-router-dom';
import { showFormattedDate } from '../utils';
import { noteSchema } from '../utils/noteSchema';

function NoteItem({ note }) {
  const { error } = noteSchema.validate(note, { abortEarly: false });
  if (error) {
    return (
      <div className="note-item" style={{ borderTopColor: 'var(--error)' }}>
        <p style={{ color: 'var(--error)' }}>Data catatan tidak valid.</p>
      </div>
    );
  }

  return (
    <div className="note-item" style={{ borderTopColor: note.archived ? 'var(--warning)' : 'var(--secondary)' }}>
      <h3 className="note-item__title">
        <Link to={`/notes/${note.id}`}>{note.title || '(untitled)'}</Link>
      </h3>

      <p className="note-item__createdAt">{showFormattedDate(note.createdAt)}</p>
      <p className="note-item__body">{note.body}</p>
    </div>
  );
}

export default NoteItem;