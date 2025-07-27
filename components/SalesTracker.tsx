import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { ShoppingCart, Plus, Trash2, Bot, LoaderCircle, Sparkles } from 'lucide-react';
import Card from './Card';
import { BRAND_DATA, CATEGORIES, ALL_BRANDS } from '../constants';
import type { SaleRecord, PaymentMethod, ItemCategory } from '../types';
import { analyzeSalesData } from '../services/geminiService';

const SalesTracker: React.FC = () => {
    const [sales, setSales] = useState<SaleRecord[]>([]);
    const [analysis, setAnalysis] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [error, setError] = useState('');

    const [itemCount, setItemCount] = useState(1);
    const [code, setCode] = useState('');
    const [brand, setBrand] = useState('');
    const [category, setCategory] = useState<ItemCategory>('Casual Jacket');
    const [price, setPrice] = useState('');
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('TF');
    const [filteredBrands, setFilteredBrands] = useState<string[]>(BRAND_DATA['Casual Jacket']);

    const brandDatalistId = useMemo(() => 'brand-list', []);
    const maxPrice = useMemo(() => sales.length > 0 ? Math.max(...sales.map(s => s.price)) : 1, [sales]);

    useEffect(() => {
        setFilteredBrands(BRAND_DATA[category] || ALL_BRANDS);
        setBrand(''); // Reset brand when category changes
    }, [category]);

    const resetForm = () => {
        setItemCount(1);
        setCode('');
        setBrand('');
        setCategory('Casual Jacket');
        setPrice('');
        setPaymentMethod('TF');
    };

    const handleSubmit = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        if (!brand || !price) {
            setError('Harap isi Nama Brand dan Harga.');
            return;
        }
        setError('');

        const newSale: SaleRecord = {
            id: `${Date.now()}-${Math.random()}`,
            itemCount,
            code: code || `ITEM${Date.now()}`,
            brand,
            category,
            price: parseFloat(price),
            paymentMethod,
        };
        setSales(prev => [newSale, ...prev]);
        resetForm();
    }, [itemCount, code, brand, category, price, paymentMethod]);

    const handleDelete = useCallback((id: string) => {
        setSales(prev => prev.filter(sale => sale.id !== id));
    }, []);

    const handleAnalyze = useCallback(async () => {
        setIsAnalyzing(true);
        setAnalysis('');
        setError('');
        try {
            const result = await analyzeSalesData(sales);
            setAnalysis(result);
        } catch (err) {
            setError('Gagal mendapatkan analisis dari AI.');
            console.error(err);
        } finally {
            setIsAnalyzing(false);
        }
    }, [sales]);

    const inputClass = "w-full bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-accent))] transition-all text-sm";
    
    return (
        <Card
            id="ai-tools"
            className="scroll-mt-24 fade-in-smooth"
            icon={<ShoppingCart className="w-8 h-8 text-[rgb(var(--color-accent-tertiary))] neon-text" />}
            title="Thrifted Project: Pencatat Penjualan"
            colSpan="lg:col-span-3"
        >
            {/* --- Form for adding new sale --- */}
            <form onSubmit={handleSubmit} className="flex flex-wrap gap-4 items-end mb-6">
                <datalist id={brandDatalistId}>
                    {filteredBrands.map(b => <option key={b} value={b} />)}
                </datalist>

                <div className="flex-grow" style={{ minWidth: '80px' }}><label className="text-xs font-mono text-slate-400 mb-1 block">JUMLAH</label><input type="number" min="1" value={itemCount} onChange={e => setItemCount(parseInt(e.target.value, 10))} className={inputClass} /></div>
                <div className="flex-grow" style={{ minWidth: '150px' }}><label className="text-xs font-mono text-slate-400 mb-1 block">KATEGORI</label><select value={category} onChange={e => setCategory(e.target.value as ItemCategory)} className={inputClass}>{CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                <div className="flex-grow" style={{ minWidth: '150px' }}><label className="text-xs font-mono text-slate-400 mb-1 block">NAMA BRAND</label><input type="text" list={brandDatalistId} value={brand} onChange={e => setBrand(e.target.value)} placeholder="cth., Patagonia" className={inputClass} /></div>
                <div className="flex-grow" style={{ minWidth: '120px' }}><label className="text-xs font-mono text-slate-400 mb-1 block">KODE</label><input type="text" value={code} onChange={e => setCode(e.target.value)} placeholder="cth., JKT01" className={inputClass} /></div>
                <div className="flex-grow" style={{ minWidth: '120px' }}><label className="text-xs font-mono text-slate-400 mb-1 block">HARGA</label><input type="number" min="0" value={price} onChange={e => setPrice(e.target.value)} placeholder="cth., 500000" className={inputClass} /></div>
                
                <div className="flex items-end gap-4">
                    <div>
                        <label className="text-xs font-mono text-slate-400 mb-1 block">PEMBAYARAN</label>
                        <div role="radiogroup" className="grid grid-cols-2 gap-2 p-1 bg-slate-800/50 border border-slate-700 rounded-lg">
                           <button type="button" onClick={() => setPaymentMethod('TF')} className={`px-3 py-1.5 text-sm rounded-md transition-colors ${paymentMethod === 'TF' ? 'bg-[rgb(var(--color-accent))] text-white font-bold' : 'hover:bg-slate-700'}`}>TF</button>
                           <button type="button" onClick={() => setPaymentMethod('CASH')} className={`px-3 py-1.5 text-sm rounded-md transition-colors ${paymentMethod === 'CASH' ? 'bg-[rgb(var(--color-accent-secondary))] text-white font-bold' : 'hover:bg-slate-700'}`}>CASH</button>
                        </div>
                    </div>
                    <button type="submit" className="h-[42px] flex items-center justify-center gap-2 bg-gradient-to-r from-[rgb(var(--color-accent-tertiary))] to-[rgb(var(--color-accent-secondary))] text-white font-bold p-2.5 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"><Plus className="w-5 h-5" /></button>
                </div>
            </form>

            {error && <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/50 text-rose-400 rounded-lg text-sm">{error}</div>}

            {/* --- List of sales --- */}
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {sales.length === 0 ? (
                    <div className="text-center py-8 text-slate-500 font-mono">Belum ada penjualan yang dicatat...</div>
                ) : sales.map(sale => (
                    <div key={sale.id} className="p-3 bg-slate-800/40 rounded-lg border border-slate-700/50 hover:bg-slate-800/70 hover:border-slate-600 transition-all duration-300 animate-fade-in">
                        <div className="grid grid-cols-[1fr_auto] items-center gap-4">
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm overflow-hidden">
                                <div className="font-bold text-white bg-slate-700/50 px-2 py-0.5 rounded">x{sale.itemCount}</div>
                                <div className="text-white font-semibold text-base">{sale.brand}</div>
                                <div className="font-mono text-[rgb(var(--color-accent-tertiary))]">{sale.code}</div>
                                <div className="font-bold text-[rgb(var(--color-accent))]">Rp {sale.price.toLocaleString('id-ID')}</div>
                                <div className="text-emerald-300 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium">{sale.paymentMethod}</div>
                                <div className="text-slate-400 rounded-full bg-slate-500/10 px-2 py-0.5 text-xs font-medium">{sale.category}</div>
                            </div>
                           <button onClick={() => handleDelete(sale.id)} className="p-2 text-slate-500 hover:text-rose-500 rounded-full hover:bg-rose-500/10 transition-colors"><Trash2 className="w-4 h-4" /></button>
                        </div>
                        <div className="w-full h-1.5 bg-slate-700/50 rounded-full mt-3 overflow-hidden">
                            <div 
                                className="h-full rounded-full bg-gradient-to-r from-[rgb(var(--color-accent-secondary))] to-[rgb(var(--color-accent))] transition-all duration-500 ease-out"
                                style={{ width: `${(sale.price / maxPrice) * 100}%` }}
                                title={`Price Power: ${Math.round((sale.price / maxPrice) * 100)}%`}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>

            {/* --- AI Analysis Section --- */}
            <div className="mt-6 border-t border-slate-700/50 pt-6">
                <button onClick={handleAnalyze} disabled={sales.length === 0 || isAnalyzing} className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[rgb(var(--color-accent))] to-indigo-600 text-white font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed">
                    {isAnalyzing ? <><LoaderCircle className="w-5 h-5 animate-spin" /> Menganalisis Penjualan...</> : <><Bot className="w-5 h-5" /> Analisis dengan AI</>}
                </button>
                {analysis && (
                    <div className="mt-4 p-4 bg-slate-900/70 rounded-lg border border-slate-700/50 animate-fade-in">
                         <h4 className="flex items-center gap-2 text-lg font-bold text-white mb-3">
                            <Sparkles className="w-5 h-5 text-amber-400" />
                            Analisis Dihasilkan AI
                        </h4>
                        <div className="text-slate-300 whitespace-pre-wrap leading-relaxed prose prose-sm prose-invert prose-p:text-slate-300 prose-headings:text-white prose-strong:text-white">
                            {analysis}
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                .animate-fade-in {
                    animation: fadeIn 0.5s ease-out forwards;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .prose-invert { --tw-prose-bullets: #94a3b8; }
            `}</style>
        </Card>
    );
};

export default SalesTracker;