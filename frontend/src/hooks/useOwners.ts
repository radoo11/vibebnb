import React from 'react';

import React from 'react';

export interface UseOwnersResult {
    owners: Record<number, { id: number; name: string; avatarUrl: string; joinedAt: string; reviews: { author: string; rating: number; comment: string; date: string }[] }>;
    isLoading: boolean;
    error?: string;
}

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001';

export function useOwners(): UseOwnersResult {
    const [owners, setOwners] = React.useState<UseOwnersResult['owners']>({});
    const [isLoading, setIsLoading] = React.useState(true);
    const [error, setError] = React.useState<string | undefined>(undefined);

    React.useEffect(() => {
        let isMounted = true;
        (async () => {
            try {
                const res = await fetch(`${API_BASE}/api/owners`);
                if (!res.ok) throw new Error(`Failed to fetch owners: ${res.status}`);
                const data = await res.json();
                if (!Array.isArray(data)) throw new Error('Owners response malformed');
                const map: UseOwnersResult['owners'] = {};
                for (const o of data) {
                    map[o.id] = o;
                }
                if (isMounted) setOwners(map);
            } catch (e: any) {
                if (isMounted) setError(e?.message ?? 'Unknown error');
            } finally {
                if (isMounted) setIsLoading(false);
            }
        })();
        return () => { isMounted = false; };
    }, []);

    return { owners, isLoading, error };
}
