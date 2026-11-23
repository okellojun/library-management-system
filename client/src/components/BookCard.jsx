import { Link } from 'react-router-dom';

const coverStyles = ['cover-umber', 'cover-sage', 'cover-blue', 'cover-rust', 'cover-plum'];

export default function BookCard({ book, index = 0 }) {
  const coverClass = coverStyles[index % coverStyles.length];
  return (
    <article className="book-card">
      <Link to={`/books/${book.id}`} className="book-card-link" aria-label={`View ${book.title} by ${book.author}`}>
        <div className={`book-cover ${coverClass}`}>
          <span className="cover-rule" />
          <span className="cover-title">{book.title}</span>
          <span className="cover-author">{book.author}</span>
          <span className="cover-imprint">OPEN SHELF EDITIONS</span>
        </div>
        <div className="book-card-info">
          <div className="book-card-heading"><h3>{book.title}</h3>{book.publishedYear && <span className="book-year">{book.publishedYear}</span>}</div>
          <p className="book-author">{book.author}</p>
          <div className="book-card-meta"><span>{book.genre?.name || 'Uncategorised'}</span><span>{book.totalCopies} {book.totalCopies === 1 ? 'copy' : 'copies'}</span></div>
        </div>
      </Link>
    </article>
  );
}