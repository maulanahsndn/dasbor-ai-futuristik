// ============================================
// DASHBOARD OVERVIEW WITH ANIMATED CHARTS
// ============================================

import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useStore } from '../../store/useStore';
import { formatCurrency } from '../../utils/exportUtils';

export const Overview = () => {
  const { sales, products } = useStore();
  const todaySales = useStore((state) => state.getTodaySales());

  // Calculate stats
  const totalSalesToday = todaySales.reduce((sum, sale) => sum + sale.total, 0);
  const totalProfitToday = todaySales.reduce((sum, sale) => sum + sale.profit, 0);
  const totalTransactions = todaySales.length;
  const avgTransaction = totalTransactions > 0 ? totalSalesToday / totalTransactions : 0;

  // Sales by category
  const categoryData = products.reduce((acc, product) => {
    const categorySales = todaySales.reduce((sum, sale) => {
      const items = sale.items.filter((item) => item.category === product.category);
      return sum + items.reduce((s, i) => s + i.subtotal, 0);
    }, 0);

    const existing = acc.find((item) => item.name === product.category);
    if (existing) {
      existing.value += categorySales;
    } else if (categorySales > 0) {
      acc.push({ name: product.category, value: categorySales });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  // Sales by shift
  const shiftData = [
    {
      name: 'Shift 1',
      sales: todaySales.filter((s) => s.shift === 'Shift 1').reduce((sum, s) => sum + s.total, 0),
    },
    {
      name: 'Shift 2',
      sales: todaySales.filter((s) => s.shift === 'Shift 2').reduce((sum, s) => sum + s.total, 0),
    },
  ];

  // Hourly sales (last 7 days)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date;
  });

  const dailyData = last7Days.map((date) => {
    const dateStr = date.toISOString().split('T')[0];
    const daySales = sales.filter(
      (sale) => new Date(sale.date).toISOString().split('T')[0] === dateStr
    );
    return {
      date: date.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric' }),
      sales: daySales.reduce((sum, s) => sum + s.total, 0),
      profit: daySales.reduce((sum, s) => sum + s.profit, 0),
    };
  });

  const COLORS = ['#00ffaa', '#22d3ee', '#8b5cf6', '#f59e0b', '#ef4444', '#10b981'];

  const stats = [
    { label: 'Total Penjualan', value: formatCurrency(totalSalesToday), icon: '💰', color: 'from-emerald-500 to-cyan-500' },
    { label: 'Total Profit', value: formatCurrency(totalProfitToday), icon: '📈', color: 'from-cyan-500 to-blue-500' },
    { label: 'Transaksi', value: totalTransactions.toString(), icon: '🛒', color: 'from-blue-500 to-purple-500' },
    { label: 'Rata-rata', value: formatCurrency(avgTransaction), icon: '📊', color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h2>
        <p className="text-gray-400">Ringkasan penjualan hari ini</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card p-6 hover:scale-105 transition-transform duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-card p-6"
        >
          <h3 className="text-xl font-bold text-emerald-400 mb-4">Tren Penjualan 7 Hari</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="date" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: '1px solid #00ffaa',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#00ffaa" strokeWidth={3} name="Penjualan" />
              <Line type="monotone" dataKey="profit" stroke="#22d3ee" strokeWidth={3} name="Profit" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-card p-6"
        >
          <h3 className="text-xl font-bold text-cyan-400 mb-4">Penjualan per Kategori</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: '1px solid #22d3ee',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Shift Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-6"
        >
          <h3 className="text-xl font-bold text-purple-400 mb-4">Perbandingan Shift</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={shiftData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: '1px solid #8b5cf6',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="sales" fill="#8b5cf6" name="Penjualan" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-card p-6"
        >
          <h3 className="text-xl font-bold text-pink-400 mb-4">Transaksi Terbaru</h3>
          <div className="space-y-3 max-h-[300px] overflow-y-auto">
            {todaySales.slice(-5).reverse().map((sale) => (
              <div
                key={sale.id}
                className="p-4 bg-black/30 border border-emerald-500/20 rounded-lg hover:border-emerald-500/50 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-medium text-white">{sale.userName}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(sale.date).toLocaleTimeString('id-ID')} - {sale.shift}
                    </p>
                  </div>
                  <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">
                    {sale.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">{sale.items.length} item</span>
                  <span className="font-bold text-emerald-400">{formatCurrency(sale.total)}</span>
                </div>
              </div>
            ))}
            {todaySales.length === 0 && (
              <p className="text-gray-500 text-center py-8">Belum ada transaksi hari ini</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
