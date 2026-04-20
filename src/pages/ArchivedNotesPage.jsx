import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import NotesList from '../components/NotesList';
import { getArchivedNotes } from '../utils/local-data';

function ArchivedNotesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  const [notes, setNotes] = useState([]);

  useEffect(() => {
    setNotes(getArchivedNotes());
  }, []);

  const filteredNotes = useMemo(() => {
    const k = keyword.trim().toLowerCase();
    if (!k) return notes;
    return notes.filter((n) => (n.title || '').toLowerCase().includes(k));
  }, [notes, keyword]);

  const onKeywordChange = (e) => {
    const value = e.target.value;
    if (value.trim() === '') {
      setSearchParams({});
    } else {
      setSearchParams({ keyword: value });
    }
  };

  return (
    <section>
      <h2>Arsip</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Cari arsip berdasarkan judul..."
          value={keyword}
          onChange={onKeywordChange}
        />
      </div>

      {filteredNotes.length === 0 ? (
        <div className="notes-list-empty">
          <p>Arsip kosong</p>
        </div>
      ) : (
        <NotesList notes={filteredNotes} />
      )}
    </section>
  );
}

export default ArchivedNotesPage;