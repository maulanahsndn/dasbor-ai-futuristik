// ============================================
// SALES INPUT FORM WITH TIKTOK CALCULATOR
// ============================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import type { SaleItem, ProductCategory } from '../../types';
import { calculateTikTokFee, formatCurrency } from '../../utils/exportUtils';

const categories: ProductCategory[] = [
  'Jaket Outdoor',
  'Jaket Casual',
  'Celana Outdoor',
  'Celana Jeans',
  'Celana Cargo',
  'Celana Polos',
];

export const SalesInput = () => {
  const { user, products, addSale, addNotification } = useStore();
  const [items, setItems] = useState<SaleItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Jaket Outdoor');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [shift, setShift] = useState<'Shift 1' | 'Shift 2'>('Shift 1');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'transfer' | 'tiktok_live'>('cash');
  const [tiktokFeePercent, setTiktokFeePercent] = useState(7);

  const categoryProducts = products.filter((p) => p.category === selectedCategory);

  const addItem = () => {
    if (!selectedProduct) return;

    const product = products.find((p) => p.id === selectedProduct);
    if (!product) return;

    const existingItem = items.find((i) => i.productId === product.id);
    if (existingItem) {
      setItems(
        items.map((i) =>
          i.productId === product.id
            ? {
                ...i,
                quantity: i.quantity + quantity,
                subtotal: (i.quantity + quantity) * i.price,
              }
            : i
        )
      );
    } else {
      setItems([
        ...items,
        {
          productId: product.id,
          productName: product.name,
          category: product.category,
          quantity,
          price: product.price,
          subtotal: product.price * quantity,
        },
      ]);
    }

    setSelectedProduct('');
    setQuantity(1);
  };

  const removeItem = (productId: string) => {
    setItems(items.filter((i) => i.productId !== productId));
  };

  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + item.subtotal, 0);
  };

  const calculateProfit = () => {
    const total = calculateTotal();
    if (paymentMethod === 'tiktok_live') {
      const fee = calculateTikTokFee(total, tiktokFeePercent);
      return total - fee;
    }
    return total * 0.3; // Assume 30% profit margin
  };

  const handleSubmit = () => {
    if (items.length === 0) {
      addNotification({ type: 'error', message: 'Tambahkan minimal 1 produk' });
      return;
    }

    const total = calculateTotal();
    const profit = calculateProfit();
    const tiktokFee = paymentMethod === 'tiktok_live' ? calculateTikTokFee(total, tiktokFeePercent) : undefined;

    const sale = {
      id: Date.now().toString(),
      items,
      total,
      date: new Date(),
      shift,
      paymentMethod,
      tiktokFee,
      profit,
      userId: user?.id || '1',
      userName: user?.name || 'Unknown',
    };

    addSale(sale);
    addNotification({
      type: 'success',
      message: `Penjualan berhasil dicatat! Total: ${formatCurrency(total)}`,
    });

    // Reset form
    setItems([]);
    setSelectedProduct('');
    setQuantity(1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Input Penjualan</h2>
        <p className="text-gray-400">Catat transaksi penjualan harian</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Product Selection */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 space-y-4"
        >
          <h3 className="text-xl font-bold text-emerald-400 mb-4">Pilih Produk</h3>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Kategori</label>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value as ProductCategory);
                setSelectedProduct('');
              }}
              className="w-full px-4 py-3 bg-black/50 border border-emerald-500/30 rounded-lg text-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Product */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Produk</label>
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="w-full px-4 py-3 bg-black/50 border border-emerald-500/30 rounded-lg text-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            >
              <option value="">Pilih produk...</option>
              {categoryProducts.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} - {formatCurrency(product.price)}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Jumlah</label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              className="w-full px-4 py-3 bg-black/50 border border-emerald-500/30 rounded-lg text-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <button
            onClick={addItem}
            disabled={!selectedProduct}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg font-bold text-black hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Tambah ke Keranjang
          </button>

          {/* Shift & Payment */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-emerald-500/20">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Shift</label>
              <select
                value={shift}
                onChange={(e) => setShift(e.target.value as any)}
                className="w-full px-4 py-2 bg-black/50 border border-emerald-500/30 rounded-lg text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="Shift 1">Shift 1</option>
                <option value="Shift 2">Shift 2</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Pembayaran</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as any)}
                className="w-full px-4 py-2 bg-black/50 border border-emerald-500/30 rounded-lg text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="cash">Cash</option>
                <option value="transfer">Transfer</option>
                <option value="tiktok_live">TikTok Live</option>
              </select>
            </div>
          </div>

          {/* TikTok Fee */}
          {paymentMethod === 'tiktok_live' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg"
            >
              <label className="block text-sm font-medium text-purple-400 mb-2">
                TikTok Fee (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={tiktokFeePercent}
                onChange={(e) => setTiktokFeePercent(parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 bg-black/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
              />
            </motion.div>
          )}
        </motion.div>

        {/* Right: Cart & Summary */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 space-y-4"
        >
          <h3 className="text-xl font-bold text-cyan-400 mb-4">Keranjang</h3>

          {/* Items List */}
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {items.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Keranjang kosong</p>
            ) : (
              items.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center justify-between p-4 bg-black/30 border border-emerald-500/20 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium text-white">{item.productName}</p>
                    <p className="text-sm text-gray-400">
                      {item.quantity} x {formatCurrency(item.price)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-400">{formatCurrency(item.subtotal)}</p>
                    <button
                      onClick={() => removeItem(item.productId)}
                      className="text-xs text-red-400 hover:text-red-300 mt-1"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Summary */}
          {items.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-emerald-500/20">
              <div className="flex justify-between text-lg">
                <span className="text-gray-400">Subtotal:</span>
                <span className="font-bold text-white">{formatCurrency(calculateTotal())}</span>
              </div>

              {paymentMethod === 'tiktok_live' && (
                <div className="flex justify-between text-sm text-purple-400">
                  <span>TikTok Fee ({tiktokFeePercent}%):</span>
                  <span>-{formatCurrency(calculateTikTokFee(calculateTotal(), tiktokFeePercent))}</span>
                </div>
              )}

              <div className="flex justify-between text-xl font-bold">
                <span className="text-emerald-400">Profit:</span>
                <span className="text-emerald-400">{formatCurrency(calculateProfit())}</span>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg font-bold text-lg text-black hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/50"
              >
                Simpan Transaksi
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
