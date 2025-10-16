import React from 'react';
import ListingCard from '../components/ListingCard.tsx';
import { Apartment } from '../types.ts';

interface HomePageProps {
    apartments: Apartment[];
    favorites: number[];
    onToggleFavorite: (id: number) => void;
    onApartmentClick: (apartment: Apartment) => void;
}

const HomePage: React.FC<HomePageProps> = ({ apartments, favorites, onToggleFavorite, onApartmentClick }) => {
    return (
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {apartments.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
                    {apartments.map(apt => (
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
                <p className="text-gray-500 text-center py-10">Nie znaleziono apartamentów spełniających Twoje kryteria.</p>
            )}
        </main>
    );
};

export default HomePage;
