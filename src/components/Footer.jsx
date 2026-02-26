import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer__inner">
                <div className="footer__brand">
                    <Link to="/" className="footer__logo">
                        <span>✦</span> The Prince Spa
                    </Link>
                    <p className="footer__tagline">
                        Elevating your wellness journey, one retreat at a time.
                    </p>
                    <div className="footer__socials">
                        <a href="#" className="footer__social" aria-label="Instagram">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                        </a>
                        <a href="#" className="footer__social" aria-label="Twitter">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg>
                        </a>
                        <a href="#" className="footer__social" aria-label="Facebook">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                        </a>
                    </div>
                </div>

                <div className="footer__links-group">
                    <h4 className="footer__links-heading">Explore</h4>
                    <ul className="footer__links">
                        <li><a href="#">Find a Spa</a></li>
                        <li><a href="#">Top Rated</a></li>
                        <li><a href="#">New Listings</a></li>
                        <li><a href="#">Wellness Blog</a></li>
                    </ul>
                </div>

                <div className="footer__links-group">
                    <h4 className="footer__links-heading">For Partners</h4>
                    <ul className="footer__links">
                        <li><Link to="/admin">Admin Dashboard</Link></li>
                        <li><Link to="/admin/create">Post an Ad</Link></li>
                        <li><a href="#">Pricing Plans</a></li>
                        <li><a href="#">Partner Support</a></li>
                    </ul>
                </div>

                <div className="footer__links-group">
                    <h4 className="footer__links-heading">Company</h4>
                    <ul className="footer__links">
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Service</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>
            </div>

            <div className="footer__bottom">
                <p>© 2025 The Prince Spa. All rights reserved. Crafted with care for wellness seekers.</p>
            </div>
        </footer>
    );
}
