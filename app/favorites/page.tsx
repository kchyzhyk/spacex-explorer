'use client';

import {useFavorites} from '@/hooks/useFavorites';
import {LaunchCard} from '@/components/LaunchCard';
import {Trash2} from 'lucide-react';

export default function FavoritesPage() {
    const {favorites, removeFavorite} = useFavorites();

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Favorite Launches
                </h1>
                {favorites.length > 0 && (
                    <button
                        onClick={() => {
                            if (confirm('Remove all favorites?')) {
                                favorites.forEach(f => removeFavorite(f.id));
                            }
                        }}
                        className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                    >
                        <Trash2 className="w-4 h-4"/>
                        Clear All
                    </button>
                )}
            </div>

            {favorites.length === 0 && (
                <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400 mb-2">No favorites yet</p>
                    <p className="text-sm text-gray-400">Star launches to save them here</p>
                </div>
            )}

            <div className="space-y-4">
                {favorites.map((launch) => (
                    <LaunchCard key={launch.id} launch={launch}/>
                ))}
            </div>
        </div>
    );
}