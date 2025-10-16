import React from 'react';

const DashboardChart = () => {
    const data = [
        { month: 'Sty', rentals: 65 }, { month: 'Lut', rentals: 59 }, { month: 'Mar', rentals: 80 },
        { month: 'Kwi', rentals: 81 }, { month: 'Maj', rentals: 56 }, { month: 'Cze', rentals: 55 },
    ];
    const maxRentals = Math.max(...data.map(d => d.rentals), 100);

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-6 text-gray-800">Liczba wynajmów w ostatnich 6 miesiącach</h3>
            <div className="flex justify-around h-64 border-l border-b border-gray-200 pl-4 pb-4">
                {data.map(item => (
                    <div key={item.month} className="h-full flex flex-col justify-end items-center w-1/6 group">
                        <div 
                           className="w-1/2 bg-red-400 group-hover:bg-red-500 transition-all duration-300 rounded-t-md relative" 
                           style={{ height: `${(item.rentals / maxRentals) * 100}%` }}
                        >
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-sm font-bold text-gray-700">{item.rentals}</span>
                        </div>
                        <span className="text-sm mt-2 text-gray-500">{item.month}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DashboardChart;
