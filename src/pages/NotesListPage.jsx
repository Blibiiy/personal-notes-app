import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import NotesList from '../components/NotesList';
import { getActiveNotes } from '../utils/local-data';

function NotesListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  const [notes, setNotes] = useState([]);

  useEffect(() => {
    setNotes(getActiveNotes());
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
    <section className="homepage">
      <h2>Catatan Aktif</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Cari catatan berdasarkan judul..."
          value={keyword}
          onChange={onKeywordChange}
        />
      </div>

      <NotesList notes={filteredNotes} />
    </section>
  );
}

export default NotesListPage;