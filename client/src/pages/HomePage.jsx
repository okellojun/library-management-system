import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../lib/api.js';
import BookGrid from '../components/BookGrid.jsx';
import SearchBar from '../components/SearchBar.jsx';

export default function HomePage() {
  const [genres, setGenres] = useState([]);
  const [genreId, setGenreId] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const [genreError, setGenreError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    apiRequest('/genres', { signal: controller.signal })
      .then((result) => setGenres(Array.isArray(result) ? result : []))
      .catch((error) => { if (error.name !== 'AbortError') setGenreError('Genre filters are temporarily unavailable.'); });
    return () => controller.abort();
  }, []);

  const handleSearch = useCallback((nextSearch) => setSearch(nextSearch), []);

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Hello Bookies...</p>
            <h1>Find a story<br /><em>worth staying for.</em></h1>
            <p className="hero-description">A thoughtfully gathered collection of ideas, adventures, and perspectives. Your next favourite read is waiting.</p>
            <a className="hero-link" href="#catalogue">Explore the collection <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-sun" />
            <div className="art-book art-book-one"><span>THE ART<br />OF READING</span></div>
            <div className="art-book art-book-two"><span>FIELD<br />NOTES</span></div>
            <div className="art-book art-book-three"><span>OPEN<br />WORLDS</span></div>
            <div className="art-caption">A WORLD<br />BETWEEN COVERS</div>
          </div>
        </div>
        <div className="hero-bottom"><span>CURATED FOR THE CURIOUS</span><span>01 — DISCOVER</span></div>
      </section>

      <section className="catalogue-section" id="catalogue">
        <div className="section-heading">
          <div><p className="eyebrow">BROWSE & DISCOVER</p><h2>The collection<span className="heading-period">.</span></h2></div>
          <p className="section-intro">From timeless classics to modern thinking,<br />explore something new today.</p>
        </div>

        <div className="catalogue-toolbar">
          <SearchBar onSearch={handleSearch} />
          <div className="toolbar-controls">
            <label className="select-label"><span>GENRE</span><select value={genreId} onChange={(event) => setGenreId(event.target.value)}><option value="">All genres</option>{genres.map((genre) => <option value={genre.id} key={genre.id}>{genre.name}</option>)}</select></label>
            <label className="select-label"><span>SORT BY</span><select value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option value="title">Title A–Z</option><option value="author">Author A–Z</option></select></label>
          </div>
        </div>
        {genreError && <p className="inline-notice" role="status">{genreError}</p>}
        <div className="results-label"><span>THE SHELVES</span><span>SELECT A BOOK TO LEARN MORE ↗</span></div>
        <BookGrid genreId={genreId} search={search} sortBy={sortBy} />
      </section>
    </>
  );
}