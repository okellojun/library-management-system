import { useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../lib/api.js';
import BookCard from './BookCard.jsx';

const PAGE_SIZE = 12;

export default function BookGrid({ genreId, search, sortBy }) {
  const [books, setBooks] = useState([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1 });
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => { setPage(1); }, [genreId, search]);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
    if (genreId) params.set('genreId', genreId);
    if (search) params.set('search', search);

    setStatus('loading');
    setError('');
    apiRequest(`/books?${params.toString()}`, { signal: controller.signal })
      .then((result) => {
        setBooks(Array.isArray(result.data) ? result.data : []);
        setMeta(result.meta || { total: result.data?.length || 0, page: 1, totalPages: 1 });
        setStatus('success');
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return;
        setError(requestError.message || 'Something went wrong while loading books.');
        setStatus('error');
      });

    return () => controller.abort();
  }, [genreId, search, page, retryToken]);

  const sortedBooks = useMemo(() => [...books].sort((a, b) => {
    if (sortBy === 'author') return a.author.localeCompare(b.author) || a.title.localeCompare(b.title);
    return a.title.localeCompare(b.title);
  }), [books, sortBy]);

  if (status === 'loading') {
    return <div className="book-grid" aria-label="Loading books">{Array.from({ length: 8 }, (_, index) => <div className="skeleton-card" key={index}><div className="skeleton-cover" /><div className="skeleton-line wide" /><div className="skeleton-line" /></div>)}</div>;
  }

  if (status === 'error') {
    return <div className="state-panel error-panel" role="alert"><span className="state-icon">!</span><h3>We couldn't load the catalogue.</h3><p>{error}</p><button className="button button-dark" onClick={() => setRetryToken((current) => current + 1)}>Try again</button></div>;
  }

  if (sortedBooks.length === 0) {
    return <div className="state-panel"><span className="state-icon">⌕</span><h3>No books found</h3><p>Try another title, author, or genre.</p></div>;
  }

  return (
    <>
      <div className="book-grid">
        {sortedBooks.map((book, index) => <BookCard book={book} index={(page - 1) * PAGE_SIZE + index} key={book.id} />)}
      </div>
      {meta.totalPages > 1 && <nav className="pagination" aria-label="Catalogue pages">
        <button className="button button-outline" disabled={page <= 1} onClick={() => setPage((current) => current - 1)}>Previous</button>
        <span>Page <strong>{page}</strong> of {meta.totalPages}</span>
        <button className="button button-outline" disabled={page >= meta.totalPages} onClick={() => setPage((current) => current + 1)}>Next</button>
      </nav>}
    </>
  );
}