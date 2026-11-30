import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from '../lib/api.js';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const { books: readingList, addBook, removeBook, } = useReadingList();
  const isSaved = readingList.some((item) => item.id === book?.id);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    apiRequest(`/books/${encodeURIComponent(id)}`, { signal: controller.signal })
      .then((result) => { setBook(result); setStatus('success'); })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return;
        setError(requestError.message || 'This book could not be found.');
        setStatus('error');
      });
    return () => controller.abort();
  }, [id]);

  if (status === 'loading') return <section className="detail-page"><p className="eyebrow">BOOK DETAILS</p><div className="detail-skeleton" /></section>;
  if (status === 'error') return <section className="message-page"><p className="eyebrow">BOOK NOT AVAILABLE</p><h1>We couldn't find that book.</h1><p>{error}</p><Link className="text-link" to="/">← Back to the catalogue</Link></section>;

  return (
    <section className="detail-page">
      <Link className="back-link" to="/">← Back to the collection</Link>
      <div className="detail-layout">
        <div className="detail-cover-wrap"><div className="detail-cover"><span className="detail-cover-overline">OPEN SHELF EDITIONS</span><span className="detail-cover-title">{book.title}</span><span className="detail-cover-author">{book.author}</span><span className="detail-cover-bottom">A BOOK TO DISCOVER</span></div></div>
        <div className="detail-copy">
          <p className="eyebrow">{book.genre?.name || 'FROM THE COLLECTION'}</p>
          <h1>{book.title}<span className="heading-period">.</span></h1>
          <p className="detail-author">by {book.author}</p>
          <div className="detail-divider" />
          <p className="detail-description">A part of our library collection. Explore the publication details below and discover where this title belongs on your reading list.</p>
          <dl className="book-facts">
            <div><dt>GENRE</dt><dd>{book.genre?.name || 'Not specified'}</dd></div>
            <div><dt>PUBLICATION YEAR</dt><dd>{book.publishedYear || 'Not specified'}</dd></div>
            <div><dt>ISBN</dt><dd>{book.isbn || 'Not specified'}</dd></div>
            <div><dt>LIBRARY COPIES</dt><dd>{book.totalCopies} {book.totalCopies === 1 ? 'copy' : 'copies'}</dd></div>
          </dl>
          <button
            className="button button-dark"
            type="button"
            onClick={() =>
              isSaved
                ? removeBook(book.id)
                : addBook({
                  id: book.id,
                  title: book.title,
                  author: book.author,
                })
            }
          >
            {isSaved
              ? 'Remove from reading list'
              : 'Add to reading list'}
          </button>
          <Link className="button button-dark detail-button" to="/">Continue exploring <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}