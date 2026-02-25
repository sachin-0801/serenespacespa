import { Link } from 'react-router-dom';
import { useSpa } from '../context/SpaContext';
import SpaCard from '../components/SpaCard';
import './WishlistPage.css';

export default function WishlistPage() {
    const { ads, wishlist } = useSpa();
    const savedAds = ads.filter(ad => wishlist.includes(ad.id));

    return (
        <div className="wishlist-page">
            <div className="wishlist-page__header">
                <div className="container">
                    <p className="admin-eyebrow">✦ My Collection</p>
                    <h1 className="admin-title">Saved Retreats</h1>
                    <p className="admin-subtitle">
                        {savedAds.length > 0
                            ? `You have ${savedAds.length} spa${savedAds.length > 1 ? 's' : ''} saved to your wishlist.`
                            : 'Your wishlist is empty. Start exploring to save your favorites.'}
                    </p>
                </div>
            </div>

            <div className="container wishlist-page__body">
                {savedAds.length > 0 ? (
                    <div className="grid-cards">
                        {savedAds.map(ad => (
                            <SpaCard key={ad.id} ad={ad} />
                        ))}
                    </div>
                ) : (
                    <div className="wishlist-empty">
                        <div className="wishlist-empty__icon">🌿</div>
                        <h3>No saved spas yet</h3>
                        <p>Tap the ♥ heart on any spa card to save it here for later.</p>
                        <Link to="/" className="btn btn-primary">Browse Spas</Link>
                    </div>
                )}
            </div>
        </div>
    );
}
