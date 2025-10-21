import React, { useState } from 'react';

export type Page = 'home' | 'favorites' | 'dashboard' | 'entertainment' | { kind: 'cityDetail', id: number };

interface HeaderProps {
    onSearch: (term: string) => void;
    onGuestsChange: (count: number) => void;
    onNavigate: (page: Page) => void;
    activePage: Page;
}

const Header: React.FC<HeaderProps> = ({ onSearch, onGuestsChange, onNavigate, activePage }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [guests, setGuests] = useState(1);
    
    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSearch(searchTerm);
    }

    return (
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
                        <span className="text-2xl" role="img" aria-label="logo">🏠</span>
                        <span className="text-xl font-bold text-red-500 hidden sm:block">RentApp</span>
                    </div>
                    
                    <form onSubmit={handleSearch} className="flex-1 max-w-lg">
                        <div className="flex items-center border rounded-full shadow-md hover:shadow-lg transition-shadow duration-200">
                           <input 
                                type="text"
                                placeholder="Szukaj według miasta..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="flex-grow p-2 pl-5 bg-transparent rounded-l-full focus:outline-none"
                            />
                            <div className="h-6 border-l"></div>
                            <input 
                                type="number"
                                min="1"
                                value={guests}
                                onChange={(e) => {
                                    const newGuests = parseInt(e.target.value, 10) || 1;
                                    setGuests(newGuests);
                                    onGuestsChange(newGuests);
                                }}
                                className="w-20 p-2 text-center bg-transparent focus:outline-none"
                            />
                            <button type="submit" className="bg-red-500 text-white p-2 rounded-full m-1.5 hover:bg-red-600 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                    <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 100 13.5 6.75 6.75 0 000-13.5zM2.25 10.5a8.25 8.25 0 1114.59 5.28l4.69 4.69a.75.75 0 11-1.06 1.06l-4.69-4.69A8.25 8.25 0 012.25 10.5z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </div>
                    </form>
                    
                    <nav className="flex items-center gap-4 sm:gap-6">
                        <button onClick={() => onNavigate('favorites')} className={`text-sm font-medium ${activePage === 'favorites' ? 'text-red-500' : 'text-gray-600'} hover:text-red-500 transition-colors`}>Ulubione</button>
                        <button onClick={() => onNavigate('entertainment')} className={`text-sm font-medium ${(activePage === 'entertainment' || (typeof activePage === 'object' && activePage.kind === 'cityDetail')) ? 'text-red-500' : 'text-gray-600'} hover:text-red-500 transition-colors`}>Rozrywka</button>
                        <button onClick={() => onNavigate('dashboard')} className={`text-sm font-medium ${activePage === 'dashboard' ? 'text-red-500' : 'text-gray-600'} hover:text-red-500 transition-colors`}>Panel</button>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;
