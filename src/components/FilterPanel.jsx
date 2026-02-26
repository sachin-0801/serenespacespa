import './FilterPanel.css';

const ETHNICITIES = ['All', 'Thai', 'Balinese', 'Ayurvedic', 'Swedish', 'Japanese', 'Deep Tissue'];
const SERVICE_TYPES = ['Massage', 'Body Wrap', 'Facial', 'Stone Therapy', 'Aromatherapy'];
const CITIES = ['All Cities', 'Gurgaon', 'Mumbai', 'Bangalore', 'Delhi', 'Pune', 'Hyderabad'];
const PRICE_RANGES = ['Budget', 'Mid-range', 'Luxury'];
const ORIGINS = ['All Origins', 'India', 'Foreign'];

export default function FilterPanel({ filters, onChange }) {
    const toggle = (key, value, isAll = false) => {
        if (isAll || value === 'All' || value === 'All Cities' || value === 'All Origins') {
            onChange(key, null);
            return;
        }
        onChange(key, filters[key] === value ? null : value);
    };

    return (
        <div className="filter-panel">
            {/* Search */}
            <div className="filter-panel__search-wrapper">
                <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                    id="spa-search-input"
                    type="text"
                    className="filter-panel__search"
                    placeholder="Search by name, city, or service..."
                    value={filters.search || ''}
                    onChange={e => onChange('search', e.target.value || null)}
                />
                {filters.search && (
                    <button className="search-clear" onClick={() => onChange('search', null)} aria-label="Clear search">
                        ✕
                    </button>
                )}
            </div>

            {/* Filter rows */}
            <div className="filter-panel__rows">
                {/* Ethnicity */}
                <div className="filter-row">
                    <span className="filter-row__label">Style</span>
                    <div className="filter-row__pills">
                        {ETHNICITIES.map(eth => (
                            <button
                                key={eth}
                                className={`filter-pill ${(!filters.ethnicity && eth === 'All') || filters.ethnicity === eth ? 'active' : ''}`}
                                onClick={() => toggle('ethnicity', eth)}
                            >
                                {eth}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Services */}
                <div className="filter-row">
                    <span className="filter-row__label">Services</span>
                    <div className="filter-row__pills">
                        {SERVICE_TYPES.map(svc => (
                            <button
                                key={svc}
                                className={`filter-pill ${filters.service === svc ? 'active' : ''}`}
                                onClick={() => toggle('service', svc)}
                            >
                                {svc}
                            </button>
                        ))}
                    </div>
                </div>

                {/* City */}
                <div className="filter-row">
                    <span className="filter-row__label">City</span>
                    <div className="filter-row__pills">
                        {CITIES.map(c => (
                            <button
                                key={c}
                                className={`filter-pill ${(!filters.city && c === 'All Cities') || filters.city === c ? 'active' : ''}`}
                                onClick={() => toggle('city', c)}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Origin */}
                <div className="filter-row">
                    <span className="filter-row__label">Origin</span>
                    <div className="filter-row__pills">
                        {ORIGINS.map(o => (
                            <button
                                key={o}
                                className={`filter-pill ${(!filters.origin && o === 'All Origins') || filters.origin === o ? 'active' : ''}`}
                                onClick={() => toggle('origin', o)}
                            >
                                {o}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Price + Clear */}
                <div className="filter-row filter-row--last">
                    <div className="filter-row__pills">
                        <span className="filter-row__label" style={{ marginRight: 8 }}>Price</span>
                        {PRICE_RANGES.map(p => (
                            <button
                                key={p}
                                className={`filter-pill ${filters.price === p ? 'active' : ''}`}
                                onClick={() => toggle('price', p)}
                            >
                                {p}
                            </button>
                        ))}
                    </div>

                    {/* Active filters count + clear */}
                    {Object.values(filters).some(Boolean) && (
                        <button
                            id="clear-filters-btn"
                            className="filter-clear-btn"
                            onClick={() => onChange('clear', null)}
                        >
                            ✕ Clear all
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
