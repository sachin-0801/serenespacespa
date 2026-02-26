import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useSpa } from '../context/SpaContext';
import FilterPanel from '../components/FilterPanel';
import SpaCard from '../components/SpaCard';
import './HomePage.css';

const STATS = [
    { value: '500+', label: 'Verified Spas' },
    { value: '50k+', label: 'Happy Clients' },
    { value: '4.8★', label: 'Avg. Rating' },
    { value: '20+', label: 'Cities Covered' },
];

const FEATURES = [
    {
        icon: '🌿',
        title: 'Curated Wellness',
        body: 'Every listing is verified for quality, authenticity, and hygiene standards.',
    },
    {
        icon: '🔍',
        title: 'Smart Filtering',
        body: 'Filter by style, location, experience level, and service type in seconds.',
    },
    {
        icon: '💖',
        title: 'Save & Return',
        body: 'Wishlist your favorite spas and come back to book when you\'re ready.',
    },
    {
        icon: '📅',
        title: 'Instant Booking',
        body: 'Request appointments directly through the platform, no calls required.',
    },
];

export default function HomePage() {
    const { ads } = useSpa();
    const [filters, setFilters] = useState({
        search: null,
        ethnicity: null,
        service: null,
        city: null,
        price: null,
        origin: null,
    });

    const handleFilterChange = (key, value) => {
        if (key === 'clear') {
            setFilters({ search: null, ethnicity: null, service: null, city: null, price: null, origin: null });
            return;
        }
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const filteredAds = useMemo(() => {
        return ads.filter(ad => {
            if (filters.search) {
                const q = filters.search.toLowerCase();
                if (
                    !ad.name.toLowerCase().includes(q) &&
                    !ad.city.toLowerCase().includes(q) &&
                    !ad.ethnicity?.toLowerCase().includes(q) &&
                    !ad.serviceTypes?.some(s => s.toLowerCase().includes(q))
                ) return false;
            }
            if (filters.ethnicity && ad.ethnicity !== filters.ethnicity) return false;
            if (filters.service && !ad.serviceTypes?.includes(filters.service)) return false;
            if (filters.city && ad.city !== filters.city) return false;
            if (filters.price && ad.priceRange !== filters.price) return false;
            if (filters.origin && ad.origin !== filters.origin) return false;
            return true;
        });
    }, [ads, filters]);

    const activeFilterCount = Object.values(filters).filter(Boolean).length;

    return (
        <div className="home-page">
            {/* ── Hero ── */}
            <section className="hero" id="hero">
                <div className="hero__bg">
                    <img
                        src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1400&q=85"
                        alt="Luxury spa"
                        className="hero__bg-img"
                    />
                    <div className="hero__overlay" />
                </div>

                <div className="container hero__content">
                    <div className="hero__badge">✦ Premium Wellness Platform</div>
                    <h1 className="hero__headline">
                        Discover Your<br />
                        <em>Perfect Retreat.</em>
                    </h1>
                    <p className="hero__subheadline">
                        Browse, filter, and book top-rated spa &amp; wellness experiences<br />
                        tailored exactly to your preferences.
                    </p>
                    <div className="hero__cta-group">
                        <a href="#listings" className="btn btn-primary btn-lg">Explore Spas</a>
                        <Link to="/admin/create" className="btn btn-ghost btn-lg">List Your Spa</Link>
                    </div>

                    {/* Stats bar */}
                    <div className="hero__stats">
                        {STATS.map(s => (
                            <div key={s.label} className="hero__stat">
                                <span className="hero__stat-value">{s.value}</span>
                                <span className="hero__stat-label">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="hero__scroll-hint">
                    <div className="hero__scroll-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </div>
                </div>
            </section>

            {/* ── Filter + Listings ── */}
            <section className="listings-section section" id="listings">
                <div className="container">
                    <div className="listings-section__header">
                        <div>
                            <h2 className="section-title">Find Your Sanctuary</h2>
                            <div className="divider divider-left" />
                            <p className="section-subtitle">
                                Explore {ads.length} curated wellness experiences across India's top cities.
                            </p>
                        </div>
                        <div className="listings-section__count">
                            <span className="results-count">
                                {filteredAds.length} result{filteredAds.length !== 1 ? 's' : ''}
                                {activeFilterCount > 0 && ` (${activeFilterCount} filter${activeFilterCount > 1 ? 's' : ''} applied)`}
                            </span>
                        </div>
                    </div>

                    {/* Filter Panel */}
                    <div style={{ marginBottom: 36 }}>
                        <FilterPanel filters={filters} onChange={handleFilterChange} />
                    </div>

                    {/* Cards Grid */}
                    {filteredAds.length > 0 ? (
                        <div className="grid-cards">
                            {filteredAds.map(ad => (
                                <SpaCard key={ad.id} ad={ad} />
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">
                            <div className="no-results__icon">🌿</div>
                            <h3>No spas found</h3>
                            <p>Try adjusting your filters or search term to discover more retreats.</p>
                            <button className="btn btn-secondary" onClick={() => handleFilterChange('clear', null)}>
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* ── About Us ── */}
            <section className="about-section section" id="about">
                <div className="container">
                    <div className="about-section__grid">
                        <div className="about-section__image-col">
                            <div className="about-section__image-stack">
                                <img
                                    src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=500&q=80"
                                    alt="Spa treatment"
                                    className="about-img about-img--main"
                                />
                                <img
                                    src="https://images.unsplash.com/photo-1559599101-f09722fb4948?w=400&q=80"
                                    alt="Relaxing spa"
                                    className="about-img about-img--accent"
                                />
                                <div className="about-section__experience-badge">
                                    <span className="exp-number">10+</span>
                                    <span className="exp-label">Years of Curated Wellness</span>
                                </div>
                            </div>
                        </div>

                        <div className="about-section__text-col">
                            <p className="section-eyebrow">✦ About Us</p>
                            <h2 className="section-title">Elevating Your<br />Wellness Journey</h2>
                            <div className="divider divider-left" />
                            <p className="about-section__body">
                                We believe that relaxation shouldn't be hard to find. Our platform connects you with
                                premium spa experiences and expert practitioners in your area. Whether you are looking
                                for a specific wellness tradition or a highly-rated local retreat, we make it simple to
                                search, save your favorites to your wishlist, and book your next session with ease.
                            </p>

                            <div className="features-grid">
                                {FEATURES.map(f => (
                                    <div key={f.title} className="feature-card">
                                        <span className="feature-card__icon">{f.icon}</span>
                                        <div>
                                            <h4 className="feature-card__title">{f.title}</h4>
                                            <p className="feature-card__body">{f.body}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA for Spa Owners ── */}
            <section className="cta-section" id="cta">
                <div className="cta-section__bg">
                    <img
                        src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1400&q=80"
                        alt="Luxury spa interior"
                        className="cta-section__bg-img"
                    />
                    <div className="cta-section__overlay" />
                </div>
                <div className="container cta-section__content">
                    <p className="section-eyebrow" style={{ color: 'rgba(255,255,255,0.7)' }}>✦ For Practitioners</p>
                    <h2 className="cta-section__heading">
                        Are you a Spa Owner or<br />Wellness Practitioner?
                    </h2>
                    <p className="cta-section__body">
                        Grow your clientele by listing your services on our platform. Create a profile,
                        showcase your specialties, and let the right clients find you.
                    </p>
                    <div className="cta-section__actions">
                        <Link to="/admin/create" id="post-ad-btn" className="btn btn-primary btn-lg">
                            Post an Ad
                        </Link>
                        <Link to="/admin" className="btn btn-ghost btn-lg">
                            Provider Dashboard
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
