import React from 'react';
import { Apartment } from '../types.ts';
import { HeartIcon, StarIcon } from './icons.tsx';

interface ListingCardProps {
    apartment: Apartment;
    isFavorite: boolean;
    onToggleFavorite: (id: number) => void;
    onClick: () => void;
}

const ListingCard: React.FC<ListingCardProps> = ({ apartment, isFavorite, onToggleFavorite, onClick }) => (
    <div className="fade-in group relative cursor-pointer" onClick={onClick}>
        <HeartIcon isFavorite={isFavorite} onClick={(e) => { e.stopPropagation(); onToggleFavorite(apartment.id); }} />
        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-200">
            <img src={apartment.image} alt={apartment.title} className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105" />
        </div>
        <div className="mt-2">
            <div className="flex justify-between items-start">
                <h3 className="text-md font-semibold text-gray-800 pr-2">{apartment.title}</h3>
                <div className="flex items-center gap-1 flex-shrink-0">
                    <StarIcon />
                    <span className="text-sm text-gray-600">{apartment.rating.toFixed(2)}</span>
                </div>
            </div>
            <p className="text-sm text-gray-500">{apartment.city}</p>
            <p className="mt-1"><span className="font-bold text-gray-900">{apartment.price} PLN</span> / noc</p>
        </div>
    </div>
);

export default ListingCard;
