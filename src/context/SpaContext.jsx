import React, { createContext, useContext, useState, useEffect } from 'react';

const SpaContext = createContext();

const SEED_ADS = [
    {
        id: '1',
        name: 'Lotus Thai Wellness',
        city: 'Gurgaon',
        ethnicity: 'Thai',
        experience: 12,
        serviceTypes: ['Massage', 'Aromatherapy'],
        description: 'Authentic Thai healing traditions blended with modern luxury. Our expert therapists use ancient techniques to restore your energy and balance.',
        imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
        priceRange: 'Luxury',
        rating: 4.9,
        reviews: 128,
        createdAt: new Date('2024-01-15').toISOString(),
        origin: 'Foreign',
    },
    {
        id: '2',
        name: 'Bali Bliss Spa',
        city: 'Mumbai',
        ethnicity: 'Balinese',
        experience: 8,
        serviceTypes: ['Body Wrap', 'Stone Therapy', 'Massage'],
        description: 'Transport yourself to the tranquil shores of Bali. Experience traditional Balinese rituals using volcanic stones and exotic floral oils.',
        imageUrl: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=600&q=80',
        priceRange: 'Mid-range',
        rating: 4.7,
        reviews: 94,
        createdAt: new Date('2024-02-01').toISOString(),
        origin: 'Foreign',
    },
    {
        id: '3',
        name: 'Ayur Ananda',
        city: 'Bangalore',
        ethnicity: 'Ayurvedic',
        experience: 20,
        serviceTypes: ['Massage', 'Facial', 'Body Wrap'],
        description: '5,000 years of Ayurvedic wisdom distilled into transformative wellness rituals. Our Vaidyas craft personalized treatments for deep healing.',
        imageUrl: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&q=80',
        priceRange: 'Luxury',
        rating: 4.8,
        reviews: 211,
        createdAt: new Date('2024-01-08').toISOString(),
        origin: 'India',
    },
    {
        id: '4',
        name: 'Sakura Japanese Spa',
        city: 'Delhi',
        ethnicity: 'Japanese',
        experience: 6,
        serviceTypes: ['Facial', 'Aromatherapy', 'Stone Therapy'],
        description: 'Inspired by the Japanese philosophy of Ikigai, our spa crafts serene experiences using hinoki wood, matcha, and sakura blossom rituals.',
        imageUrl: 'https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?w=600&q=80',
        priceRange: 'Mid-range',
        rating: 4.6,
        reviews: 73,
        createdAt: new Date('2024-03-10').toISOString(),
        origin: 'Foreign',
    },
    {
        id: '5',
        name: 'Stockholm Serenity',
        city: 'Pune',
        ethnicity: 'Swedish',
        experience: 10,
        serviceTypes: ['Massage', 'Stone Therapy'],
        description: 'Classic Swedish massage techniques refined over a decade. The perfect antidote to urban stress — pure, effective, and deeply therapeutic.',
        imageUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80',
        priceRange: 'Budget',
        rating: 4.5,
        reviews: 56,
        createdAt: new Date('2024-02-20').toISOString(),
        origin: 'Foreign',
    },
    {
        id: '6',
        name: 'Deep Earth Wellness',
        city: 'Hyderabad',
        ethnicity: 'Deep Tissue',
        experience: 15,
        serviceTypes: ['Massage', 'Body Wrap', 'Aromatherapy'],
        description: 'Specialized deep tissue and sports recovery treatments designed for the modern professional. Restore, reset, and reclaim your vitality.',
        imageUrl: 'https://images.unsplash.com/photo-1491841573634-28140fc7ced7?w=600&q=80',
        priceRange: 'Mid-range',
        rating: 4.8,
        reviews: 142,
        createdAt: new Date('2024-01-28').toISOString(),
        origin: 'India',
    },
];

export function SpaProvider({ children }) {
    const [ads, setAds] = useState(() => {
        try {
            const stored = localStorage.getItem('serene_ads');
            if (stored) {
                const parsed = JSON.parse(stored);
                return parsed.map(ad => ({ ...ad, origin: ad.origin || 'India' }));
            }
            return SEED_ADS;
        } catch {
            return SEED_ADS;
        }
    });

    const [wishlist, setWishlist] = useState(() => {
        try {
            const stored = localStorage.getItem('serene_wishlist');
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('serene_ads', JSON.stringify(ads));
    }, [ads]);

    useEffect(() => {
        localStorage.setItem('serene_wishlist', JSON.stringify(wishlist));
    }, [wishlist]);

    const addAd = (adData) => {
        const newAd = {
            ...adData,
            id: Date.now().toString(),
            rating: 4.5,
            reviews: 0,
            createdAt: new Date().toISOString(),
        };
        setAds(prev => [newAd, ...prev]);
        return newAd;
    };

    const updateAd = (id, adData) => {
        setAds(prev => prev.map(ad => ad.id === id ? { ...ad, ...adData } : ad));
    };

    const deleteAd = (id) => {
        setAds(prev => prev.filter(ad => ad.id !== id));
        setWishlist(prev => prev.filter(wId => wId !== id));
    };

    const toggleWishlist = (id) => {
        setWishlist(prev =>
            prev.includes(id) ? prev.filter(wId => wId !== id) : [...prev, id]
        );
    };

    const isWishlisted = (id) => wishlist.includes(id);

    return (
        <SpaContext.Provider value={{ ads, wishlist, addAd, updateAd, deleteAd, toggleWishlist, isWishlisted }}>
            {children}
        </SpaContext.Provider>
    );
}

export function useSpa() {
    const ctx = useContext(SpaContext);
    if (!ctx) throw new Error('useSpa must be used within SpaProvider');
    return ctx;
}

export { SpaContext };
