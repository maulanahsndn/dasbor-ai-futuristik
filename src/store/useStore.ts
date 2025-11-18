// ============================================
// ZUSTAND GLOBAL STATE MANAGEMENT
// ============================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Sale, Product, InventoryItem, Notification, ProductCategory } from '../types';

interface StoreState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;

  // Theme
  theme: 'black-neon-emerald' | 'dark-red-cinematic' | 'dark-orange-cinematic';
  setTheme: (theme: 'black-neon-emerald' | 'dark-red-cinematic' | 'dark-orange-cinematic') => void;

  // Sales
  sales: Sale[];
  addSale: (sale: Sale) => void;
  getSalesByDate: (date: Date) => Sale[];
  getTodaySales: () => Sale[];

  // Products
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  getProductsByCategory: (category: ProductCategory) => Product[];

  // Inventory
  inventory: InventoryItem[];
  updateInventory: (productId: string, quantity: number) => void;
  getLowStockItems: () => InventoryItem[];

  // Notifications
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Auth State
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false }),

      // Theme State
      theme: 'black-neon-emerald',
      setTheme: (theme) => {
        set({ theme });
        document.documentElement.setAttribute('data-theme', theme);
      },

      // Sales State
      sales: [],
      addSale: (sale) => set((state) => ({ sales: [...state.sales, sale] })),
      getSalesByDate: (date) => {
        const dateStr = date.toISOString().split('T')[0];
        return get().sales.filter(
          (sale) => sale.date.toISOString().split('T')[0] === dateStr
        );
      },
      getTodaySales: () => {
        const today = new Date().toISOString().split('T')[0];
        return get().sales.filter(
          (sale) => new Date(sale.date).toISOString().split('T')[0] === today
        );
      },

      // Products State
      products: [
        // Default products
        { id: '1', name: 'Jaket Gunung Pro', category: 'Jaket Outdoor', price: 450000, stock: 25 },
        { id: '2', name: 'Jaket Hiking Elite', category: 'Jaket Outdoor', price: 550000, stock: 15 },
        { id: '3', name: 'Jaket Bomber Classic', category: 'Jaket Casual', price: 350000, stock: 30 },
        { id: '4', name: 'Jaket Denim Style', category: 'Jaket Casual', price: 400000, stock: 20 },
        { id: '5', name: 'Celana Tactical Pro', category: 'Celana Outdoor', price: 300000, stock: 40 },
        { id: '6', name: 'Celana Hiking Comfort', category: 'Celana Outdoor', price: 350000, stock: 35 },
        { id: '7', name: 'Celana Jeans Slim Fit', category: 'Celana Jeans', price: 250000, stock: 50 },
        { id: '8', name: 'Celana Jeans Regular', category: 'Celana Jeans', price: 280000, stock: 45 },
        { id: '9', name: 'Celana Cargo Tactical', category: 'Celana Cargo', price: 320000, stock: 30 },
        { id: '10', name: 'Celana Cargo Urban', category: 'Celana Cargo', price: 300000, stock: 35 },
        { id: '11', name: 'Celana Chino Polos', category: 'Celana Polos', price: 220000, stock: 60 },
        { id: '12', name: 'Celana Formal Polos', category: 'Celana Polos', price: 280000, stock: 40 },
      ],
      addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
      updateProduct: (id, updates) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        })),
      getProductsByCategory: (category) => get().products.filter((p) => p.category === category),

      // Inventory State
      inventory: [],
      updateInventory: (productId, quantity) =>
        set((state) => {
          const existing = state.inventory.find((i) => i.productId === productId);
          if (existing) {
            return {
              inventory: state.inventory.map((i) =>
                i.productId === productId
                  ? { ...i, currentStock: i.currentStock + quantity, lastRestocked: new Date() }
                  : i
              ),
            };
          }
          return state;
        }),
      getLowStockItems: () => get().inventory.filter((i) => i.needsRestock),

      // Notifications State
      notifications: [],
      addNotification: (notification) =>
        set((state) => ({
          notifications: [
            {
              ...notification,
              id: Date.now().toString(),
              timestamp: new Date(),
              read: false,
            },
            ...state.notifications,
          ],
        })),
      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        })),
      clearNotifications: () => set({ notifications: [] }),
    }),
    {
      name: 'fashion-sales-storage',
    }
  )
);
