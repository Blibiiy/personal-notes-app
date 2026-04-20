import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section>
      <h2>404 - Halaman tidak ditemukan</h2>
      <p>URL yang kamu akses tidak dikenali.</p>
      <p>
        Kembali ke <Link to="/">Beranda</Link>
      </p>
    </section>
  );
}

export default NotFoundPage;