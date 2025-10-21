import React from 'react';

interface Attraction { name: string; description: string; }
interface CityDetail { id: number; name: string; country: string; imageUrl: string; attractions: Attraction[]; }

interface EntertainmentCityDetailPageProps {
    cityId: number;
}

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001';

const EntertainmentCityDetailPage: React.FC<EntertainmentCityDetailPageProps> = ({ cityId }) => {
    const [city, setCity] = React.useState<CityDetail | null>(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | undefined>();

    React.useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const res = await fetch(`${API_BASE}/api/entertainment/cities/${cityId}`);
                if (!res.ok) throw new Error(`Failed to fetch city: ${res.status}`);
                const data = await res.json();
                if (mounted) setCity(data);
            } catch (e: any) {
                if (mounted) setError(e?.message ?? 'Unknown error');
            } finally {
                if (mounted) setLoading(false);
            }
        })();
        return () => { mounted = false; };
    }, [cityId]);

    if (loading) return <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">Ładowanie...</main>;
    if (error) return <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-red-600">Błąd: {error}</main>;
    if (!city) return null;

    return (
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="aspect-[21/9] w-full overflow-hidden rounded-xl bg-gray-200">
                <img src={city.imageUrl} alt={city.name} className="h-full w-full object-cover" />
            </div>
            <h2 className="text-3xl font-bold mt-4 text-gray-900">{city.name} — {city.country}</h2>
            <h3 className="text-xl font-semibold mt-6 mb-3 text-gray-900">Najciekawsze atrakcje</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {city.attractions.map((a, idx) => (
                    <li key={idx} className="p-4 rounded-lg border bg-white shadow-sm">
                        <p className="font-semibold text-gray-900">{a.name}</p>
                        <p className="text-sm text-gray-600 mt-1">{a.description}</p>
                    </li>
                ))}
            </ul>
        </main>
    );
};

export default EntertainmentCityDetailPage;


