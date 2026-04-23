import {useState, useEffect} from 'react';
import {FavoriteLaunch, Launch} from '@/types';

const FAVORITES_KEY = 'spacex_favorites';

const getInitialFavorites = (): FavoriteLaunch[] => {
    if (typeof window === 'undefined') return [];

    const stored = localStorage.getItem(FAVORITES_KEY);
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch (error) {
            console.error('Failed to parse favorites:', error);
        }
    }
    return [];
};

export function useFavorites() {
    const [favorites, setFavorites] = useState<FavoriteLaunch[]>(getInitialFavorites);
    
    useEffect(() => {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }, [favorites]);

    const addFavorite = (launch: Launch) => {
        const favorite: FavoriteLaunch = {
            ...launch,
            addedAt: Date.now(),
        };
        setFavorites(prev => [...prev, favorite]);
    };

    const removeFavorite = (launchId: string) => {
        setFavorites(prev => prev.filter(fav => fav.id !== launchId));
    };

    const isFavorite = (launchId: string): boolean => {
        return favorites.some(fav => fav.id === launchId);
    };

    const toggleFavorite = (launch: Launch) => {
        if (isFavorite(launch.id)) {
            removeFavorite(launch.id);
        } else {
            addFavorite(launch);
        }
    };

    return {
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        toggleFavorite,
    };
}