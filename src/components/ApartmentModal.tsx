import React, { useEffect } from 'react';
import { Apartment } from '../types.ts';
import { XMarkIcon, UsersIcon, BedIcon, BathIcon } from './icons.tsx';

interface ApartmentModalProps {
    apartment: Apartment | null;
    onClose: () => void;
}

const ApartmentModal: React.FC<ApartmentModalProps> = ({ apartment, onClose }) => {
    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
           if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!apartment) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center p-4 animate-fadeIn" onClick={onClose}>
            <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative animate-slideUp" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 z-10">
                    <XMarkIcon />
                </button>
                <div className="aspect-[16/9] w-full">
                    <img src={apartment.image} alt={apartment.title} className="h-full w-full object-cover rounded-t-2xl" />
                </div>
                <div className="p-8">
                    <h2 className="text-3xl font-bold text-gray-900">{apartment.title}</h2>
                    <p className="text-md text-gray-500 mt-1">{apartment.city}</p>
                    <div className="flex items-center gap-4 mt-4 text-md text-gray-700 border-b pb-4 mb-4">
                        <span className="flex items-center"><UsersIcon /> {apartment.guests} gości</span>
                        <span className="flex items-center"><BedIcon /> {apartment.bedrooms} sypialni</span>
                        <span className="flex items-center"><BathIcon /> {apartment.bathrooms} łazienki</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{apartment.description}</p>
                    <div className="mt-6 flex justify-between items-center">
                         <p className="text-2xl"><span className="font-bold text-gray-900">{apartment.price} PLN</span> / noc</p>
                         <button className="bg-red-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-red-600 transition-colors transform hover:scale-105">Rezerwuj teraz</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApartmentModal;
