import React from 'react';

interface CityCard {
    id: number;
    name: string;
    country: string;
    imageUrl: string;
}

interface EntertainmentPageProps {
    onOpenCity: (id: number) => void;
}

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001';

const EntertainmentPage: React.FC<EntertainmentPageProps> = ({ onOpenCity }) => {
    const [cities, setCities] = React.useState<CityCard[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | undefined>();

    React.useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const res = await fetch(`${API_BASE}/api/entertainment/cities`);
                if (!res.ok) throw new Error(`Failed to fetch cities: ${res.status}`);
                const data = await res.json();
                if (mounted) setCities(data);
            } catch (e: any) {
                if (mounted) setError(e?.message ?? 'Unknown error');
            } finally {
                if (mounted) setLoading(false);
            }
        })();
        return () => { mounted = false; };
    }, []);

    if (loading) return <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">Ładowanie...</main>;
    if (error) return <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-red-600">Błąd: {error}</main>;

    return (
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Rozrywka — Popularne miasta</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {cities.map(city => (
                    <button key={city.id} onClick={() => onOpenCity(city.id)} className="group text-left">
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-200">
                            <img src={city.imageUrl} alt={city.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                        </div>
                        <div className="mt-2">
                            <p className="text-md font-semibold text-gray-800">{city.name}</p>
                            <p className="text-sm text-gray-500">{city.country}</p>
                        </div>
                    </button>
                ))}
            </div>
        </main>
    );
};

export default EntertainmentPage;


