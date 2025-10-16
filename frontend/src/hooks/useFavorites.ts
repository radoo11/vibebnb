import { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001';

export const useFavorites = (): [number[], (id: number) => void] => {
    const [favorites, setFavorites] = useState<number[]>([]);

    // Load favorites from backend on mount
    useEffect(() => {
        let isMounted = true;
        (async () => {
            try {
                const res = await fetch(`${API_BASE}/api/favorites`);
                if (!res.ok) throw new Error(`Failed to load favorites: ${res.status}`);
                const data = await res.json();
                if (isMounted && Array.isArray(data)) {
                    setFavorites(data);
                }
            } catch (error) {
                console.error('Could not fetch favorites from backend', error);
            }
        })();
        return () => {
            isMounted = false;
        };
    }, []);

    // Toggle favorite by calling backend (keeps existing return type: void)
    const toggleFavorite = (id: number) => {
        void (async () => {
            try {
                const isFav = favorites.includes(id);
                if (isFav) {
                    const res = await fetch(`${API_BASE}/api/favorites/${id}`, { method: 'DELETE' });
                    if (!res.ok) throw new Error('Failed to remove favorite');
                    const data = await res.json();
                    setFavorites(Array.isArray(data) ? data : (data?.favorites ?? []));
                } else {
                    const res = await fetch(`${API_BASE}/api/favorites`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ id })
                    });
                    if (!res.ok) throw new Error('Failed to add favorite');
                    const data = await res.json();
                    setFavorites(Array.isArray(data) ? data : (data?.favorites ?? []));
                }
            } catch (error) {
                console.error('Could not toggle favorite', error);
            }
        })();
    };

    return [favorites, toggleFavorite];
};
