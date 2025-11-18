// ============================================
// DASHBOARD PAGE
// ============================================

import { useState } from 'react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { Overview } from '../components/dashboard/Overview';
import { SalesInput } from '../components/dashboard/SalesInput';
import { Reports } from '../components/dashboard/Reports';

export const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview />;
      case 'sales':
        return <SalesInput />;
      case 'reports':
        return <Reports />;
      case 'products':
        return (
          <div className="glass-card p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Manajemen Produk</h2>
            <p className="text-gray-400">Fitur ini akan segera hadir</p>
          </div>
        );
      case 'inventory':
        return (
          <div className="glass-card p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Inventory Tracking</h2>
            <p className="text-gray-400">Fitur ini akan segera hadir</p>
          </div>
        );
      case 'settings':
        return (
          <div className="glass-card p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Pengaturan</h2>
            <p className="text-gray-400">Fitur ini akan segera hadir</p>
          </div>
        );
      default:
        return <Overview />;
    }
  };

  return (
    <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </DashboardLayout>
  );
};
