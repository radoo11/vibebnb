import React from 'react';
import ListingCard from '../components/ListingCard.tsx';
import { Apartment } from '../types.ts';

interface FavoritesPageProps {
    favoriteApartments: Apartment[];
    favorites: number[];
    onToggleFavorite: (id: number) => void;
    onApartmentClick: (apartment: Apartment) => void;
}

const FavoritesPage: React.FC<FavoritesPageProps> = ({ favoriteApartments, favorites, onToggleFavorite, onApartmentClick }) => {
    return (
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Twoje ulubione miejsca</h2>
            {favoriteApartments.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
                    {favoriteApartments.map(apt => (
                        <ListingCard
                            key={apt.id}
                            apartment={apt}
                            isFavorite={favorites.includes(apt.id)}
                            onToggleFavorite={onToggleFavorite}
                            onClick={() => onApartmentClick(apt)}
                        />
                    ))}
                </div>
            ) : (
                <p className="text-gray-500 text-center py-10">Nie masz jeszcze żadnych ulubionych miejsc. Dodaj je, klikając serduszko!</p>
            )}
        </main>
    );
};

export default FavoritesPage;
