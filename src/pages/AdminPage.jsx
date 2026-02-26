import { Link } from 'react-router-dom';
import { useSpa } from '../context/SpaContext';
import './AdminPage.css';

const STATS_CONFIG = [
    { label: 'Total Listings', icon: '🏪', color: 'sage' },
    { label: 'Total Reviews', icon: '⭐', color: 'lavender' },
    { label: 'Cities Covered', icon: '📍', color: 'ocean' },
    { label: 'Wishlisted', icon: '💖', color: 'mocha' },
];

export default function AdminPage() {
    const { ads, deleteAd, wishlist } = useSpa();

    const cities = [...new Set(ads.map(a => a.city))].length;
    const totalReviews = ads.reduce((sum, a) => sum + (a.reviews || 0), 0);

    const stats = [
        { ...STATS_CONFIG[0], value: ads.length },
        { ...STATS_CONFIG[1], value: totalReviews },
        { ...STATS_CONFIG[2], value: cities },
        { ...STATS_CONFIG[3], value: wishlist.length },
    ];

    const handleDelete = (ad) => {
        if (window.confirm(`Delete "${ad.name}"? This cannot be undone.`)) {
            deleteAd(ad.id);
        }
    };

    return (
        <div className="admin-page">
            {/* Header */}
            <div className="admin-header">
                <div className="container admin-header__inner">
                    <div>
                        <p className="admin-eyebrow">✦ Provider Dashboard</p>
                        <h1 className="admin-title">Welcome to your Dashboard</h1>
                        <p className="admin-subtitle">
                            Manage your listings, update your availability, and connect with clients.
                        </p>
                    </div>
                    <Link to="/admin/create" id="create-ad-btn" className="btn btn-primary btn-lg">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Create New Ad
                    </Link>
                </div>
            </div>

            <div className="container admin-body">
                {/* Stats */}
                <div className="admin-stats">
                    {stats.map(s => (
                        <div key={s.label} className={`admin-stat-card admin-stat-card--${s.color}`}>
                            <span className="admin-stat-icon">{s.icon}</span>
                            <div>
                                <span className="admin-stat-value">{s.value}</span>
                                <span className="admin-stat-label">{s.label}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Listings table */}
                <div className="admin-table-section">
                    <div className="admin-table-header">
                        <h2 className="admin-section-title">Your Listings</h2>
                        <Link to="/admin/create" className="btn btn-secondary btn-sm">+ Add New</Link>
                    </div>

                    {ads.length === 0 ? (
                        <div className="admin-empty">
                            <p className="admin-empty__icon">🌿</p>
                            <h3>No listings yet</h3>
                            <p>Click "Create New Ad" to post your first spa listing.</p>
                            <Link to="/admin/create" className="btn btn-primary">Post an Ad</Link>
                        </div>
                    ) : (
                        <div className="admin-table-wrapper">
                            <table className="admin-table" id="admin-listings-table">
                                <thead>
                                    <tr>
                                        <th>Spa / Name</th>
                                        <th>City</th>
                                        <th>Style</th>
                                        <th>Origin</th>
                                        <th>Experience</th>
                                        <th>Services</th>
                                        <th>Price</th>
                                        <th>Rating</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {ads.map(ad => (
                                        <tr key={ad.id} className="admin-table__row">
                                            <td className="admin-table__name-cell">
                                                <div className="admin-table__spa-info">
                                                    <img
                                                        src={ad.imageUrl || 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=80&q=60'}
                                                        alt={ad.name}
                                                        className="admin-table__thumb"
                                                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=80&q=60'; }}
                                                    />
                                                    <div>
                                                        <p className="admin-table__spa-name">{ad.name}</p>
                                                        <p className="admin-table__spa-meta">{ad.priceRange}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{ad.city}</td>
                                            <td>
                                                <span className="tag-pill tag-pill-sage">{ad.ethnicity}</span>
                                            </td>
                                            <td>
                                                <span className="tag-pill tag-pill-ocean">{ad.origin}</span>
                                            </td>
                                            <td>{ad.experience} yrs</td>
                                            <td>
                                                <div className="admin-table__services">
                                                    {ad.serviceTypes?.slice(0, 2).map(s => (
                                                        <span key={s} className="tag-pill tag-pill-lavender">{s}</span>
                                                    ))}
                                                    {ad.serviceTypes?.length > 2 && (
                                                        <span className="tag-pill tag-pill-mocha">+{ad.serviceTypes.length - 2}</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td>
                                                <span className={`badge ${ad.priceRange === 'Luxury' ? 'badge-warning' : 'badge-success'}`}>
                                                    {ad.priceRange}
                                                </span>
                                            </td>
                                            <td>
                                                <span className="admin-table__rating">
                                                    ★ {ad.rating?.toFixed(1)}
                                                    <span className="admin-table__rating-count">({ad.reviews})</span>
                                                </span>
                                            </td>
                                            <td>
                                                <div className="admin-table__actions">
                                                    <Link
                                                        to={`/admin/edit/${ad.id}`}
                                                        className="admin-action-btn admin-action-btn--edit"
                                                        aria-label="Edit ad"
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                                        </svg>
                                                        Edit
                                                    </Link>
                                                    <button
                                                        className="admin-action-btn admin-action-btn--delete"
                                                        onClick={() => handleDelete(ad)}
                                                        aria-label="Delete ad"
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                            <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                                        </svg>
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
