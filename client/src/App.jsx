import { Link, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import BookDetail from './pages/BookDetail.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import SpaceBookingPage from './pages/SpaceBookingPage.jsx';
import Navbar from './components/Navbar.jsx';
import { ReadingListProvider, } from './context/ReadingListContext.jsx';

export default function App() {
  return (
    <ReadingListProvider>
      <div className="app-shell">

        <Navbar />

        <main>
          <Routes>

            <Route
              path="/"
              element={<HomePage />}
            />

            <Route
              path="/books/:id"
              element={<BookDetail />}
            />

            <Route
              path="/login"
              element={<LoginPage />}
            />

            <Route
              path="/register"
              element={<RegisterPage />}
            />

            <Route
              path="/spaces/book"
              element={<SpaceBookingPage />}
            />

            <Route
              path="*"
              element={<NotFound />}
            />

          </Routes>
        </main>
        <footer className="site-footer">
          <div className="footer-inner"><span>OPEN SHELF LIBRARY</span><span>Good stories are meant to be found.</span></div>
        </footer>
      </div>
    </ReadingListProvider>
  );
}

function NotFound() {
  return <section className="message-page"><p className="eyebrow">404 · PAGE NOT FOUND</p><h1>This page isn't Available.</h1><Link className="text-link" to="/">Return to the catalogue</Link></section>;
}