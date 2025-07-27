export interface ChartData {
    name: string;
    metricA: number;
    metricB: number;
}

export interface SamplePrompt {
    title: string;
    description: string;
}

export type PaymentMethod = 'TF' | 'CASH';
export type ItemCategory = 'Outdoor Jacket' | 'Casual Jacket' | 'Outdoor Pants';

export interface SaleRecord {
  id: string;
  itemCount: number;
  code: string;
  brand: string;
  price: number;
  paymentMethod: PaymentMethod;
  category: ItemCategory;
}

export type Theme = 'black' | 'red' | 'emerald' | 'yellow' | 'orange' | 'black-neon-emerald' | 'dark-orange-cinematic' | 'dark-red-cinematic';
