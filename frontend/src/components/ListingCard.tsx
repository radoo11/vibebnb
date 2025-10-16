import React from 'react';
import { Apartment } from '../types.ts';
import { HeartIcon, StarIcon } from './icons.tsx';
import { useOwners } from '../hooks/useOwners.ts';

interface ListingCardProps {
    apartment: Apartment;
    isFavorite: boolean;
    onToggleFavorite: (id: number) => void;
    onClick: () => void;
}

const ListingCard: React.FC<ListingCardProps> = ({ apartment, isFavorite, onToggleFavorite, onClick }) => {
    const { owners } = useOwners();
    const owner = apartment.ownerId ? owners[apartment.ownerId] : undefined;
    const [showOwner, setShowOwner] = React.useState(false);

    return (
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

                {owner && (
                    <div className="mt-3 flex items-center gap-2">
                        <button onClick={(e) => { e.stopPropagation(); setShowOwner(true); }} className="flex items-center gap-2">
                            <img src={owner.avatarUrl} alt={owner.name} className="w-8 h-8 rounded-full object-cover" />
                            <span className="text-sm text-gray-800">{owner.name}</span>
                        </button>
                    </div>
                )}
            </div>

            {showOwner && owner && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-20" onClick={(e) => { e.stopPropagation(); setShowOwner(false); }}>
                    <div className="bg-white rounded-lg p-4 max-w-sm w-full shadow-xl" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center gap-3">
                            <img src={owner.avatarUrl} alt={owner.name} className="w-12 h-12 rounded-full object-cover" />
                            <div>
                                <p className="font-semibold text-gray-900">{owner.name}</p>
                                <p className="text-xs text-gray-500">Dołączył(a): {owner.joinedAt}</p>
                            </div>
                        </div>
                        <div className="mt-3">
                            <p className="text-sm font-medium text-gray-800">Opinie</p>
                            <ul className="mt-2 space-y-2 max-h-40 overflow-auto">
                                {owner.reviews.map((r, idx) => (
                                    <li key={idx} className="text-sm text-gray-700">
                                        <span className="font-semibold">{r.author}</span>: {r.comment} <span className="text-gray-500">({r.rating.toFixed(2)})</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="mt-4 text-right">
                            <button className="px-3 py-1 rounded-md bg-gray-900 text-white text-sm" onClick={() => setShowOwner(false)}>Zamknij</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ListingCard;
