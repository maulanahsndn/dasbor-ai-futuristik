// ============================================
// TYPES FOR FASHION SALES ADMIN APPLICATION
// ============================================

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'kasir';
  createdAt: Date;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  stock: number;
  image?: string;
}

export type ProductCategory = 
  | 'Jaket Outdoor'
  | 'Jaket Casual'
  | 'Celana Outdoor'
  | 'Celana Jeans'
  | 'Celana Cargo'
  | 'Celana Polos';

export interface SaleItem {
  productId: string;
  productName: string;
  category: ProductCategory;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface Sale {
  id: string;
  items: SaleItem[];
  total: number;
  date: Date;
  shift: 'Shift 1' | 'Shift 2';
  paymentMethod: 'cash' | 'transfer' | 'tiktok_live';
  tiktokFee?: number;
  profit: number;
  userId: string;
  userName: string;
}

export interface DailySummary {
  date: string;
  totalSales: number;
  totalProfit: number;
  totalTransactions: number;
  topCategory: ProductCategory;
  shift1Sales: number;
  shift2Sales: number;
}

export interface MonthlySummary {
  month: string;
  year: number;
  totalSales: number;
  totalProfit: number;
  totalTransactions: number;
  dailyBreakdown: DailySummary[];
}

export interface InventoryItem {
  productId: string;
  productName: string;
  category: ProductCategory;
  currentStock: number;
  minStock: number;
  lastRestocked: Date;
  needsRestock: boolean;
}

export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  message: string;
  timestamp: Date;
  read: boolean;
}

export interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  theme: 'black-neon-emerald' | 'dark-red-cinematic' | 'dark-orange-cinematic';
  sales: Sale[];
  products: Product[];
  inventory: InventoryItem[];
  notifications: Notification[];
}
