'use client';

import { useMemo, useState } from 'react';
import Navbar from '../../components/Navbar';
import { features as FEATURE_DATA } from '../../lib/data/features';

function titleCase(label) {
    return label
        .replace(/_/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function FeaturesPage() {
    const grouped = useMemo(() => Object.values(FEATURE_DATA).reduce((acc, feature) => {
        acc[feature.category] = acc[feature.category] || [];
        acc[feature.category].push(feature);
        return acc;
    }, {}), []);

    const categories = useMemo(() => Object.keys(grouped).sort(), [grouped]);
    const [query, setQuery] = useState('');
    const [filter, setFilter] = useState('all');

    const filtered = useMemo(() => {
        const q = query.toLowerCase();
        return categories.flatMap((cat) => {
            const items = grouped[cat].filter((f) => {
                const matchFilter = filter === 'all' || f.category === filter;
                const matchQuery = !q || f.name.toLowerCase().includes(q) || f.description.toLowerCase().includes(q);
                return matchFilter && matchQuery;
            });
            return items.map((f) => ({ ...f, category: cat }));
        });
    }, [categories, grouped, query, filter]);

    const categoryFilters = ['all', ...categories];

    return (
        <div className="min-h-screen bg-white text-slate-900">
            <Navbar />

            <main className="max-w-6xl mx-auto px-6 pt-28 pb-16 md:pt-32 md:pb-24 space-y-12">
                <header className="text-center space-y-4">
                    <p className="inline-flex px-4 py-2 rounded-full border border-slate-200 text-sm font-semibold">Feature Cost Library</p>
                    <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight">All features, costs, and risk signals in one place</h1>
                    <p className="text-slate-600 max-w-3xl mx-auto text-base">Browse every building block we model: hours, difficulty, AI cost, and monthly maintenance. Use it to plan ruthlessly before you commit budget.</p>
                    <div className="flex justify-center gap-3 flex-wrap">
                        <a href="/analyze" className="px-6 py-3 rounded-full bg-black text-white font-semibold shadow-soft-md">Start free analysis</a>
                        <a href="/" className="px-6 py-3 rounded-full border border-slate-200 text-slate-900 font-semibold hover:bg-black/5 transition">Back to home</a>
                    </div>
                </header>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-soft-sm flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search features (e.g., payments, auth, AI)"
                        className="flex-1 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-slate-400"
                    />
                    <div className="flex gap-2 flex-wrap">
                        {categoryFilters.map((c) => (
                            <button key={c} onClick={() => setFilter(c)}
                                className={`px-3 py-2 rounded-full text-xs font-semibold border ${filter === c ? 'bg-black text-white border-black' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'}`}>
                                {c === 'all' ? 'All' : titleCase(c)}
                            </button>
                        ))}
                    </div>
                </div>

                <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filtered.map((feature) => (
                        <div key={feature.name} className="rounded-2xl border border-slate-200 bg-white shadow-soft-sm p-4 flex flex-col gap-3 hover:shadow-soft-md transition-all">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <h3 className="font-display text-lg font-semibold">{feature.name}</h3>
                                    <p className="text-xs uppercase tracking-wide text-slate-500">{titleCase(feature.category)} • Difficulty {feature.difficulty}/5</p>
                                </div>
                                <span className="px-2 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold">{feature.hours}h</span>
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                            <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
                                <div className="rounded-lg bg-slate-100 px-3 py-2">AI Cost: ₹{feature.aiCost.toLocaleString()}</div>
                                <div className="rounded-lg bg-slate-100 px-3 py-2">Maint: ₹{feature.maintenanceCost.toLocaleString()}/mo</div>
                            </div>
                        </div>
                    ))}
                </section>
            </main>
        </div>
    );
}
