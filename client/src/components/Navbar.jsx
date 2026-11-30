import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function Navbar() {
    const { count } = useReadingList();

    const navigate = useNavigate();

    const signedIn = Boolean(
        localStorage.getItem('token')
    );

    function logout() {
        localStorage.removeItem('token');
        navigate('/login');
    }

    return (
        <header className="site-header">
            <div className="header-inner">

                <Link className="brand" to="/">
                    <span className="brand-mark">OS</span>
                    <span>
                        open<span className="brand-light">shelf</span>
                    </span>
                </Link>

                <nav aria-label="Main navigation">

                    <Link to="/" className="nav-link">
                        Catalogue
                    </Link>

                    <Link to="/spaces/book" className="nav-link">
                        Book a space
                    </Link>

                    <span className="nav-note">
                        Reading list: {count}
                    </span>

                    {signedIn ? (
                        <button
                            className="nav-link nav-button"
                            onClick={logout}
                            type="button"
                        >
                            Sign out
                        </button>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link">
                                Login
                            </Link>

                            <Link to="/register" className="nav-link">
                                Register
                            </Link>
                        </>
                    )}

                </nav>
            </div>
        </header>
    );
}