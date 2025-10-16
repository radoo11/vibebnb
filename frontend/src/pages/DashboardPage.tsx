import React from 'react';
import DashboardChart from '../components/DashboardChart.tsx';

const DashboardPage = () => {
    return (
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Panel właściciela</h2>
            <DashboardChart />
        </main>
    );
};

export default DashboardPage;
