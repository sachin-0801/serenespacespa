import { useState } from 'react';
import { useSpa } from '../context/SpaContext';
import './SpaCard.css';

const TAG_COLORS = {
    ethnicity: 'tag-pill-sage',
    service: 'tag-pill-lavender',
    price: 'tag-pill-ocean',
    experience: 'tag-pill-mocha',
    origin: 'tag-pill-ocean',
};

const PRICE_RANGE_EMOJI = {
    Budget: '💚',
    'Mid-range': '💎',
    Luxury: '✦',
};

export default function SpaCard({ ad, onBookNow }) {
    const { toggleWishlist, isWishlisted } = useSpa();
    const [imgError, setImgError] = useState(false);
    const [bookingSuccess, setBookingSuccess] = useState(false);
    const wishlisted = isWishlisted(ad.id);

    const handleBookNow = () => {
        setBookingSuccess(true);
        setTimeout(() => setBookingSuccess(false), 2500);
        if (onBookNow) onBookNow(ad);
    };

    const fallbackImg = `https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80`;

    return (
        <article className="spa-card card" id={`spa-card-${ad.id}`}>
            {/* Image */}
            <div className="spa-card__image-wrapper">
                <img
                    src={imgError ? fallbackImg : ad.imageUrl}
                    alt={ad.name}
                    className="spa-card__image"
                    loading="lazy"
                    onError={() => setImgError(true)}
                />
                <div className="spa-card__image-overlay" />

                {/* Price badge on image */}
                <span className="spa-card__price-badge">
                    {PRICE_RANGE_EMOJI[ad.priceRange] || '✦'} {ad.priceRange}
                </span>

                {/* Wishlist button */}
                <button
                    id={`wishlist-btn-${ad.id}`}
                    className={`spa-card__wishlist-btn ${wishlisted ? 'wishlisted' : ''}`}
                    onClick={() => toggleWishlist(ad.id)}
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                </button>

                {/* Rating on image */}
                <div className="spa-card__rating-badge">
                    <span className="star">★</span> {ad.rating}
                    <span className="reviews-count">({ad.reviews})</span>
                </div>
            </div>

            {/* Content */}
            <div className="spa-card__content">
                <div className="spa-card__header">
                    <div>
                        <h3 className="spa-card__name">{ad.name}</h3>
                        <p className="spa-card__location">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                            </svg>
                            {ad.city}
                            <span className="spa-card__24x7">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                                24x7
                            </span>
                        </p>
                    </div>
                </div>

                {/* Tags */}
                <div className="spa-card__tags">
                    {ad.origin && <span className={`tag-pill ${TAG_COLORS.origin}`}>{ad.origin}</span>}
                    <span className={`tag-pill ${TAG_COLORS.ethnicity}`}>{ad.ethnicity}</span>
                    {ad.serviceTypes?.slice(0, 2).map(s => (
                        <span key={s} className={`tag-pill ${TAG_COLORS.service}`}>{s}</span>
                    ))}
                    {ad.experience && (
                        <span className={`tag-pill ${TAG_COLORS.experience}`}>{ad.experience}yr exp</span>
                    )}
                </div>

                <p className="spa-card__description">{ad.description}</p>

                {/* Actions */}
                <div className="spa-card__actions">
                    <button
                        id={`book-btn-${ad.id}`}
                        className={`btn btn-primary spa-card__book-btn ${bookingSuccess ? 'success' : ''}`}
                        onClick={handleBookNow}
                    >
                        {bookingSuccess ? (
                            <>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                Booked!
                            </>
                        ) : 'Book Now'}
                    </button>
                    <button
                        id={`wishlist-text-btn-${ad.id}`}
                        className={`btn btn-secondary spa-card__save-btn ${wishlisted ? 'saved' : ''}`}
                        onClick={() => toggleWishlist(ad.id)}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                        {wishlisted ? 'Saved' : 'Save'}
                    </button>
                </div>
            </div>

            {/* Booking success toast */}
            {bookingSuccess && (
                <div className="spa-card__toast">
                    ✓ Booking request sent for {ad.name}!
                </div>
            )}
        </article>
    );
}
