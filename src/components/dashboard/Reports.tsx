// ============================================
// REPORTS WITH EXPORT FUNCTIONALITY
// ============================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { exportToExcel, exportToCSV, exportToPDF, calculateDailySummary, formatCurrency } from '../../utils/exportUtils';

export const Reports = () => {
  const { sales } = useStore();
  const [dateFilter, setDateFilter] = useState(new Date().toISOString().split('T')[0]);
  const [exporting, setExporting] = useState(false);

  const filteredSales = sales.filter(
    (sale) => new Date(sale.date).toISOString().split('T')[0] === dateFilter
  );

  const summary = calculateDailySummary(filteredSales);

  const handleExport = async (format: 'excel' | 'csv' | 'pdf') => {
    setExporting(true);
    const filename = `laporan-penjualan-${dateFilter}`;

    try {
      switch (format) {
        case 'excel':
          exportToExcel(filteredSales, filename);
          break;
        case 'csv':
          exportToCSV(filteredSales, filename);
          break;
        case 'pdf':
          exportToPDF(filteredSales, summary, filename);
          break;
      }
    } catch (error) {
      console.error('Export error:', error);
    } finally {
      setTimeout(() => setExporting(false), 1000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Laporan Penjualan</h2>
          <p className="text-gray-400">Export dan analisis data penjualan</p>
        </div>

        {/* Date Filter */}
        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-400">Tanggal:</label>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-4 py-2 bg-black/50 border border-emerald-500/30 rounded-lg text-white focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Penjualan', value: formatCurrency(summary.totalSales), icon: '💰', color: 'from-emerald-500 to-cyan-500' },
          { label: 'Total Profit', value: formatCurrency(summary.totalProfit), icon: '📈', color: 'from-cyan-500 to-blue-500' },
          { label: 'Transaksi', value: summary.totalTransactions.toString(), icon: '🛒', color: 'from-blue-500 to-purple-500' },
          { label: 'Kategori Terlaris', value: summary.topCategory, icon: '🏆', color: 'from-purple-500 to-pink-500' },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card p-6"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-2xl mb-4`}>
              {stat.icon}
            </div>
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <p className="text-xl font-bold text-white truncate">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Shift Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6"
        >
          <h3 className="text-xl font-bold text-emerald-400 mb-4">Shift 1</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Penjualan:</span>
              <span className="font-bold text-white">{formatCurrency(summary.shift1Sales)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Transaksi:</span>
              <span className="font-bold text-white">
                {filteredSales.filter((s) => s.shift === 'Shift 1').length}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6"
        >
          <h3 className="text-xl font-bold text-cyan-400 mb-4">Shift 2</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Penjualan:</span>
              <span className="font-bold text-white">{formatCurrency(summary.shift2Sales)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Transaksi:</span>
              <span className="font-bold text-white">
                {filteredSales.filter((s) => s.shift === 'Shift 2').length}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Export Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <h3 className="text-xl font-bold text-purple-400 mb-4">Export Laporan</h3>
        <p className="text-gray-400 mb-6">
          Download laporan penjualan dalam berbagai format
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => handleExport('excel')}
            disabled={exporting || filteredSales.length === 0}
            className="flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-emerald-500 to-green-600 rounded-lg font-bold text-black hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="text-2xl">📊</span>
            <div className="text-left">
              <p className="text-sm">Export ke</p>
              <p className="text-lg">Excel</p>
            </div>
          </button>

          <button
            onClick={() => handleExport('csv')}
            disabled={exporting || filteredSales.length === 0}
            className="flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold text-black hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="text-2xl">📄</span>
            <div className="text-left">
              <p className="text-sm">Export ke</p>
              <p className="text-lg">CSV</p>
            </div>
          </button>

          <button
            onClick={() => handleExport('pdf')}
            disabled={exporting || filteredSales.length === 0}
            className="flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-bold text-black hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="text-2xl">📑</span>
            <div className="text-left">
              <p className="text-sm">Export ke</p>
              <p className="text-lg">PDF</p>
            </div>
          </button>
        </div>

        {filteredSales.length === 0 && (
          <p className="text-center text-gray-500 mt-6">
            Tidak ada data untuk tanggal yang dipilih
          </p>
        )}
      </motion.div>

      {/* Transaction Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <h3 className="text-xl font-bold text-pink-400 mb-4">Detail Transaksi</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-emerald-500/20">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Waktu</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Shift</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Kasir</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Items</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Pembayaran</th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">Total</th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">Profit</th>
              </tr>
            </thead>
            <tbody>
              {filteredSales.map((sale) => (
                <tr key={sale.id} className="border-b border-emerald-500/10 hover:bg-emerald-500/5 transition-colors">
                  <td className="py-3 px-4 text-white">
                    {new Date(sale.date).toLocaleTimeString('id-ID')}
                  </td>
                  <td className="py-3 px-4 text-white">{sale.shift}</td>
                  <td className="py-3 px-4 text-white">{sale.userName}</td>
                  <td className="py-3 px-4 text-white">{sale.items.length}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">
                      {sale.paymentMethod}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-emerald-400">
                    {formatCurrency(sale.total)}
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-cyan-400">
                    {formatCurrency(sale.profit)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredSales.length === 0 && (
            <p className="text-center text-gray-500 py-8">Tidak ada transaksi</p>
          )}
        </div>
      </motion.div>
    </div>
  );
};
