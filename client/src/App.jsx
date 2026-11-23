import { Link, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import BookDetail from './pages/BookDetail.jsx';

export default function App() {
    return (
        <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="Open Shelf home">
            <span className="brand-mark" aria-hidden="true">OS</span>
            <span>open<span className="brand-light">shelf</span></span>
          </Link>
          <nav aria-label="Main navigation">
            <Link to="/" className="nav-link">Catalogue</Link>
            <a className="nav-note" href="#catalogue">A quieter kind of discovery</a>
          </nav>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="footer-inner"><span>OPEN SHELF LIBRARY</span><span>Good stories are meant to be found.</span></div>
      </footer>
    </div>
  );
}

function NotFound() {
  return <section className="message-page"><p className="eyebrow">404 · PAGE NOT FOUND</p><h1>This page isn't Available.</h1><Link className="text-link" to="/">Return to the catalogue</Link></section>;
}