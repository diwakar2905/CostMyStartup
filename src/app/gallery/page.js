'use client';
import Navbar from '../../components/Navbar';
import { galleryIdeas } from '../../lib/engine/insightEngine';

export default function GalleryPage() {
    const parseMaxCost = (cost) => {
        const parts = cost.split('–');
        const last = parts[parts.length - 1];
        const numeric = Number(last.replace(/[^0-9.]/g, ''));
        return isNaN(numeric) ? 0 : numeric;
    };

    const renderGrid = (list) => (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
            {list.map((item, i) => (
                <a key={i} href={`/analyze?idea=${encodeURIComponent(item.idea)}`}
                    className="bg-white rounded-2xl border border-black/8 p-6 hover-lift group cursor-pointer block transition-all shadow-soft-sm">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl">{getGalleryEmoji(item.template)}</span>
                        <span className="px-2 py-0.5 rounded-full bg-bg-secondary text-text-secondary text-xs font-medium capitalize">{item.template}</span>
                    </div>
                    <h3 className="font-display font-semibold text-lg mb-3 text-text-primary group-hover:text-accent-cyan transition-colors leading-snug">
                        {item.idea}
                    </h3>
                    <div className="text-2xl font-display font-bold text-gradient mb-4">{item.cost}</div>
                    <div className="flex items-center gap-4 text-xs text-text-muted">
                        <span className="flex items-center gap-1">⏱️ {item.timeline}</span>
                        <span className="flex items-center gap-1">🧬 DNA: {item.dna}/100</span>
                        <span className="flex items-center gap-1">📦 {item.features} features</span>
                    </div>
                    <div className="mt-4 pt-3 border-t border-black/6">
                        <span className="text-xs text-accent-cyan font-medium group-hover:text-accent-green transition-colors">
                            Analyze this idea →
                        </span>
                    </div>
                </a>
            ))}
        </div>
    );

    const trendingIdeas = galleryIdeas.slice(0, 6);
    const expensiveIdeas = [...galleryIdeas].sort((a, b) => parseMaxCost(b.cost) - parseMaxCost(a.cost)).slice(0, 6);
    const riskyIdeas = [...galleryIdeas].sort((a, b) => a.dna - b.dna).slice(0, 6);

    return (
        <div className="min-h-screen bg-white text-slate-900 relative overflow-hidden">
            <Navbar />

            <div className="pt-24 pb-16">
                {/* Hero */}
                <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
                    <div className="space-y-4">
                        <p className="inline-flex px-3 py-1 rounded-full border border-[#f3b13d] bg-[#fff5e1] text-[#b7791f] text-sm font-semibold">Gallery</p>
                        <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary">Explore startup ideas</h1>
                        <p className="text-text-secondary text-base leading-relaxed">See what founders are building, what it costs, and jump straight into your own analysis.</p>
                        <a href="/analyze" className="inline-flex px-6 py-3 rounded-full bg-black text-white font-semibold shadow-soft-md">Analyze my idea →</a>
                    </div>
                    <div className="h-64 bg-white rounded-[28px] shadow-soft-lg border border-black/5 flex items-center justify-center text-text-muted">Illustration</div>
                </div>

                {/* Popular band */}
                <section className="mt-16 bg-white text-slate-900 py-12 border-y border-slate-200">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="text-center mb-10">
                            <h2 className="font-display text-3xl md:text-4xl font-semibold">Popular <span className="px-3 py-1 rounded-full border border-amber-500 text-amber-600">Ideas</span></h2>
                        </div>
                        <div className="grid md:grid-cols-3 gap-5">
                            {trendingIdeas.slice(0, 3).map((g, i) => (
                                <div key={g.idea} className="bg-white text-slate-900 rounded-2xl p-6 shadow-soft-sm border border-slate-200 flex flex-col gap-3 hover:shadow-soft-md transition-transform hover:-translate-y-0.5">
                                    <div className="h-28 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400">Illustration</div>
                                    <div className="flex items-center justify-between text-xs text-slate-500">
                                        <span>⭐ 4.{8 - i} / 5.0</span>
                                        <span>⏱️ {g.time}</span>
                                    </div>
                                    <h4 className="font-display font-semibold text-lg leading-snug">{g.idea}</h4>
                                    <div className="text-sm text-slate-600">Cost: {g.cost}</div>
                                    <a className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-black text-white text-sm font-semibold" href={`/analyze?idea=${encodeURIComponent(g.idea)}`}>
                                        View Idea
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Sections */}
                <div className="max-w-6xl mx-auto px-6 py-14 space-y-12">
                    <div>
                        <h2 className="font-display text-2xl font-bold text-text-primary mb-4">🔥 Trending Ideas</h2>
                        {renderGrid(trendingIdeas)}
                    </div>
                    <div>
                        <h2 className="font-display text-2xl font-bold text-text-primary mb-4">💸 Most Expensive Startups</h2>
                        {renderGrid(expensiveIdeas)}
                    </div>
                    <div>
                        <h2 className="font-display text-2xl font-bold text-text-primary mb-4">☠️ Highest Failure Risk</h2>
                        {renderGrid(riskyIdeas)}
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center mt-4 px-6">
                    <div className="bg-white rounded-3xl border border-black/8 p-10 shadow-soft-md max-w-2xl mx-auto">
                        <h2 className="font-display text-2xl font-bold mb-3 text-text-primary">Have your own idea?</h2>
                        <p className="text-text-secondary text-sm mb-6">Get a complete cost analysis in 30 seconds — free</p>
                        <a href="/analyze" className="inline-flex px-8 py-3.5 rounded-full bg-black text-white font-semibold hover:shadow-soft-md">
                            Analyze my startup idea →
                        </a>
                    </div>
                </div>
            </div>

            <footer className="relative py-10 px-6 border-t border-black/8 bg-white">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-md bg-black flex items-center justify-center text-white font-bold text-xs">C$</div>
                        <span className="text-sm text-text-muted">CostMyStartup © 2026</span>
                    </div>
                    <div className="text-sm text-text-muted">From Idea → MVP Plan → Cost → Execution</div>
                </div>
            </footer>
        </div>
    );
}

function getGalleryEmoji(template) {
    const e = { saas: '☁️', marketplace: '🏪', ai_tool: '🤖', social: '💬', ecommerce: '🛒', edtech: '📚', fintech: '💳', health: '❤️' };
    return e[template] || '📦';
}
