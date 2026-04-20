import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiTrash2, FiArchive, FiCornerUpLeft } from 'react-icons/fi';

import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/local-data';
import { showFormattedDate } from '../utils';
import { noteSchema } from '../utils/noteSchema';

function NoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const loadNote = () => {
    const n = getNote(id);
    if (!n) {
      setNotFound(true);
      return;
    }

    const { error } = noteSchema.validate(n, { abortEarly: false });
    if (error) {
      setNotFound(true);
      return;
    }

    setNote(n);
  };

  useEffect(() => {
    loadNote();
  }, [id]);

  const onDelete = () => {
    deleteNote(id);
    navigate('/', { replace: true });
  };

  const onToggleArchive = () => {
    if (!note) return;

    if (note.archived) {
      unarchiveNote(id);
    } else {
      archiveNote(id);
    }

    loadNote();
  };

  if (notFound) {
    return (
      <div className="detail-page">
        <h2>Catatan tidak ditemukan</h2>
        <p>Pastikan URL id catatan benar.</p>
      </div>
    );
  }

  if (!note) return null;

  return (
    <div className="detail-page">
      <h2 className="detail-page__title">{note.title || '(untitled)'}</h2>
      <p className="detail-page__createdAt">{showFormattedDate(note.createdAt)}</p>
      <div className="detail-page__body">{note.body}</div>

      <div className="detail-page__action">
        <button className="action" type="button" onClick={onToggleArchive} aria-label="arsip/batal arsip">
          {note.archived ? <FiCornerUpLeft /> : <FiArchive />}
        </button>

        <button className="action" type="button" onClick={onDelete} aria-label="hapus catatan">
          <FiTrash2 />
        </button>
      </div>
    </div>
  );
}

export default NoteDetailPage;