import { useState, useEffect } from 'react';

export const useFavorites = (): [number[], (id: number) => void] => {
    const [favorites, setFavorites] = useState<number[]>(() => {
        try {
            const savedFavorites = localStorage.getItem('favorites');
            return savedFavorites ? JSON.parse(savedFavorites) : [];
        } catch (error) {
            console.error("Could not parse favorites from localStorage", error);
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (id: number) => {
        setFavorites(prev =>
            prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
        );
    };

    return [favorites, toggleFavorite];
};
