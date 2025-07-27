import { GoogleGenAI } from "@google/genai";
import type { SaleRecord } from '../types';

// Ensure the API key is available as an environment variable
const apiKey = process.env.API_KEY;
if (!apiKey) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey });

const handleError = (error: unknown): string => {
    console.error("Error with Gemini API:", error);
    if (error instanceof Error) {
        return `Terjadi kesalahan saat menghubungi layanan AI: ${error.message}`;
    }
    return "Terjadi kesalahan yang tidak diketahui saat menghubungi layanan AI.";
}

export const generateInsights = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Buatkan ringkasan singkat dan wawasan utama untuk topik berikut: "${prompt}". Fokus pada poin-poin terpenting dan sajikan dengan jelas. Balas dalam Bahasa Indonesia.`,
            config: {
                temperature: 0.5,
                topP: 0.95,
                topK: 64,
                maxOutputTokens: 8192,
                thinkingConfig: { thinkingBudget: 0 }
            }
        });
        
        return response.text;
    } catch (error) {
        return handleError(error);
    }
};

export const analyzeSalesData = async (sales: SaleRecord[]): Promise<string> => {
    if (sales.length === 0) {
        return "Tidak ada data penjualan untuk dianalisis.";
    }
    try {
        const salesDataString = JSON.stringify(sales, null, 2);
        const prompt = `
            Anda adalah seorang analis penjualan untuk toko thrift bernama "thrifted project".
            Analisis data penjualan harian berikut dan berikan ringkasan yang padat dan berwawasan.
            Data dalam format JSON. Harga dalam mata uang lokal, cukup gunakan angkanya.
            
            Analisis Anda harus mencakup:
            1.  **Total Pendapatan** (jumlah semua harga).
            2.  **Total Barang Terjual** (jumlah semua itemCount).
            3.  **Merek Terpopuler** (berdasarkan jumlah itemCount).
            4.  **Kategori Paling Sering** (berdasarkan frekuensi).
            5.  **Rincian Metode Pembayaran** (misalnya, "5 penjualan via TF, 3 via CASH").
            6.  **Satu Wawasan Bisnis Singkat** atau saran berdasarkan data.

            Sajikan output dalam format yang bersih dan mudah dibaca, gunakan markdown untuk judul. Balas sepenuhnya dalam Bahasa Indonesia.

            Data Penjualan:
            ${salesDataString}
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                temperature: 0.3,
                topP: 0.95,
                topK: 64,
                maxOutputTokens: 8192,
                thinkingConfig: { thinkingBudget: 0 }
            }
        });

        return response.text;
    } catch (error) {
        return handleError(error);
    }
}