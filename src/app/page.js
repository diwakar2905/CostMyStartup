'use client';
import Navbar from '../components/Navbar';

const CATEGORIES = [
    { icon: '🧠', title: 'AI Startups', desc: 'ML, LLMs, computer vision, and AI-powered products', arrow: true },
    { icon: '🛒', title: 'E-Commerce', desc: 'D2C, marketplaces, and online retail stores', arrow: true },
    { icon: '💳', title: 'FinTech', desc: 'Payments, lending, and financial products', arrow: true },
    { icon: '📚', title: 'EdTech', desc: 'Learning platforms, course marketplaces, and tools', arrow: true },
    { icon: '❤️', title: 'HealthTech', desc: 'Fitness, therapy, and health monitoring apps', arrow: true },
    { icon: '☁️', title: 'SaaS', desc: 'B2B tools, dashboards, and productivity software', arrow: true },
];

const FEATURE_HIGHLIGHTS = [
    { title: 'Founder Copilot', description: '"If I were building this, I\'d do THIS instead…" — opinionated AI advice you can screenshot & share', icon: '🧠', tag: 'NEW' },
    { title: 'Roast My Startup', description: 'Brutally honest feedback on your idea. Controversial = shareable = growth.', icon: '🔥', tag: 'VIRAL' },
    { title: 'Failure Risk Score', description: 'No one tells founders the truth. We calculate your actual likelihood of failing.', icon: '☠️', tag: 'NEW' },
    { title: 'Multi-Region Pricing', description: 'Switch between 🇮🇳 India, 🇺🇸 US, and 🌍 Global pricing instantly', icon: '🌍', tag: 'NEW' },
    { title: 'What-if Simulator', description: 'Change budget, timeline, or team size and see instant cost impact', icon: '🎛️' },
    { title: 'Shareable Result Card', description: 'One-click generate a beautiful image of your startup cost analysis', icon: '📤', tag: 'VIRAL' },
    { title: 'Sprint Roadmap', description: 'Auto-generate a phased execution plan — copy into Notion or Jira', icon: '📋' },
    { title: 'Investor Mode', description: 'Generate MVP cost justification, runway analysis, and tech roadmap for pitch decks', icon: '📈' },
    { title: 'Build vs Buy', description: 'Smart suggestions for when to use existing tools vs building custom', icon: '💡' },
];

const GALLERY_PREVIEW = [
    { idea: 'AI Fitness App like Cult.fit', cost: '₹6.3L – ₹10.3L', dna: 53, time: '8-12 wk' },
    { idea: 'Food Delivery Marketplace', cost: '₹9.1L – ₹14.8L', dna: 45, time: '12-18 wk' },
    { idea: 'SaaS Project Management', cost: '₹5.4L – ₹8.8L', dna: 61, time: '8-12 wk' },
    { idea: 'AI Writing Assistant', cost: '₹4.8L – ₹7.8L', dna: 58, time: '6-10 wk' },
    { idea: 'D2C Fashion E-commerce', cost: '₹5.1L – ₹8.3L', dna: 60, time: '7-11 wk' },
    { idea: 'Mental Health Therapy App', cost: '₹5.9L – ₹9.6L', dna: 55, time: '8-12 wk' },
];

export default function HomePage() {
    return (
        <div className="min-h-screen bg-white relative overflow-hidden">
            <Navbar />
            {/* ===== HERO SECTION ===== */}
            <section className="relative overflow-hidden bg-white text-slate-900">
                <div className="absolute inset-x-0 -top-40 h-64 bg-gradient-to-b from-slate-50 via-white to-white blur-3xl" aria-hidden />
                <div className="max-w-5xl mx-auto px-6 pt-24 pb-12 md:pt-28 md:pb-16 relative text-center space-y-5 animate-fade-in">
                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight tracking-tight">
                        Most founders waste ₹2–5L on the wrong MVP.
                    </h1>
                    <p className="text-slate-700 text-base md:text-lg max-w-3xl mx-auto">
                        We tell you what to build, what to cut, and what will fail — before you spend anything.
                    </p>
                    <div className="flex justify-center gap-3 flex-wrap">
                        <a href="/analyze" className="px-7 py-3.5 rounded-full bg-black text-white font-semibold shadow-soft-md">Analyze your idea — free</a>
                        <a href="#features" className="px-7 py-3.5 rounded-full border border-slate-200 text-slate-900 font-semibold hover:bg-black/5 transition">See how it works</a>
                    </div>
                    <p className="text-xs text-slate-500">Get cost, risk, and roadmap in 30 seconds.</p>

                    <div className="mt-12 relative animate-slide-up">
                        <div className="relative rounded-[28px] overflow-hidden border border-slate-200 shadow-soft-lg bg-gradient-to-r from-purple-100 via-pink-100 to-amber-100">
                            <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/5 to-white/10" aria-hidden />
                            <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center gap-8">
                                <div className="bg-white/90 backdrop-blur rounded-2xl border border-slate-100 shadow-soft-md p-5 w-full md:w-1/2 text-left">
                                    <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">Cost preview</p>
                                    <div className="text-2xl font-display font-bold text-slate-900">₹6.3L – ₹10.3L</div>
                                    <p className="text-xs text-slate-600 mt-1">8–12 weeks • 4 people</p>
                                    <div className="flex items-center gap-2 mt-3">
                                        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">DNA 58/100</span>
                                        <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold">Risk 62%</span>
                                    </div>
                                </div>
                                <div className="bg-white/90 backdrop-blur rounded-2xl border border-slate-100 shadow-soft-md p-5 w-full md:w-1/2 text-left">
                                    <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Cuts for MVP</p>
                                    <ul className="text-sm text-slate-800 space-y-1">
                                        <li>✂️ Re-scope chat to v1</li>
                                        <li>🔀 Use off-the-shelf auth</li>
                                        <li>📉 Drop vanity analytics</li>
                                    </ul>
                                    <p className="text-xs text-slate-600 mt-3">You could save ~₹2L by cutting the wrong features.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Execution band */}
            <section className="bg-black text-white py-10 px-6">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-white/70">From idea → execution</p>
                        <h3 className="font-display text-2xl md:text-3xl font-semibold leading-snug">Validate, de-risk, and build your startup — in one flow.</h3>
                    </div>
                    <div className="flex gap-3 flex-wrap">
                        <a href="/analyze" className="px-6 py-3 rounded-full bg-white text-black font-semibold">Analyze free</a>
                        <a href="https://mavlenlabs.com" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full border border-white/30 text-white font-semibold">Build this startup →</a>
                    </div>
                </div>
            </section>

            {/* Stats bar */}
            <section className="bg-white py-10">
                <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    {[{ label: 'Avg Rating', value: '4.9' }, { label: 'Analyses Run', value: '30K' }, { label: 'Founders', value: '2K+' }, { label: 'Ideas Mapped', value: '1K+' }].map((stat) => (
                        <div key={stat.label} className="space-y-1 bg-white border border-slate-200 rounded-2xl p-4 shadow-soft-sm hover:shadow-soft-md transition-transform hover:-translate-y-0.5">
                            <div className="text-3xl font-display font-bold text-slate-900">{stat.value}</div>
                            <div className="text-xs uppercase tracking-wide text-slate-500">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Secondary split section */}
            <section className="bg-white py-16 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
                    <div className="relative rounded-[28px] shadow-soft-lg p-6 border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50">
                        <div className="grid grid-cols-2 gap-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="h-24 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-400">Sketch</div>
                            ))}
                        </div>
                        <div className="mt-4 flex gap-3">
                            <div className="flex-1 h-20 rounded-2xl bg-white border border-slate-200" />
                            <div className="flex-1 h-20 rounded-2xl bg-white border border-slate-200" />
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h2 className="font-display text-3xl md:text-4xl font-semibold text-slate-900">We provide smart startup decisions</h2>
                        <p className="text-slate-600 text-sm md:text-base leading-relaxed">Assigned plans, clear features, relevant resources, and tools to help you build the right MVP from anywhere.</p>
                        <div className="flex gap-3 flex-wrap">
                            <a href="/analyze" className="px-6 py-3 rounded-full bg-black text-white font-semibold shadow-soft-md">Start free analysis</a>
                            <a href="#features" className="px-6 py-3 rounded-full border border-slate-200 text-slate-900 font-semibold hover:bg-black/5 transition">See features</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== FEATURES PANEL ===== */}
            <section id="features" className="relative py-16 px-6 bg-slate-50">
                <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-6 mb-6">
                    <div className="bg-white text-slate-900 rounded-3xl p-8 shadow-soft-lg flex flex-col justify-between border border-slate-200">
                        <div>
                            <p className="text-amber-600 text-sm font-semibold mb-2">Built for founders who don’t want to waste money.</p>
                            <h3 className="font-display text-3xl font-semibold leading-tight mb-4">We don’t just estimate — we tell you what to cut, what to build, and what will fail.</h3>
                            <p className="text-slate-600 text-sm">Less guessing, more decisions. Keep only the features that matter.</p>
                        </div>
                        <a href="#gallery" className="mt-6 inline-flex items-center justify-center px-5 py-3 rounded-full bg-black text-white font-semibold shadow-soft-md">See All Features →</a>
                    </div>
                    {[{
                        title: '🧠 Founder Copilot',
                        description: '“If I were building this, I’d do THIS instead.” Opinionated AI advice that tells you what actually matters — not what sounds good.'
                    }, {
                        title: '🔥 Roast My Startup',
                        description: 'This idea will fail because… Brutally honest feedback designed to challenge your thinking — and make your idea stronger.'
                    }, {
                        title: '☠️ Failure Risk Score',
                        description: 'Your real chances of failure. Not vibes. Not guesses. Data-backed signals based on cost, scope, and complexity.'
                    }].map((feature) => (
                        <div key={feature.title} className="bg-slate-900 rounded-3xl p-6 shadow-soft-md border border-slate-800 flex flex-col gap-3 text-white">
                            <div className="w-12 h-12 rounded-full bg-white text-slate-900 flex items-center justify-center text-xl">{feature.title.split(' ')[0]}</div>
                            <h4 className="font-display text-xl font-semibold">{feature.title}</h4>
                            <p className="text-sm text-white/80 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
                <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[{
                        title: '🌍 Multi-Region Pricing',
                        description: 'Know what this costs in India, US, or globally. Build smart based on your market — not assumptions.'
                    }, {
                        title: '🎛️ What-if Simulator',
                        description: 'What happens if you add features, reduce budget, or speed up? Instant answers. No guessing.'
                    }, {
                        title: '📤 Shareable Result Card',
                        description: 'Turn your startup idea into a shareable insight. Perfect for founders, teams, and investors.'
                    }, {
                        title: '📋 Sprint Roadmap',
                        description: 'Your step-by-step build plan. From MVP → launch → scale — ready to execute.'
                    }, {
                        title: '📈 Investor Mode',
                        description: 'Explain your idea like a founder raising money. Cost justification, runway, and roadmap — ready for pitch decks.'
                    }, {
                        title: '💡 Build vs Buy',
                        description: 'Stop building what already exists. We tell you where to use tools vs build custom.'
                    }].map((feature) => (
                        <div key={feature.title} className="bg-white rounded-2xl p-5 shadow-soft-sm border border-slate-200 flex flex-col gap-2 hover:shadow-soft-md transition-all">
                            <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center text-base">{feature.title.split(' ')[0]}</div>
                            <h4 className="font-display text-base font-semibold text-slate-900">{feature.title}</h4>
                            <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Shock block */}
            <section className="bg-[#fef2f2] px-6 pb-6 border-y border-red-200">
                <div className="max-w-5xl mx-auto bg-white border border-red-300 rounded-2xl p-6 shadow-soft-md">
                    <div className="flex items-start gap-3">
                        <div className="text-xl">⚠️</div>
                        <div className="flex-1">
                            <p className="text-red-600 text-sm font-semibold mb-1">Reality Check</p>
                            <h3 className="font-display text-2xl font-semibold text-slate-900">Most founders are wrong about their MVP.</h3>
                            <ul className="text-slate-700 text-sm space-y-1 mt-2">
                                <li>- overspend by 2–3x</li>
                                <li>- build features no one uses</li>
                                <li>- run out of money before launch</li>
                            </ul>
                            <p className="text-slate-600 text-sm mt-2">We show you exactly where you're going wrong — before it's too late.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== POPULAR COURSES (Gallery) ===== */}
            <section id="gallery" className="relative py-18 px-6 bg-white text-slate-900">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-10">
                        <h2 className="font-display text-4xl font-semibold">Popular <span className="px-3 py-1 rounded-full border border-amber-500 text-amber-600">Ideas</span></h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-5">
                        {GALLERY_PREVIEW.slice(0, 3).map((g, i) => (
                            <div key={g.idea} className="bg-white text-slate-900 rounded-2xl p-6 shadow-soft-md border border-slate-200 flex flex-col gap-3 hover:shadow-card-hover transition-transform hover:-translate-y-1">
                                <div className="h-32 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400">Cost preview</div>
                                <div className="flex items-center justify-between text-xs text-slate-500">
                                    <span>⭐ 4.{8 - i} / 5.0</span>
                                    <span>⏱️ {g.time}</span>
                                </div>
                                <h4 className="font-display font-semibold text-lg leading-snug text-slate-900">{g.idea}</h4>
                                <div className="text-sm flex items-center gap-2">
                                    <span className="px-2 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold">Cost: {g.cost}</span>
                                    <span className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">DNA {g.dna}/100</span>
                                    <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold">Risk {Math.max(30, 100 - g.dna)}%</span>
                                </div>
                                <p className="text-xs text-slate-600">⚠️ Likely overbuilt for MVP — trim scope before build.</p>
                                <a className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-black text-white text-sm font-semibold shadow-soft-md" href={`/analyze?idea=${encodeURIComponent(g.idea)}`}>
                                    View Idea
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== HOW IT WORKS ===== */}
            <section className="bg-white py-16 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
                    <div className="space-y-4">
                        <p className="inline-flex px-3 py-1 rounded-full border border-slate-200 bg-slate-50 text-slate-700 text-xs font-semibold uppercase tracking-wide">How it works</p>
                        <h3 className="font-display text-3xl md:text-4xl font-semibold text-slate-900">From idea → decision → execution</h3>
                        <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-xl">Describe it once. We turn it into cost, risk, and a ruthless MVP plan.</p>
                        <ol className="space-y-3 text-sm text-slate-800 list-decimal list-inside">
                            <li><span className="font-semibold">Describe your idea</span> — Tell us what you want to build — no structure needed.</li>
                            <li><span className="font-semibold">We break it down</span> — Features, cost, timeline, and dependencies.</li>
                            <li><span className="font-semibold">Get brutal clarity</span> — Risk score, DNA score, and what to cut.</li>
                            <li><span className="font-semibold">Build smarter</span> — Follow a roadmap or get it built with us.</li>
                        </ol>
                    </div>
                    <div className="h-full flex items-center justify-center">
                        <div className="w-full h-72 md:h-80 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-800 rounded-[28px] flex flex-col justify-center gap-4 px-6 text-white shadow-card">
                            <div className="flex items-center justify-between text-sm">
                                <span className="font-semibold">Cost Estimate</span>
                                <span className="px-2 py-1 rounded-full bg-white text-slate-900 text-xs font-semibold">DNA 58</span>
                            </div>
                            <div className="text-3xl font-display font-bold">₹6.3L – ₹10.3L</div>
                            <div className="text-sm text-white/80">Risk: 62% • 8–12 weeks</div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="bg-white/10 rounded-xl p-3 border border-white/10">Cut: drop custom chat</div>
                                <div className="bg-white/10 rounded-xl p-3 border border-white/10">Swap: off-the-shelf auth</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== CTA CARD ===== */}
            <section className="bg-slate-50 py-12 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="bg-white text-slate-900 rounded-3xl shadow-soft-lg p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 border border-slate-200">
                        <div className="flex-1 space-y-3">
                            <p className="text-sm font-semibold text-red-600">Stop burning cash.</p>
                            <h3 className="font-display text-3xl font-bold">Before you spend ₹5L on your startup, run it through CostMyStartup.</h3>
                            <p className="text-sm text-slate-600">It might save you months — and a lot of money.</p>
                            <a href="/analyze" className="inline-flex px-5 py-3 rounded-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold shadow-[0_10px_30px_rgba(248,113,113,0.4)]">Analyze My Idea →</a>
                        </div>
                        <div className="w-full md:w-64 h-40 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center text-slate-400">Illustration</div>
                    </div>
                </div>
            </section>

            {/* Footer line */}
            <footer className="py-10 bg-white text-center text-slate-600 text-sm border-t border-slate-100 px-6">
                <p className="max-w-3xl mx-auto">From idea → MVP → cost → execution. Everything you need to build smarter.</p>
            </footer>

            {/* ===== NO MOBILE APP SECTION (REMOVED) ===== */}

            {/* ===== FOOTER ===== */}
            <footer className="relative py-12 px-6 bg-white text-slate-900 border-t border-slate-200">
                <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
                    <div className="space-y-3">
                        <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-white font-bold text-sm">C$</div>
                        <p className="text-sm text-slate-600">Speed up your startup planning with accurate costs and clear execution plans.</p>
                    </div>
                    <div className="space-y-2 text-sm">
                        <h4 className="font-semibold">Company</h4>
                        <a className="block text-slate-600 hover:text-slate-900" href="#">About us</a>
                        <a className="block text-slate-600 hover:text-slate-900" href="#">Careers</a>
                        <a className="block text-slate-600 hover:text-slate-900" href="#">Press</a>
                    </div>
                    <div className="space-y-2 text-sm">
                        <h4 className="font-semibold">Resources</h4>
                        <a className="block text-slate-600 hover:text-slate-900" href="#">Blog</a>
                        <a className="block text-slate-600 hover:text-slate-900" href="#">Help Center</a>
                        <a className="block text-slate-600 hover:text-slate-900" href="#">Guides</a>
                    </div>
                    <div className="space-y-2 text-sm">
                        <h4 className="font-semibold">Product</h4>
                        <a className="block text-slate-600 hover:text-slate-900" href="/analyze">Analyze</a>
                        <a className="block text-slate-600 hover:text-slate-900" href="/gallery">Gallery</a>
                        <a className="block text-slate-600 hover:text-slate-900" href="#features">Features</a>
                    </div>
                </div>
                <div className="max-w-6xl mx-auto mt-8 border-t border-slate-200 pt-4 text-xs text-slate-500 flex flex-col md:flex-row justify-between">
                    <span>© 2026 AI Startup Architect</span>
                    <span>Terms & Privacy</span>
                </div>
            </footer>
        </div>
    );
}
