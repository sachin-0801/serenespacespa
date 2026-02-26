import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSpa } from '../context/SpaContext';
import './Navbar.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { wishlist } = useSpa();
    const location = useLocation();
    const isAdmin = location.pathname.startsWith('/admin');
    const isWishlist = location.pathname === '/wishlist';

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${(isAdmin || isWishlist) ? 'navbar--admin' : ''}`}>
            <div className="container navbar__inner">
                {/* Logo */}
                <Link to="/" className="navbar__logo" onClick={() => setMenuOpen(false)}>
                    <span className="navbar__logo-icon">✦</span>
                    <span className="navbar__logo-text">The Prince Spa</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="navbar__nav">
                    <Link to="/" className={`navbar__link ${location.pathname === '/' ? 'active' : ''}`}>Explore</Link>
                    <a href="#about" className="navbar__link">About</a>
                    <a href="#cta" className="navbar__link">Partners</a>
                    <Link to="/wishlist" className={`navbar__link ${isWishlist ? 'active' : ''}`}>
                        Saved {wishlist.length > 0 && <span className="navbar__inline-badge">{wishlist.length}</span>}
                    </Link>
                    <Link to="/admin" className={`navbar__link ${isAdmin ? 'active' : ''}`}>
                        <span className="navbar__admin-icon">⚙</span>Admin
                    </Link>
                </nav>

                {/* Right actions */}
                <div className="navbar__actions">
                    <Link to="/wishlist" className={`navbar__wishlist-btn ${isWishlist ? 'active' : ''}`} title="My Saved Spas">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill={wishlist.length > 0 ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                        {wishlist.length > 0 && (
                            <span className="navbar__badge">{wishlist.length}</span>
                        )}
                    </Link>
                    <Link to="/admin/create" className="btn btn-primary btn-sm">Post an Ad</Link>

                    {/* Mobile hamburger */}
                    <button
                        className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span /><span /><span />
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`navbar__mobile-menu ${menuOpen ? 'open' : ''}`}>
                <Link to="/" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>Explore</Link>
                <a href="#about" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>About</a>
                <a href="#cta" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>Partners</a>
                <Link to="/wishlist" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>
                    ♥ Saved Spas {wishlist.length > 0 && `(${wishlist.length})`}
                </Link>
                <Link to="/admin" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>Admin Dashboard</Link>
                <Link to="/admin/create" className="btn btn-primary" style={{ margin: '8px 24px' }} onClick={() => setMenuOpen(false)}>Post an Ad</Link>
            </div>
        </header>
    );
}
