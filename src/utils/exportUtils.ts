// ============================================
// EXPORT UTILITIES (PDF, EXCEL, CSV)
// ============================================

import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import type { Sale, DailySummary } from '../types';

// Export to Excel
export const exportToExcel = (sales: Sale[], filename: string = 'sales-report') => {
  const data = sales.map((sale) => ({
    'Tanggal': new Date(sale.date).toLocaleDateString('id-ID'),
    'Shift': sale.shift,
    'Total Penjualan': sale.total,
    'Profit': sale.profit,
    'Metode Pembayaran': sale.paymentMethod,
    'Kasir': sale.userName,
    'Jumlah Item': sale.items.length,
  }));

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Sales Report');
  
  // Auto-size columns
  const maxWidth = data.reduce((w, r) => Math.max(w, Object.keys(r).length), 10);
  ws['!cols'] = Array(maxWidth).fill({ wch: 15 });

  XLSX.writeFile(wb, `${filename}.xlsx`);
};

// Export to CSV
export const exportToCSV = (sales: Sale[], filename: string = 'sales-report') => {
  const data = sales.map((sale) => ({
    'Tanggal': new Date(sale.date).toLocaleDateString('id-ID'),
    'Shift': sale.shift,
    'Total Penjualan': sale.total,
    'Profit': sale.profit,
    'Metode Pembayaran': sale.paymentMethod,
    'Kasir': sale.userName,
    'Jumlah Item': sale.items.length,
  }));

  const ws = XLSX.utils.json_to_sheet(data);
  const csv = XLSX.utils.sheet_to_csv(ws);
  
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}.csv`;
  link.click();
};

// Export to PDF
export const exportToPDF = (sales: Sale[], summary: DailySummary, filename: string = 'sales-report') => {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(20);
  doc.setTextColor(0, 255, 170);
  doc.text('LAPORAN PENJUALAN HARIAN', 105, 20, { align: 'center' });
  
  // Summary
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text(`Tanggal: ${summary.date}`, 20, 40);
  doc.text(`Total Penjualan: Rp ${summary.totalSales.toLocaleString('id-ID')}`, 20, 50);
  doc.text(`Total Profit: Rp ${summary.totalProfit.toLocaleString('id-ID')}`, 20, 60);
  doc.text(`Total Transaksi: ${summary.totalTransactions}`, 20, 70);
  doc.text(`Kategori Terlaris: ${summary.topCategory}`, 20, 80);
  
  // Sales Table
  doc.setFontSize(10);
  let yPos = 100;
  
  doc.text('DETAIL TRANSAKSI', 20, yPos);
  yPos += 10;
  
  sales.forEach((sale, index) => {
    if (yPos > 270) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.text(`${index + 1}. ${new Date(sale.date).toLocaleTimeString('id-ID')} - ${sale.shift}`, 20, yPos);
    yPos += 7;
    doc.text(`   Total: Rp ${sale.total.toLocaleString('id-ID')} | Profit: Rp ${sale.profit.toLocaleString('id-ID')}`, 20, yPos);
    yPos += 7;
    doc.text(`   Kasir: ${sale.userName} | Pembayaran: ${sale.paymentMethod}`, 20, yPos);
    yPos += 10;
  });
  
  doc.save(`${filename}.pdf`);
};

// Calculate daily summary
export const calculateDailySummary = (sales: Sale[]): DailySummary => {
  const today = new Date().toLocaleDateString('id-ID');
  
  const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalProfit = sales.reduce((sum, sale) => sum + sale.profit, 0);
  const totalTransactions = sales.length;
  
  // Find top category
  const categoryCount: Record<string, number> = {};
  sales.forEach((sale) => {
    sale.items.forEach((item) => {
      categoryCount[item.category] = (categoryCount[item.category] || 0) + item.quantity;
    });
  });
  
  const topCategory = Object.entries(categoryCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Jaket Outdoor';
  
  const shift1Sales = sales
    .filter((s) => s.shift === 'Shift 1')
    .reduce((sum, s) => sum + s.total, 0);
  
  const shift2Sales = sales
    .filter((s) => s.shift === 'Shift 2')
    .reduce((sum, s) => sum + s.total, 0);
  
  return {
    date: today,
    totalSales,
    totalProfit,
    totalTransactions,
    topCategory: topCategory as any,
    shift1Sales,
    shift2Sales,
  };
};

// Format currency
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
};

// Calculate TikTok Live fee (typically 5-10%)
export const calculateTikTokFee = (amount: number, feePercentage: number = 7): number => {
  return amount * (feePercentage / 100);
};
