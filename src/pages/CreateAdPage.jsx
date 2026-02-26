import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useSpa } from '../context/SpaContext';
import './CreateAdPage.css';

const ETHNICITY_OPTIONS = ['Thai', 'Balinese', 'Ayurvedic', 'Swedish', 'Japanese', 'Deep Tissue'];
const SERVICE_OPTIONS = ['Massage', 'Body Wrap', 'Facial', 'Stone Therapy', 'Aromatherapy'];
const PRICE_OPTIONS = ['Budget', 'Mid-range', 'Luxury'];
const ORIGIN_OPTIONS = ['India', 'Foreign'];

const EMPTY_FORM = {
    name: '',
    city: '',
    ethnicity: '',
    experience: '',
    serviceTypes: [],
    description: '',
    imageUrl: '',
    priceRange: '',
    origin: '',
};

export default function CreateAdPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { ads, addAd, updateAd } = useSpa();
    const isEdit = Boolean(id);

    const [form, setForm] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    // Prefill form when editing
    useEffect(() => {
        if (isEdit) {
            const existing = ads.find(a => a.id === id);
            if (existing) {
                setForm({
                    name: existing.name || '',
                    city: existing.city || '',
                    ethnicity: existing.ethnicity || '',
                    experience: existing.experience?.toString() || '',
                    serviceTypes: existing.serviceTypes || [],
                    description: existing.description || '',
                    imageUrl: existing.imageUrl || '',
                    priceRange: existing.priceRange || '',
                    origin: existing.origin || '',
                });
            }
        }
    }, [id, ads, isEdit]);

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Spa name is required';
        if (!form.city.trim()) e.city = 'City is required';
        if (!form.ethnicity) e.ethnicity = 'Please select a style';
        if (!form.experience || isNaN(form.experience) || +form.experience < 0)
            e.experience = 'Enter valid years of experience';
        if (form.serviceTypes.length === 0) e.serviceTypes = 'Select at least one service';
        if (!form.description.trim()) e.description = 'Description is required';
        if (!form.priceRange) e.priceRange = 'Please select a price range';
        if (!form.origin) e.origin = 'Please select origin (India/Foreign)';
        return e;
    };

    const handleChange = (field, value) => {
        setForm(prev => ({ ...prev, [field]: value }));
        setErrors(prev => ({ ...prev, [field]: undefined }));
    };

    const toggleService = (svc) => {
        setForm(prev => ({
            ...prev,
            serviceTypes: prev.serviceTypes.includes(svc)
                ? prev.serviceTypes.filter(s => s !== svc)
                : [...prev.serviceTypes, svc],
        }));
        setErrors(prev => ({ ...prev, serviceTypes: undefined }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) {
            setErrors(errs);
            return;
        }

        setSubmitting(true);
        // Simulate async
        await new Promise(r => setTimeout(r, 600));

        const payload = {
            ...form,
            experience: parseInt(form.experience, 10),
            imageUrl: form.imageUrl || `https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80`,
        };

        if (isEdit) {
            updateAd(id, payload);
        } else {
            addAd(payload);
        }

        setSubmitting(false);
        setSuccess(true);
        setTimeout(() => navigate('/admin'), 1500);
    };

    return (
        <div className="create-ad-page">
            <div className="create-ad-page__header">
                <div className="container">
                    <Link to="/admin" className="back-link">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
                        </svg>
                        Back to Dashboard
                    </Link>
                    <p className="admin-eyebrow" style={{ marginTop: 16 }}>✦ Ad Manager</p>
                    <h1 className="admin-title">{isEdit ? 'Edit Listing' : 'Create New Ad'}</h1>
                    <p className="admin-subtitle">
                        {isEdit
                            ? 'Update your spa listing details below.'
                            : 'Fill in the details below to post your spa on the platform.'}
                    </p>
                </div>
            </div>

            <div className="container create-ad-body">
                {success && (
                    <div className="success-banner" role="alert">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {isEdit ? 'Listing updated!' : 'Listing published!'} Redirecting to dashboard…
                    </div>
                )}

                <form className="create-ad-form" onSubmit={handleSubmit} noValidate>
                    {/* Row 1 */}
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label" htmlFor="ad-name">
                                Spa / Practitioner Name *
                            </label>
                            <input
                                id="ad-name"
                                type="text"
                                className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                                placeholder="e.g. Lotus Thai Wellness"
                                value={form.name}
                                onChange={e => handleChange('name', e.target.value)}
                            />
                            <div className="form-hint">Enter the name of your spa or your professional title.</div>
                            {errors.name && <span className="form-error">{errors.name}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="ad-city">City / Locality *</label>
                            <input
                                id="ad-city"
                                type="text"
                                className={`form-input ${errors.city ? 'form-input--error' : ''}`}
                                placeholder="e.g. Gurgaon, Delhi, Mumbai…"
                                value={form.city}
                                onChange={e => handleChange('city', e.target.value)}
                            />
                            <div className="form-hint">Specify your exact location so nearby clients can find you.</div>
                            {errors.city && <span className="form-error">{errors.city}</span>}
                        </div>
                    </div>

                    {/* Row 2 */}
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label" htmlFor="ad-ethnicity">
                                Style / Ethnicity *
                            </label>
                            <select
                                id="ad-ethnicity"
                                className={`form-select ${errors.ethnicity ? 'form-input--error' : ''}`}
                                value={form.ethnicity}
                                onChange={e => handleChange('ethnicity', e.target.value)}
                            >
                                <option value="">Select tradition or style…</option>
                                {ETHNICITY_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                            <div className="form-hint">The traditional style or origin of your services (e.g. Thai, Ayurvedic).</div>
                            {errors.ethnicity && <span className="form-error">{errors.ethnicity}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="ad-experience">
                                Years of Experience *
                            </label>
                            <input
                                id="ad-experience"
                                type="number"
                                min="0"
                                max="100"
                                className={`form-input ${errors.experience ? 'form-input--error' : ''}`}
                                placeholder="e.g. 10"
                                value={form.experience}
                                onChange={e => handleChange('experience', e.target.value)}
                            />
                            <div className="form-hint">Years of experience of your top practitioners or the age of your spa.</div>
                            {errors.experience && <span className="form-error">{errors.experience}</span>}
                        </div>
                    </div>

                    {/* Service Types */}
                    <div className="form-group">
                        <label className="form-label">Services Offered *</label>
                        <div className="service-selector">
                            {SERVICE_OPTIONS.map(svc => (
                                <button
                                    key={svc}
                                    type="button"
                                    id={`service-${svc.toLowerCase().replace(' ', '-')}`}
                                    className={`service-toggle ${form.serviceTypes.includes(svc) ? 'selected' : ''}`}
                                    onClick={() => toggleService(svc)}
                                >
                                    {form.serviceTypes.includes(svc) && (
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    )}
                                    {svc}
                                </button>
                            ))}
                        </div>
                        <div className="form-hint">Select all services your spa offers. These become searchable tags on the frontend.</div>
                        {errors.serviceTypes && <span className="form-error">{errors.serviceTypes}</span>}
                    </div>

                    {/* Price Range & Origin */}
                    <div className="form-row">
                        <div className="form-group" style={{ maxWidth: 320 }}>
                            <label className="form-label" htmlFor="ad-price">Price Range *</label>
                            <select
                                id="ad-price"
                                className={`form-select ${errors.priceRange ? 'form-input--error' : ''}`}
                                value={form.priceRange}
                                onChange={e => handleChange('priceRange', e.target.value)}
                            >
                                <option value="">Select price tier…</option>
                                {PRICE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                            {errors.priceRange && <span className="form-error">{errors.priceRange}</span>}
                        </div>

                        <div className="form-group" style={{ maxWidth: 320 }}>
                            <label className="form-label" htmlFor="ad-origin">Origin *</label>
                            <select
                                id="ad-origin"
                                className={`form-select ${errors.origin ? 'form-input--error' : ''}`}
                                value={form.origin}
                                onChange={e => handleChange('origin', e.target.value)}
                            >
                                <option value="">Select origin…</option>
                                {ORIGIN_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                            <div className="form-hint">Is this spa service from India or Foreign?</div>
                            {errors.origin && <span className="form-error">{errors.origin}</span>}
                        </div>
                    </div>

                    {/* Description */}
                    <div className="form-group">
                        <label className="form-label" htmlFor="ad-description">Description *</label>
                        <textarea
                            id="ad-description"
                            className={`form-textarea ${errors.description ? 'form-input--error' : ''}`}
                            placeholder="Describe your spa — the ambiance, specialties, what makes you unique…"
                            value={form.description}
                            onChange={e => handleChange('description', e.target.value)}
                            rows={5}
                        />
                        {errors.description && <span className="form-error">{errors.description}</span>}
                    </div>

                    {/* Image URL */}
                    <div className="form-group">
                        <label className="form-label" htmlFor="ad-image">Image URL</label>
                        <input
                            id="ad-image"
                            type="url"
                            className="form-input"
                            placeholder="https://… (leave blank for default)"
                            value={form.imageUrl}
                            onChange={e => handleChange('imageUrl', e.target.value)}
                        />
                        <div className="form-hint">
                            Upload high-resolution, well-lit photos of your space.
                            Use a direct image URL (e.g. from Unsplash).
                        </div>
                        {form.imageUrl && (
                            <div className="image-preview">
                                <img
                                    src={form.imageUrl}
                                    alt="Preview"
                                    onError={e => e.target.style.display = 'none'}
                                />
                            </div>
                        )}
                    </div>

                    {/* Data binding info */}
                    <div className="form-info-banner">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                        <p>
                            <strong>Tag Binding:</strong> Your selected <em>Style</em>, <em>City</em>, and <em>Services</em> automatically
                            become filterable tags on the customer search panel the moment you publish.
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="form-actions">
                        <Link to="/admin" className="btn btn-secondary">Cancel</Link>
                        <button
                            id="submit-ad-btn"
                            type="submit"
                            className="btn btn-primary btn-lg"
                            disabled={submitting || success}
                        >
                            {submitting ? (
                                <><span className="spinner" /> Publishing…</>
                            ) : success ? (
                                <>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    Published!
                                </>
                            ) : (
                                isEdit ? 'Save Changes' : 'Publish Listing'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
