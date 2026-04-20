import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';

import { addNote } from '../utils/local-data';
import { noteInputSchema } from '../utils/noteSchema';

function AddNotePage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [errorText, setErrorText] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    setErrorText('');

    const { error } = noteInputSchema.validate({ title, body }, { abortEarly: true });
    if (error) {
      setErrorText(error.details[0].message);
      return;
    }

    addNote({ title, body });
    navigate('/', { replace: true });
  };

  return (
    <section className="add-new-page">
      <h2>Tambah Catatan</h2>

      {errorText ? (
        <p style={{ color: 'var(--error)', marginTop: 12 }}>{errorText}</p>
      ) : null}

      <form className="add-new-page__input" onSubmit={onSubmit}>
        <input
          className="add-new-page__input__title"
          type="text"
          placeholder="Judul"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="add-new-page__input__body"
          placeholder="Tulis catatan..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <div className="add-new-page__action">
          <button className="action" type="submit" aria-label="simpan" title="Simpan">
            <FiCheck />
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddNotePage;