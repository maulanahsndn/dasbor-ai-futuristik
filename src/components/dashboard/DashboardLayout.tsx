// ============================================
// DASHBOARD LAYOUT WITH SIDEBAR
// ============================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const menuItems = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'sales', label: 'Input Penjualan', icon: '💰' },
  { id: 'products', label: 'Produk', icon: '👕' },
  { id: 'inventory', label: 'Inventory', icon: '📦' },
  { id: 'reports', label: 'Laporan', icon: '📈' },
  { id: 'settings', label: 'Pengaturan', icon: '⚙️' },
];

export const DashboardLayout = ({ children, activeTab, onTabChange }: DashboardLayoutProps) => {
  const navigate = useNavigate();
  const { user, logout, theme, setTheme } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const themes = [
    { id: 'black-neon-emerald', name: 'Emerald', color: 'bg-emerald-500' },
    { id: 'dark-red-cinematic', name: 'Crimson', color: 'bg-red-600' },
    { id: 'dark-orange-cinematic', name: 'Orange', color: 'bg-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed left-0 top-0 h-full w-64 glass-card border-r border-emerald-500/20 z-50 overflow-y-auto"
          >
            {/* Logo */}
            <div className="p-6 border-b border-emerald-500/20">
              <h1 className="text-2xl font-bold">
                <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Fashion Sales
                </span>
              </h1>
              <p className="text-xs text-gray-400 mt-1">Admin System</p>
            </div>

            {/* Menu Items */}
            <nav className="p-4 space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/50 text-emerald-400'
                      : 'text-gray-400 hover:bg-emerald-500/10 hover:text-emerald-300'
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>

            {/* Theme Selector */}
            <div className="p-4 border-t border-emerald-500/20 mt-auto">
              <p className="text-xs text-gray-400 mb-3">Theme</p>
              <div className="flex gap-2">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id as any)}
                    className={`flex-1 h-10 rounded-lg ${t.color} ${
                      theme === t.id ? 'ring-2 ring-white' : 'opacity-50 hover:opacity-100'
                    } transition-all duration-300`}
                    title={t.name}
                  />
                ))}
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`${sidebarOpen ? 'ml-64' : 'ml-0'} transition-all duration-300`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-40 glass-card border-b border-emerald-500/20 px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Toggle Sidebar */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-emerald-500/10 rounded-lg transition-colors"
            >
              <svg
                className="w-6 h-6 text-emerald-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-3 px-4 py-2 hover:bg-emerald-500/10 rounded-lg transition-colors"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center text-black font-bold">
                  {user?.name.charAt(0).toUpperCase()}
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-white">{user?.name}</p>
                  <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
                </div>
              </button>

              {/* Dropdown */}
              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-48 glass-card border border-emerald-500/20 rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => onTabChange('settings')}
                      className="w-full px-4 py-3 text-left text-gray-300 hover:bg-emerald-500/10 transition-colors"
                    >
                      ⚙️ Pengaturan
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-3 text-left text-red-400 hover:bg-red-500/10 transition-colors border-t border-emerald-500/20"
                    >
                      🚪 Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
};
