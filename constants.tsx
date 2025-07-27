import type { ChartData, SamplePrompt, ItemCategory } from './types';

export const chartData: ChartData[] = [
  { name: '00:00', metricA: 4000, metricB: 2400 },
  { name: '03:00', metricA: 3000, metricB: 1398 },
  { name: '06:00', metricA: 2000, metricB: 9800 },
  { name: '09:00', metricA: 2780, metricB: 3908 },
  { name: '12:00', metricA: 1890, metricB: 4800 },
  { name: '15:00', metricA: 2390, metricB: 3800 },
  { name: '18:00', metricA: 3490, metricB: 4300 },
  { name: '21:00', metricA: 4100, metricB: 4500 },
];

export const samplePrompts: SamplePrompt[] = [
    {
        title: "Masa Depan Energi Terbarukan",
        description: "Ringkas tren utama dan tantangannya."
    },
    {
        title: "Dampak AI pada Industri Kreatif",
        description: "Analisis pro dan kontranya."
    },
    {
        title: "Jelaskan materi gelap seolah-olah saya berusia lima tahun",
        description: "Sederhanakan konsep ilmiah yang kompleks."
    }
];

// --- Data for Thrifted Project Sales Tracker ---

export const CATEGORIES: ItemCategory[] = ['Outdoor Jacket', 'Casual Jacket', 'Outdoor Pants'];

const OUTDOOR_JACKET_BRANDS: string[] = [
    "The North Face", "Patagonia", "Arc'teryx", "Columbia", "Marmot", "Mountain Hardwear", "Outdoor Research", "Rab", "Mammut", "Helly Hansen", "Salomon"
];

const CASUAL_JACKET_BRANDS: string[] = [
    "Levi's", "Carhartt", "Barbour", "Stone Island", "C.P. Company", "Polo Ralph Lauren", "Tommy Hilfiger", "Lacoste", "Fred Perry", "Nike", "Adidas"
];

const OUTDOOR_PANTS_BRANDS: string[] = [
    "Fjällräven", "prAna", "KÜHL", "Gramicci", "Black Diamond", "The North Face", "Patagonia", "Columbia", "Arc'teryx"
];

export const BRAND_DATA: Record<ItemCategory, string[]> = {
    'Outdoor Jacket': OUTDOOR_JACKET_BRANDS.sort(),
    'Casual Jacket': CASUAL_JACKET_BRANDS.sort(),
    'Outdoor Pants': OUTDOOR_PANTS_BRANDS.sort(),
};

export const ALL_BRANDS: string[] = [...new Set([
    ...OUTDOOR_JACKET_BRANDS, 
    ...CASUAL_JACKET_BRANDS, 
    ...OUTDOOR_PANTS_BRANDS
])].sort();