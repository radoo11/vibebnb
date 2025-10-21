import React, { useState, useMemo } from 'react';
import Header, { Page } from './components/Header.tsx';
import HomePage from './pages/HomePage.tsx';
import FavoritesPage from './pages/FavoritesPage.tsx';
import DashboardPage from './pages/DashboardPage.tsx';
import EntertainmentPage from './pages/EntertainmentPage.tsx';
import EntertainmentCityDetailPage from './pages/EntertainmentCityDetailPage.tsx';
import ApartmentModal from './components/ApartmentModal.tsx';
import ChatbotIcon from './components/ChatbotIcon.tsx';
import { apartmentsData } from './data/apartments.ts';
import { useFavorites } from './hooks/useFavorites.ts';
import { Apartment } from './types.ts';

const App = () => {
    const [currentPage, setCurrentPage] = useState<Page>('home');
    const [searchTerm, setSearchTerm] = useState('');
    const [guestCount, setGuestCount] = useState(1);
    const [selectedApartment, setSelectedApartment] = useState<Apartment | null>(null);
    const [favorites, toggleFavorite] = useFavorites();

    const filteredApartments = useMemo(() => {
        return apartmentsData.filter(apt => 
            apt.city.toLowerCase().includes(searchTerm.toLowerCase()) && apt.guests >= guestCount
        );
    }, [searchTerm, guestCount]);

    const favoriteApartments = useMemo(() => {
        return apartmentsData.filter(apt => favorites.includes(apt.id));
    }, [favorites]);

    const renderContent = () => {
        if (typeof currentPage === 'object' && currentPage.kind === 'cityDetail') {
            return <EntertainmentCityDetailPage cityId={currentPage.id} />;
        }
        switch(currentPage) {
            case 'favorites':
                return (
                    <FavoritesPage 
                        favoriteApartments={favoriteApartments}
                        favorites={favorites}
                        onToggleFavorite={toggleFavorite}
                        onApartmentClick={setSelectedApartment}
                    />
                );
            case 'entertainment':
                return (
                    <EntertainmentPage onOpenCity={(id) => setCurrentPage({ kind: 'cityDetail', id })} />
                );
            case 'dashboard':
                return <DashboardPage />;
            case 'home':
            default:
                return (
                    <HomePage 
                        apartments={filteredApartments}
                        favorites={favorites}
                        onToggleFavorite={toggleFavorite}
                        onApartmentClick={setSelectedApartment}
                    />
                );
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header 
                onSearch={setSearchTerm} 
                onGuestsChange={setGuestCount}
                onNavigate={setCurrentPage}
                activePage={currentPage}
            />
            <div className="flex-grow">
                {renderContent()}
            </div>
            <footer className="bg-gray-100 mt-12 py-6 border-t">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
                    © {new Date().getFullYear()} RentApp. Wszelkie prawa zastrzeżone.
                </div>
            </footer>
            
            <ApartmentModal 
                apartment={selectedApartment}
                onClose={() => setSelectedApartment(null)}
            />
            <ChatbotIcon />
        </div>
    );
};

export default App;
