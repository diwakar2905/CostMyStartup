'use client';
import { useState, useEffect, useMemo, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '../../components/Navbar';
import { templates } from '../../lib/data/templates';
import { featureCategories } from '../../lib/data/features';
import { decomposeIdea, getFeaturesFromTemplate } from '../../lib/engine/decompose';
import { calculateCost, formatINR, formatINRFull } from '../../lib/engine/costEngine';
import { generateInsights, calculateDNAScore, generateExecutionPlan, generateCopilotAdvice, roastIdea, calculateFailureRisk, calculateAICosts, regionMultipliers, formatRegionCost } from '../../lib/engine/insightEngine';

function AnalyzeContent() {
    const searchParams = useSearchParams();
    const initialIdea = searchParams.get('idea') || '';

    const [step, setStep] = useState(0);
    const [idea, setIdea] = useState(initialIdea);
    const [extractedFeatures, setExtractedFeatures] = useState([]);
    const [config, setConfig] = useState({ teamLevel: 'mid', teamSize: 'small', timeline: 'standard' });
    const [activeResultTab, setActiveResultTab] = useState('narrative');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [showRoast, setShowRoast] = useState(false);
    const [emailCaptured, setEmailCaptured] = useState(false);
    const [email, setEmail] = useState('');
    const [region, setRegion] = useState('india');
    const [savedStatus, setSavedStatus] = useState('idle');
    const [savedIdeas, setSavedIdeas] = useState([]);
    const [buildForm, setBuildForm] = useState({ budget: '', timeline: '', email: '' });
    const [sendReport, setSendReport] = useState(true);
    const shareCardRef = useRef(null);

    useEffect(() => {
        if (initialIdea) handleAnalyze(initialIdea);
        try {
            const existing = JSON.parse(localStorage.getItem('cms_saved_ideas') || '[]');
            setSavedIdeas(existing);
        } catch (err) {
            console.error(err);
        }
    }, []);

    const handleAnalyze = (text) => {
        const ideaText = text || idea;
        if (!ideaText.trim()) return;
        setIsAnalyzing(true);
        setTimeout(() => {
            setExtractedFeatures(decomposeIdea(ideaText));
            setIsAnalyzing(false);
            setStep(1);
        }, 1200);
    };

    const handleTemplateSelect = (templateId) => {
        const features = getFeaturesFromTemplate(templateId, templates);
        const template = templates.find(t => t.id === templateId);
        setIdea(`I want to build a ${template.name}`);
        setExtractedFeatures(features);
        setStep(1);
    };

    const toggleFeature = (id) => setExtractedFeatures(prev => prev.map(f => f.id === id ? { ...f, selected: !f.selected } : f));

    const costResult = useMemo(() => extractedFeatures.length === 0 ? null : calculateCost(extractedFeatures, config), [extractedFeatures, config]);
    const insights = useMemo(() => costResult ? generateInsights(extractedFeatures, costResult) : [], [extractedFeatures, costResult]);
    const dnaScore = useMemo(() => costResult ? calculateDNAScore(extractedFeatures, costResult) : null, [extractedFeatures, costResult]);
    const executionPlan = useMemo(() => costResult ? generateExecutionPlan(extractedFeatures, costResult) : [], [extractedFeatures, costResult]);
    const copilotAdvice = useMemo(() => costResult ? generateCopilotAdvice(extractedFeatures, costResult, idea) : [], [extractedFeatures, costResult, idea]);
    const roasts = useMemo(() => costResult && dnaScore ? roastIdea(extractedFeatures, costResult, dnaScore, idea) : [], [extractedFeatures, costResult, dnaScore, idea]);
    const failureRisk = useMemo(() => costResult && dnaScore ? calculateFailureRisk(extractedFeatures, costResult, dnaScore) : null, [extractedFeatures, costResult, dnaScore]);
    const aiCosts = useMemo(() => calculateAICosts(extractedFeatures), [extractedFeatures]);
    const topCostDrivers = useMemo(() => costResult ? [...costResult.featureBreakdown].sort((a, b) => b.cost - a.cost).slice(0, 3) : [], [costResult]);
    const mvpCost = useMemo(() => costResult ? costResult.costRange.min : null, [costResult]);
    const savingsPotential = useMemo(() => costResult ? Math.max(0, costResult.costRange.max - costResult.costRange.min) : null, [costResult]);

    const handleSaveIdea = () => {
        if (!idea || !costResult) return;
        try {
            const existing = JSON.parse(localStorage.getItem('cms_saved_ideas') || '[]');
            const payload = {
                idea,
                cost: costResult.costRange,
                risk: failureRisk,
                features: extractedFeatures.filter(f => f.selected).map(f => f.name),
                createdAt: new Date().toISOString(),
            };
            const next = [payload, ...existing].slice(0, 50);
            localStorage.setItem('cms_saved_ideas', JSON.stringify(next));
            setSavedIdeas(next);
            setSavedStatus('saved');
            setTimeout(() => setSavedStatus('idle'), 2000);
        } catch (err) {
            console.error(err);
            setSavedStatus('error');
        }
    };

    const handleDeleteSaved = (createdAt) => {
        try {
            const next = savedIdeas.filter((i) => i.createdAt !== createdAt);
            localStorage.setItem('cms_saved_ideas', JSON.stringify(next));
            setSavedIdeas(next);
        } catch (err) {
            console.error(err);
        }
    };

    const handleClearSaved = () => {
        try {
            localStorage.removeItem('cms_saved_ideas');
            setSavedIdeas([]);
        } catch (err) {
            console.error(err);
        }
    };

    const handleRerunSaved = (text) => {
        setIdea(text);
        setStep(0);
        setEmailCaptured(false);
        setActiveResultTab('narrative');
        setExtractedFeatures([]);
        setTimeout(() => handleAnalyze(text), 10);
    };

    const handleDownloadPdf = () => {
        if (!costResult) return;
        const doc = window.open('', '_blank');
        if (!doc) return;
        const title = 'CostMyStartup — Blueprint';
        const costMin = formatINR(costResult.costRange.min);
        const costMax = formatINR(costResult.costRange.max);
        const riskScore = failureRisk?.score || 'N/A';
        const dna = dnaScore?.overall || 'N/A';
        const timeline = `${costResult.timeline.weeksMin}-${costResult.timeline.weeksMax} weeks`;
        const featuresList = extractedFeatures.filter((f) => f.selected).map((f) => `<li><strong>${f.name}</strong> — ${f.hours}h</li>`).join('');
        const roadmap = executionPlan.slice(0, 2).map((phase) => `<div class="card"><div class="pill" style="background:#0ea5e9;color:#fff;">${phase.name}</div><div class="muted" style="margin-top:4px;">${phase.duration}</div><ul>${phase.tasks.slice(0,4).map((t) => `<li>${t.name} (${t.hours}h)</li>`).join('')}</ul></div>`).join('');
        const investor = [500000, 1000000, 2500000].map((amt) => {
            const months = Math.round(amt / (costResult.maintenance.monthly + 50000));
            return `<div class="card"><div class="pill" style="background:#111827;color:#fff;">₹${amt.toLocaleString()}</div><div class="muted" style="margin-top:6px;">~${months} months runway</div></div>`;
        }).join('');

                doc.document.write(`<!doctype html><html><head><title>${title}</title>
                        <style>
                                body { font-family: 'Inter', 'Helvetica', Arial, sans-serif; padding: 32px 36px 48px; color: #0f172a; background:#f8fafc; }
                                h1 { margin: 0 0 4px; font-size: 26px; letter-spacing:-0.02em; }
                                h2 { margin: 28px 0 10px; font-size: 18px; letter-spacing:-0.01em; }
                                .pill { display:inline-block; padding:6px 10px; border-radius:999px; font-size:12px; font-weight:600; }
                                .row { display:flex; gap:12px; flex-wrap:wrap; margin:12px 0; }
                                .card { border:1px solid #e2e8f0; border-radius:16px; padding:14px; background:#fff; box-shadow:0 10px 30px rgba(15,23,42,0.06); }
                                ul { margin: 8px 0; padding-left: 18px; }
                                .muted { color:#475569; font-size:12px; }
                                .header { display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; }
                                .brand { display:flex; align-items:center; gap:10px; }
                                .logo { width:32px; height:32px; border-radius:10px; background:#0f172a; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:14px; letter-spacing:-0.04em; }
                                .tagline { font-size:12px; color:#475569; }
                                .section { background:#fff; border:1px solid #e2e8f0; border-radius:18px; padding:18px; box-shadow:0 14px 40px rgba(15,23,42,0.07); }
                        </style></head><body>
                        <div class="header">
                            <div class="brand"><div class="logo">C$</div><div><div style="font-weight:800;font-size:14px;">CostMyStartup</div><div class="tagline">Blueprint Report</div></div></div>
                            <div class="pill" style="background:#111827;color:#fff;">${new Date().toLocaleString()}</div>
                        </div>
                        <div class="section">
                            <h1>Startup Blueprint</h1>
                            <div class="muted">Generated by CostMyStartup</div>
                        </div>
            <h2>Idea</h2><div class="card">${idea || 'No idea provided'}</div>
            <div class="row">
                <div class="card"><div class="pill" style="background:#0f172a;color:#fff;">Cost</div><div><strong>${costMin} – ${costMax}</strong></div><div class="muted">${timeline}</div></div>
                <div class="card"><div class="pill" style="background:#f97316;color:#fff;">DNA</div><div><strong>${dna}/100</strong></div></div>
                <div class="card"><div class="pill" style="background:#ef4444;color:#fff;">Risk</div><div><strong>${riskScore}/100</strong></div></div>
            </div>
            <h2>Top Costs</h2>
            <ul>${topCostDrivers.map((f) => `<li>${f.name} — ${formatINR(f.cost)}</li>`).join('')}</ul>
            <h2>Selected Features</h2>
            <ul>${featuresList || '<li>No features selected</li>'}</ul>
            <h2>Execution Plan (preview)</h2>
            <div class="row">${roadmap || '<div class="muted">No plan available</div>'}</div>
            <h2>Investor Snapshot</h2>
            <div class="row">${investor}</div>
            <script>window.onload = () => { window.print(); setTimeout(() => window.close(), 300); };</script>
            </body></html>`);
        doc.document.close();
    };

    const handleEmailSubmit = (e) => { e.preventDefault(); if (email.includes('@')) setEmailCaptured(true); };

    const handleShareCard = async () => {
        try {
            const canvas = document.createElement('canvas');
            canvas.width = 600; canvas.height = 400;
            const ctx = canvas.getContext('2d');
            const grad = ctx.createLinearGradient(0, 0, 600, 400);
            grad.addColorStop(0, '#FFF9F0'); grad.addColorStop(0.5, '#FFE8E0'); grad.addColorStop(1, '#F0F4FF');
            ctx.fillStyle = grad; ctx.fillRect(0, 0, 600, 400);
            ctx.fillStyle = '#c94277'; ctx.font = 'bold 14px Inter, sans-serif';
            ctx.fillText('MY STARTUP COST ANALYSIS', 30, 45);
            ctx.fillStyle = '#1a1a1a'; ctx.font = 'bold 22px Inter, sans-serif';
            const ideaShort = idea.length > 50 ? idea.substring(0, 50) + '...' : idea;
            ctx.fillText(`"${ideaShort}"`, 30, 85);
            ctx.fillStyle = '#1a1a1a'; ctx.font = 'bold 42px Inter, sans-serif';
            ctx.fillText(`${formatINR(costResult.costRange.min)} – ${formatINR(costResult.costRange.max)}`, 30, 155);
            ctx.fillStyle = '#555'; ctx.font = '16px Inter, sans-serif';
            ctx.fillText(`⏱️ ${costResult.timeline.weeksMin}–${costResult.timeline.weeksMax} weeks  •  👥 ${costResult.team.length} team members`, 30, 200);
            ctx.fillText(`🧬 DNA: ${dnaScore?.overall}/100  •  ☠️ Risk: ${failureRisk?.score}/100`, 30, 230);
            ctx.fillStyle = '#888'; ctx.font = '12px Inter, sans-serif';
            ctx.fillText('Built with CostMyStartup.com', 30, 385);
            const link = document.createElement('a');
            link.download = 'my-startup-cost.png'; link.href = canvas.toDataURL(); link.click();
        } catch (err) { console.error(err); }
    };

    return (
        <div className="min-h-screen bg-white text-slate-900 relative overflow-hidden">
            <div className="absolute inset-x-0 -top-32 h-64 bg-gradient-to-b from-amber-50 via-white to-white blur-3xl" aria-hidden />
            <div className="absolute right-12 top-24 w-48 h-48 bg-rose-100 rounded-full blur-[120px] opacity-60" aria-hidden />
            <div className="absolute left-4 top-10 w-40 h-40 bg-sky-100 rounded-full blur-[110px] opacity-60" aria-hidden />
            <Navbar />

            <div className="pt-24 pb-12 px-4 md:px-6 max-w-7xl mx-auto relative z-10">
                {/* Progress Steps */}
                <div className="flex items-center justify-center gap-2 mb-10 bg-white/80 backdrop-blur rounded-full border border-slate-100 px-4 py-2 shadow-soft-sm">
                    {['Idea', 'Features', 'Configure', 'Results'].map((label, i) => (
                        <div key={label} className="flex items-center gap-2">
                            <button onClick={() => i <= step ? setStep(i) : null}
                                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${i === step ? 'bg-black text-white shadow-soft-sm' : i < step ? 'bg-slate-900/10 text-slate-900' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}>
                                {i < step ? '✓' : i + 1}
                            </button>
                            <span className={`text-sm hidden sm:block ${i === step ? 'text-slate-900 font-semibold' : 'text-slate-500'}`}>{label}</span>
                            {i < 3 && <div className={`w-8 md:w-16 h-px ${i < step ? 'bg-slate-300' : 'bg-slate-200'}`} />}
                        </div>
                    ))}
                </div>

                {/* STEP 0: IDEA INPUT */}
                {step === 0 && (
                    <div className="max-w-3xl mx-auto animate-fade-in">
                        <div className="text-center mb-8">
                            <p className="inline-flex px-4 py-2 rounded-full border border-slate-200 text-xs font-semibold uppercase tracking-wide text-slate-600 bg-white/70">Analyze</p>
                            <h1 className="font-display text-3xl md:text-4xl font-semibold mb-3 text-slate-900">
                                Describe your startup idea
                            </h1>
                            <p className="text-slate-600">Be vivid—stack business model, target user, and must-have workflows. We auto-detect scope.</p>
                        </div>
                        <div className="bg-white/90 rounded-2xl border border-slate-200 p-6 mb-6 shadow-soft-md backdrop-blur">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Founder Console</span>
                                <span className="text-xs text-slate-500">{idea.length} characters</span>
                            </div>
                            <textarea value={idea} onChange={(e) => setIdea(e.target.value)} rows={4}
                                placeholder='e.g. "AI fitness app with guided workouts, macro tracking, friends leaderboard, and monthly subscription"'
                                className="w-full bg-slate-50/80 border border-slate-200 rounded-2xl px-4 py-3 outline-none text-slate-900 placeholder:text-slate-400 text-base resize-none focus:border-slate-400" id="idea-textarea" />
                            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200">
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <span className="inline-flex px-2 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-100">AI detects features</span>
                                    <span className="inline-flex px-2 py-1 rounded-full bg-slate-100 text-slate-700">Est. in 60s</span>
                                </div>
                                <button onClick={() => handleAnalyze()} disabled={!idea.trim() || isAnalyzing}
                                    className="px-6 py-2.5 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2" id="analyze-btn">
                                    {isAnalyzing ? (<><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Analyzing...</>) : 'Analyze Idea →'}
                                </button>
                            </div>
                        </div>
                        <div className="text-center mb-4"><span className="text-sm text-slate-500">Or start from a template</span></div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 stagger-children">
                            {templates.map((t) => (
                                <button key={t.id} onClick={() => handleTemplateSelect(t.id)}
                                    className="bg-white/90 rounded-xl border border-slate-200 p-4 text-left hover-lift group backdrop-blur">
                                    <div className="text-2xl mb-2">{getTemplateEmoji(t.id)}</div>
                                    <h3 className="font-semibold text-sm mb-1 text-slate-900 group-hover:text-slate-700 transition-colors">{t.name}</h3>
                                    <p className="text-xs text-slate-500">{t.examples}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* STEP 1: FEATURE EDITOR */}
                {step === 1 && (
                    <div className="max-w-4xl mx-auto animate-fade-in">
                        <div className="text-center mb-8">
                            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2 text-text-primary">
                                We detected <span className="text-gradient">{extractedFeatures.filter(f => f.selected).length} features</span>
                            </h2>
                            <p className="text-text-secondary text-sm">Toggle features on/off to customize your estimate</p>
                        </div>
                        {Object.entries(extractedFeatures.reduce((g, f) => { const c = f.category || 'other'; if (!g[c]) g[c] = []; g[c].push(f); return g; }, {})).map(([cat, feats]) => (
                            <div key={cat} className="mb-6">
                                <h3 className="text-xs font-semibold text-text-muted uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full" style={{ background: featureCategories[cat]?.color || '#888' }} />
                                    {featureCategories[cat]?.name || cat}
                                </h3>
                                <div className="grid gap-2">
                                    {feats.map((f) => (
                                        <div key={f.id} onClick={() => toggleFeature(f.id)}
                                            className={`rounded-2xl border p-4 flex items-center justify-between cursor-pointer transition-all backdrop-blur ${f.selected ? 'bg-white/90 border-black/15 shadow-soft-sm' : 'bg-white/60 border-black/8 opacity-60 hover:opacity-100'}`}>
                                            <div className="flex items-start gap-3">
                                                <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all mt-0.5 ${f.selected ? 'bg-black border-black shadow-soft-sm' : 'border-gray-300'}`}>
                                                    {f.selected && <span className="text-white text-xs">✓</span>}
                                                </div>
                                                <div>
                                                    <span className="font-medium text-sm text-text-primary">{f.name}</span>
                                                    <p className="text-xs text-text-muted">{f.description}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4 text-xs text-text-muted">
                                                <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">{f.hours}h</span>
                                                <div className="flex gap-0.5">{[1, 2, 3, 4, 5].map(d => <div key={d} className={`w-1.5 h-3 rounded-sm ${d <= f.difficulty ? 'bg-black' : 'bg-gray-200'}`} />)}</div>
                                                {f.confidence < 1 && <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs">{Math.round(f.confidence * 100)}% match</span>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                        <div className="flex justify-between mt-8">
                            <button onClick={() => setStep(0)} className="px-5 py-2.5 rounded-full border border-black/15 text-text-secondary hover:text-text-primary transition-colors">← Back</button>
                            <button onClick={() => setStep(2)} className="px-6 py-2.5 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition-all">Continue → Configure</button>
                        </div>
                    </div>
                )}

                {/* STEP 2: CONFIGURATION */}
                {step === 2 && (
                    <div className="max-w-2xl mx-auto animate-fade-in">
                        <div className="text-center mb-8">
                            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2 text-text-primary">Configure your <span className="text-gradient">estimate</span></h2>
                            <p className="text-text-secondary text-sm">These settings affect cost, timeline, and team recommendations</p>
                        </div>
                        <div className="space-y-6">
                            <ConfigCard title="👨‍💻 Team Experience Level" options={[
                                { value: 'junior', label: 'Junior', desc: '0-2 years', sub: '₹500-800/hr' },
                                { value: 'mid', label: 'Mid-level', desc: '2-5 years', sub: '₹1K-1.5K/hr' },
                                { value: 'senior', label: 'Senior', desc: '5+ years', sub: '₹2K-3K/hr' }
                            ]} selected={config.teamLevel} onSelect={(v) => setConfig(c => ({ ...c, teamLevel: v }))} cols={3} />
                            <ConfigCard title="👥 Team Size" options={[
                                { value: 'solo', label: 'Solo', desc: '1 dev' },
                                { value: 'small', label: 'Small', desc: '2-3 devs' },
                                { value: 'medium', label: 'Medium', desc: '4-5 devs' },
                                { value: 'large', label: 'Large', desc: '6+ devs' }
                            ]} selected={config.teamSize} onSelect={(v) => setConfig(c => ({ ...c, teamSize: v }))} cols={4} />
                            <ConfigCard title="⏱️ Timeline" options={[
                                { value: 'rush', label: 'Rush', desc: 'ASAP (+40% cost)' },
                                { value: 'standard', label: 'Standard', desc: 'Normal pace' },
                                { value: 'relaxed', label: 'Relaxed', desc: 'No rush (-10%)' }
                            ]} selected={config.timeline} onSelect={(v) => setConfig(c => ({ ...c, timeline: v }))} cols={3} />
                        </div>
                        <div className="flex justify-between mt-8">
                            <button onClick={() => setStep(1)} className="px-5 py-2.5 rounded-full border border-black/15 text-text-secondary hover:text-text-primary transition-colors">← Back</button>
                            <button onClick={() => setStep(3)} className="px-6 py-2.5 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition-all">Generate Results →</button>
                        </div>
                    </div>
                )}

                {/* STEP 3: EMAIL GATE */}
                {step === 3 && costResult && !emailCaptured && (
                    <div className="max-w-lg mx-auto animate-fade-in text-center">
                        <div className="bg-white rounded-3xl border border-slate-200 p-10 shadow-soft-lg">
                            <div className="text-5xl mb-4">📊</div>
                            <h2 className="font-display text-2xl font-semibold mb-2 text-slate-900">Your report is ready!</h2>
                            <p className="text-slate-600 text-sm mb-6">Enter your email to unlock the full analysis dashboard and get it in your inbox.</p>
                            <div className="grid grid-cols-2 gap-3 mb-8">
                                <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-200">
                                    <div className="text-xs text-slate-500">Est. Cost</div>
                                    <div className="text-lg font-bold text-slate-900">{formatINR(costResult.costRange.min)} – {formatINR(costResult.costRange.max)}</div>
                                </div>
                                <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-200">
                                    <div className="text-xs text-slate-500">Features</div>
                                    <div className="text-lg font-bold text-slate-900">{extractedFeatures.filter(f => f.selected).length} detected</div>
                                </div>
                            </div>
                            <form onSubmit={handleEmailSubmit} className="space-y-3">
                                <div className="flex gap-2">
                                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com"
                                        className="flex-1 px-4 py-3 rounded-full bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-400 transition-colors" required />
                                    <button type="submit" className="px-6 py-3 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition-all whitespace-nowrap">
                                        Unlock →
                                    </button>
                                </div>
                                <label className="flex items-center gap-2 justify-center text-xs text-slate-600">
                                    <input type="checkbox" checked={sendReport} onChange={(e) => setSendReport(e.target.checked)} className="accent-black" />
                                    Send full report + execution plan to my email
                                </label>
                            </form>
                        </div>
                    </div>
                )}

                {/* STEP 3: FULL RESULTS DASHBOARD */}
                {step === 3 && costResult && emailCaptured && (
                    <div className="animate-fade-in">
                        {/* Summary hero */}
                        <div className="mb-8 rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-amber-50/60 to-white p-6 md:p-8 shadow-soft-md relative overflow-hidden">
                            <div className="absolute right-6 top-6 w-24 h-24 bg-rose-200/50 rounded-full blur-3xl" aria-hidden />
                            <div className="grid md:grid-cols-5 gap-4 items-center relative z-10">
                                <div className="md:col-span-2 space-y-2">
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">Founder Report</p>
                                    <h2 className="font-display text-3xl font-bold text-slate-900 leading-tight">You&apos;re about to spend {formatRegionCost(costResult.costRange.max, region)} on this idea.</h2>
                                    <p className="text-sm text-slate-600">Here&apos;s what we&apos;d change before you build.</p>
                                    <div className="flex flex-wrap gap-2 text-sm">
                                        <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold">💡 Suggested MVP cost: {mvpCost ? formatRegionCost(mvpCost, region) : '—'}</span>
                                        <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 font-semibold">💸 You can save: {savingsPotential ? formatRegionCost(savingsPotential, region) : '—'}</span>
                                    </div>
                                    <div className="flex gap-2 flex-wrap">
                                        <a href="https://mavlenlabs.com" target="_blank" rel="noreferrer" className="px-5 py-2 rounded-full bg-gradient-to-r from-black via-slate-900 to-black text-white text-sm font-semibold shadow-soft-md inline-flex items-center justify-center">Build this startup →</a>
                                        <button onClick={handleDownloadPdf} className="px-4 py-2 rounded-full border border-slate-300 bg-white text-sm font-semibold text-slate-900">Download blueprint</button>
                                        <button onClick={handleSaveIdea} className="px-4 py-2 rounded-full border border-slate-200 bg-white text-sm font-semibold text-slate-900">{savedStatus === 'saved' ? 'Saved ✓' : 'Save idea'}</button>
                                    </div>
                                </div>
                                <div className="md:col-span-3 grid sm:grid-cols-3 gap-3">
                                    <StatCard label="Estimated Cost" value={`${formatRegionCost(costResult.costRange.min, region)} – ${formatRegionCost(costResult.costRange.max, region)}`} color="text-gradient" />
                                    <StatCard label="Timeline" value={`${costResult.timeline.weeksMin}–${costResult.timeline.weeksMax}wk`} color="text-accent-cyan" />
                                    <StatCard label="Risk Score" value={`${failureRisk?.score || 0}/100`} color={failureRisk?.level === 'high' ? 'text-accent-red' : failureRisk?.level === 'medium' ? 'text-accent-orange' : 'text-accent-green'} />
                                </div>
                            </div>
                        </div>

                        {/* CTA cluster */}
                        <div className="mb-8 grid md:grid-cols-2 lg:grid-cols-5 gap-3">
                            <a href="https://mavlenlabs.com" target="_blank" rel="noreferrer" className="w-full rounded-2xl border border-slate-900 bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-soft-md transition-all text-center inline-flex items-center justify-center">
                                Build with Mavlen →
                            </a>
                            <button onClick={handleDownloadPdf} className="w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-900 shadow-soft-sm hover:shadow-soft-md transition-all backdrop-blur">
                                Download blueprint
                            </button>
                            <button onClick={() => setShowRoast(true)} className="w-full rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-800 shadow-soft-sm hover:shadow-soft-md transition-all">
                                Roast my idea 🔥
                            </button>
                            <button onClick={handleSaveIdea} className="w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-900 shadow-soft-sm hover:shadow-soft-md transition-all backdrop-blur">
                                {savedStatus === 'saved' ? 'Saved ✓' : 'Save idea'}
                            </button>
                            <button onClick={() => setActiveResultTab('investor')} className="w-full rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm font-semibold text-slate-800 shadow-soft-sm hover:shadow-soft-md transition-all backdrop-blur">
                                Get investors (Revynt)
                            </button>
                        </div>

                        {/* Region Switcher */}
                        <div className="flex justify-end mb-4">
                            <div className="bg-white/90 rounded-full border border-black/8 p-1 flex gap-1 backdrop-blur">
                                {Object.entries(regionMultipliers).map(([key, r]) => (
                                    <button key={key} onClick={() => setRegion(key)}
                                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${region === key ? 'bg-black text-white' : 'text-text-muted hover:text-text-primary'}`}>
                                        {r.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Hero Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
                            <StatCard label="Estimated Cost" value={`${formatRegionCost(costResult.costRange.min, region)} – ${formatRegionCost(costResult.costRange.max, region)}`} color="text-gradient" />
                            <StatCard label="Timeline" value={`${costResult.timeline.weeksMin}–${costResult.timeline.weeksMax}wk`} color="text-accent-cyan" />
                            <StatCard label="Team" value={`${costResult.team.length} people`} color="text-accent-blue" />
                            <StatCard label="DNA Score" value={`${dnaScore?.overall || 0}/100`} color="text-accent-orange" />
                            <StatCard label="Risk Score" value={`${failureRisk?.score || 0}/100`} color={failureRisk?.level === 'high' ? 'text-accent-red' : failureRisk?.level === 'medium' ? 'text-accent-orange' : 'text-accent-green'} />
                        </div>

                        {/* Action Bar */}
                        <div className="flex gap-3 mb-6 flex-wrap">
                            <button onClick={handleShareCard} className="px-5 py-2.5 rounded-full bg-white/90 border border-slate-200 font-semibold text-sm flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-all backdrop-blur">
                                📤 Share My Startup Cost
                            </button>
                            <button onClick={() => setActiveResultTab('copilot')} className="px-5 py-2.5 rounded-full bg-white/90 border border-slate-200 font-semibold text-sm flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-all backdrop-blur">
                                🧠 Founder Copilot
                            </button>
                            <button onClick={() => setActiveResultTab('execution')} className="px-5 py-2.5 rounded-full bg-white/90 border border-slate-200 font-semibold text-sm flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-all backdrop-blur">
                                🚀 Build with Mavlen
                            </button>
                        </div>

                        <div id="saved-ideas" className="grid lg:grid-cols-2 gap-4 mb-8">
                            <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 shadow-soft-sm">
                                <p className="text-xs font-semibold text-amber-700 uppercase tracking-[0.2em] mb-2">Overspending</p>
                                <h4 className="font-display text-xl font-bold text-slate-900 mb-1">You&apos;re burning cash here</h4>
                                <p className="text-sm text-slate-700 mb-3">Remove these from MVP and ship cheaper.</p>
                                <div className="space-y-2">
                                    {topCostDrivers.map((f) => (
                                        <div key={f.id} className="flex items-center justify-between rounded-xl bg-white/80 border border-amber-100 px-3 py-2">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-semibold text-slate-900">{f.name}</span>
                                                <span className="text-xs text-slate-500">{f.hours}h</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-bold text-amber-700">{formatRegionCost(f.cost, region)}</span>
                                                <span className="text-[11px] px-2 py-1 rounded-full bg-amber-100 text-amber-800 font-semibold">✂️ Remove for MVP</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 to-white p-5 shadow-soft-sm">
                                <p className="text-xs font-semibold text-rose-700 uppercase tracking-[0.2em] mb-2">Failure Risk</p>
                                <h4 className="font-display text-xl font-bold text-slate-900 mb-2">Your idea is SAFE to build.</h4>
                                <p className="text-sm text-slate-700 mb-3">But risk climbs if you overbuild. Fix scope, pricing, and acquisition before you burn.</p>
                                <div className="flex items-center gap-3">
                                    <div className="flex-1 h-2 rounded-full bg-white/70 border border-rose-100 overflow-hidden">
                                        <div className="h-full bg-rose-400" style={{ width: `${Math.min(100, failureRisk?.score || 0)}%` }} />
                                    </div>
                                    <span className="text-xs font-semibold text-rose-700">{failureRisk?.score || 0}</span>
                                </div>
                            </div>
                        </div>

                        <div className="mb-10 rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-soft-sm">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 mb-2">✂️ What to remove for MVP</p>
                            <p className="text-sm text-slate-700 mb-3">Strip anything that doesn&apos;t prove demand.</p>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                                {['Social features', 'Gamification', 'Advanced analytics', 'Custom chatbots', 'Multi-language', 'Complex admin dashboards'].map((item) => (
                                    <div key={item} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800 flex items-center gap-2">
                                        <span>❌</span>
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Saved Ideas */}
                        <div className="mb-10">
                            <div className="flex items-center justify-between mb-3">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">Saved ideas</p>
                                    <h4 className="font-display text-xl font-bold text-slate-900">Your backlog</h4>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={handleClearSaved} disabled={!savedIdeas.length} className="px-3 py-2 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 disabled:opacity-40">Clear</button>
                                </div>
                            </div>
                            {savedIdeas.length === 0 ? (
                                <div className="rounded-2xl border border-dashed border-slate-200 bg-white/80 p-6 text-sm text-slate-600">No saved ideas yet. Save an analysis to see it here.</div>
                            ) : (
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                    {savedIdeas.map((item) => (
                                        <div key={item.createdAt} className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-soft-sm flex flex-col gap-2">
                                            <p className="text-xs text-slate-500">{new Date(item.createdAt).toLocaleString()}</p>
                                            <h5 className="font-display font-semibold text-sm text-slate-900">{item.idea}</h5>
                                            <div className="text-xs text-slate-600 flex flex-wrap gap-1">
                                                <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-800 font-semibold">{formatINR(item.cost.min)} – {formatINR(item.cost.max)}</span>
                                                {item.risk && <span className={`px-2 py-1 rounded-full text-white font-semibold ${item.risk.level === 'high' ? 'bg-rose-500' : item.risk.level === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'}`}>Risk {item.risk.score}</span>}
                                            </div>
                                            <div className="text-[11px] text-slate-500">{item.features?.slice(0, 4).join(', ')}{item.features && item.features.length > 4 ? '…' : ''}</div>
                                            <div className="flex gap-2 mt-2">
                                                <button onClick={() => handleRerunSaved(item.idea)} className="flex-1 px-3 py-2 rounded-full bg-black text-white text-xs font-semibold">Re-run</button>
                                                <button onClick={() => handleDeleteSaved(item.createdAt)} className="px-3 py-2 rounded-full border border-slate-200 text-xs font-semibold text-slate-700">Delete</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* ROAST MODE PANEL */}
                        {showRoast && (
                            <div className="mb-8 animate-fade-in">
                                <div className="rounded-2xl border-2 border-red-200 bg-red-50/50 p-6">
                                    <h3 className="font-display text-xl font-bold text-red-600 mb-2 flex items-center gap-2">🔥 Brutal Honest Feedback</h3>
                                    <p className="text-sm text-red-700 mb-4">You&apos;re trying to copy giants. They have 1000+ engineers and endless funding. If you build the full thing, you will lose. Pick one thing they do badly and own it.</p>
                                    <div className="space-y-4">
                                        {roasts.map((r, i) => (
                                            <div key={i} className="bg-white rounded-xl p-4 border-l-4 border-red-300">
                                                <p className="text-red-800 font-medium text-sm mb-2">{r.roast}</p>
                                                <p className="text-emerald-700 text-xs">💡 {r.advice}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Result Tabs */}
                        <div className="flex gap-1 mb-6 overflow-x-auto pb-2 bg-white rounded-xl border border-black/6 p-1">
                            {[
                                { id: 'narrative', label: '📖 Story' },
                                { id: 'copilot', label: '🧠 Copilot' },
                                { id: 'breakdown', label: '💰 Breakdown' },
                                { id: 'risk', label: '☠️ Risk' },
                                { id: 'dna', label: '🧬 DNA' },
                                { id: 'simulator', label: '🎛️ Simulator' },
                                { id: 'execution', label: '📋 Sprint Plan' },
                                { id: 'investor', label: '📈 Investor' },
                            ].map(tab => (
                                <button key={tab.id} onClick={() => setActiveResultTab(tab.id)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${activeResultTab === tab.id ? 'bg-black text-white' : 'text-text-muted hover:text-text-primary hover:bg-black/5'}`}>
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <div className="min-h-[500px]">
                            {activeResultTab === 'narrative' && <NarrativeTab costResult={costResult} insights={insights} dnaScore={dnaScore} copilot={copilotAdvice} failureRisk={failureRisk} region={region} idea={idea} />}
                            {activeResultTab === 'copilot' && <CopilotTab advice={copilotAdvice} />}
                            {activeResultTab === 'breakdown' && <BreakdownTab costResult={costResult} region={region} />}
                            {activeResultTab === 'risk' && <RiskTab failureRisk={failureRisk} aiCosts={aiCosts} costResult={costResult} />}
                            {activeResultTab === 'dna' && <DNATab dnaScore={dnaScore} />}
                            {activeResultTab === 'simulator' && <SimulatorTab features={extractedFeatures} config={config} setConfig={setConfig} region={region} />}
                            {activeResultTab === 'execution' && <ExecutionTab plan={executionPlan} costResult={costResult} />}
                            {activeResultTab === 'investor' && <InvestorTab costResult={costResult} dnaScore={dnaScore} idea={idea} failureRisk={failureRisk} region={region} />}
                        </div>

                        {/* Agency CTA */}
                        <div className="mt-12 bg-white rounded-3xl border border-black/8 p-8 text-center shadow-soft-md">
                            <h3 className="font-display text-2xl font-bold mb-2 text-text-primary">This idea can be built in {costResult.timeline.weeksMin} weeks for {formatRegionCost(costResult.costRange.min, region)}.</h3>
                            <p className="text-text-secondary text-sm mb-6 max-w-lg mx-auto">
                                We&apos;ll build the MVP for you — fixed price, no surprises. Cut the fat, launch faster, prove demand.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <a href={`mailto:hello@costmystartup.com?subject=Build My Startup: ${encodeURIComponent(idea)}&body=Hi, I analyzed my startup idea on CostMyStartup and I'd like to get it built.%0A%0AIdea: ${encodeURIComponent(idea)}%0AEstimated Cost: ${formatINR(costResult.costRange.min)} - ${formatINR(costResult.costRange.max)}%0ATimeline: ${costResult.timeline.weeksMin}-${costResult.timeline.weeksMax} weeks`}
                                    className="px-8 py-3.5 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition-all hover:shadow-soft-md">
                                    Start MVP Build →
                                </a>
                                <button onClick={() => { setStep(0); setExtractedFeatures([]); setIdea(''); setEmailCaptured(false); }}
                                    className="px-6 py-3.5 rounded-full border border-black/15 text-text-secondary hover:text-text-primary transition-colors">
                                    ← Analyze Another Idea
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// ============================================================
// COMPONENTS
// ============================================================
function ConfigCard({ title, options, selected, onSelect, cols }) {
    return (
        <div className="bg-white rounded-2xl border border-black/8 p-6 shadow-soft-sm">
            <h3 className="font-semibold mb-4 flex items-center gap-2 text-text-primary">{title}</h3>
            <div className={`grid gap-3`} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
                {options.map(opt => (
                    <button key={opt.value} onClick={() => onSelect(opt.value)}
                        className={`rounded-xl p-3 text-left transition-all ${selected === opt.value ? 'bg-black/5 border-2 border-black/20' : 'bg-bg-secondary border-2 border-transparent hover:border-black/8'}`}>
                        <div className="font-semibold text-sm text-text-primary">{opt.label}</div>
                        <div className="text-xs text-text-muted">{opt.desc}</div>
                        {opt.sub && <div className="text-xs text-accent-cyan mt-1">{opt.sub}</div>}
                    </button>
                ))}
            </div>
        </div>
    );
}

function StatCard({ label, value, color }) {
    return (
        <div className="bg-white rounded-2xl border border-black/6 p-4 hover-lift">
            <div className="text-xs text-text-muted mb-1.5 uppercase tracking-wider">{label}</div>
            <div className={`text-base md:text-lg font-display font-bold ${color}`}>{value}</div>
        </div>
    );
}

// 📖 NARRATIVE TAB
function NarrativeTab({ costResult, insights, dnaScore, copilot, failureRisk, region, idea }) {
    const topCostDrivers = [...costResult.featureBreakdown].sort((a, b) => b.cost - a.cost).slice(0, 3);
    const savingsAmount = insights.filter(i => typeof i.savings === 'number').reduce((sum, i) => sum + (i.savings || 0), 0);
    const recalculatedCost = Math.max(costResult.totalCost - savingsAmount, Math.round(costResult.totalCost * 0.4));
    const shareShockCost = formatRegionCost(costResult.costRange.max, region);
    const riskScore = failureRisk?.score || 62;

    return (
        <div className="max-w-3xl space-y-8">
            <div className="bg-white rounded-2xl border border-black/8 p-8 shadow-soft-sm">
                <p className="text-accent-cyan text-sm font-mono mb-2">ANALYSIS COMPLETE</p>
                <h3 className="font-display text-2xl font-bold mb-4 text-text-primary">Here&apos;s what we found about your idea…</h3>
                <p className="text-text-secondary leading-relaxed">
                    Your idea — <strong className="text-text-primary">&ldquo;{idea}&rdquo;</strong> — maps to{' '}
                    <strong className="text-accent-cyan">{costResult.featureBreakdown.length} technical features</strong> across{' '}
                    {Object.keys(costResult.categoryBreakdown).length} categories. Here&apos;s the full picture.
                </p>
            </div>

            <div className="bg-red-500/10 rounded-2xl border border-red-200 p-7 shadow-soft-sm">
                <div className="flex items-start gap-3">
                    <span className="text-2xl">⚠️</span>
                    <div>
                        <p className="text-sm font-semibold text-red-600 mb-1">Reality Check</p>
                        <h3 className="font-display text-xl font-bold text-text-primary mb-2">You&apos;re about to spend {shareShockCost} with a {riskScore}% failure risk.</h3>
                        <p className="text-text-secondary text-sm">Most founders fail here. Re-scope now so you don&apos;t burn months and ₹₹₹ on the wrong MVP.</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-black/8 p-8 shadow-soft-sm">
                <p className="text-accent-orange text-sm font-mono mb-2">THE NUMBERS</p>
                <h3 className="font-display text-2xl font-bold mb-6 text-text-primary">Here&apos;s where your money goes…</h3>
                <div className="space-y-3">
                    {Object.entries(costResult.breakdown).map(([key, value]) => {
                        const pct = (value / costResult.totalCost) * 100;
                        return (
                            <div key={key}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-text-secondary capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                                    <span className="font-medium text-text-primary">{formatRegionCost(value, region)} ({pct.toFixed(0)}%)</span>
                                </div>
                                <div className="w-full bg-bg-tertiary rounded-full h-2.5"><div className="h-full bg-gradient-to-r from-yellow-400 via-rose-400 to-blue-400 rounded-full transition-all duration-700" style={{ width: `${pct}%` }} /></div>
                            </div>
                        );
                    })}
                    <div className="border-t border-black/8 pt-3 flex items-center justify-between">
                        <span className="font-semibold text-text-primary">Total Estimated Cost</span>
                        <span className="text-xl font-bold text-gradient">{formatRegionCost(costResult.totalCost, region)}</span>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-black/8 p-8 shadow-soft-sm">
                <p className="text-accent-blue text-sm font-mono mb-2">🔥 Top Cost Drivers</p>
                <div className="space-y-3">
                    {topCostDrivers.map((f, i) => (
                        <div key={f.id} className="flex items-center justify-between p-3 rounded-xl border border-black/6 bg-bg-secondary">
                            <div className="flex items-center gap-3">
                                <span className="text-sm text-text-muted">{i + 1}.</span>
                                <span className="font-semibold text-text-primary">{f.name}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-sm font-bold text-text-primary">{formatRegionCost(f.cost, region)}</span>
                                <span className="text-xs text-text-muted">{f.hours}h</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-black/8 p-8 shadow-soft-sm">
                <p className="text-accent-pink text-sm font-mono mb-2">OVERSPENDING ALERT</p>
                <h3 className="font-display text-2xl font-bold mb-6 text-text-primary">Here&apos;s where you&apos;re burning cash…</h3>
                <div className="space-y-3">
                    {insights.slice(0, 4).map((insight, i) => (
                        <div key={i} className={`rounded-xl p-4 ${insight.type === 'warning' ? 'bg-amber-50 border border-amber-200' : insight.type === 'tip' ? 'bg-emerald-50 border border-emerald-200' : 'bg-blue-50 border border-blue-200'}`}>
                            <div className="flex items-start gap-2">
                                <span className="text-lg">{insight.icon}</span>
                                <div>
                                    <div className="font-medium text-sm text-text-primary">{insight.title}</div>
                                    <div className="text-xs text-text-muted mt-1">{insight.description}</div>
                                    {insight.savings && <span className="inline-flex mt-2 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs">💰 {typeof insight.savings === 'number' ? formatINR(insight.savings) : insight.savings}</span>}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-emerald-500/10 rounded-2xl border border-emerald-200 p-8 shadow-soft-sm">
                <p className="text-emerald-600 text-sm font-mono mb-2">SAVINGS MODE</p>
                <h3 className="font-display text-2xl font-bold mb-3 text-text-primary">💸 You&apos;re overpaying by {formatRegionCost(savingsAmount || Math.round(costResult.totalCost * 0.3), region)}</h3>
                <p className="text-text-secondary text-sm mb-4">Cut the biggest offenders to unlock a lean MVP.</p>
                <div className="grid sm:grid-cols-2 gap-3">
                    <div className="bg-white rounded-xl border border-emerald-200/60 p-4">
                        <p className="text-xs text-text-muted mb-2">Cut / De-scope</p>
                        <ul className="space-y-1 text-sm text-text-primary">
                            {topCostDrivers.map(f => (<li key={f.id}>- {f.name}</li>))}
                        </ul>
                    </div>
                    <div className="bg-white rounded-xl border border-emerald-200/60 p-4">
                        <p className="text-xs text-text-muted mb-2">New lean cost</p>
                        <div className="text-xl font-display font-bold text-accent-green">{formatRegionCost(recalculatedCost, region)}</div>
                        <p className="text-xs text-text-secondary">Launch faster, spend less, prove demand.</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-accent-cyan/20 p-8 shadow-soft-sm">
                <p className="text-accent-cyan text-sm font-mono mb-2">IF I WERE BUILDING THIS…</p>
                <h3 className="font-display text-2xl font-bold mb-6 text-text-primary">Here&apos;s the smarter version →</h3>
                <div className="space-y-3">
                    {copilot.slice(0, 4).map((a, i) => (
                        <div key={i} className="bg-bg-secondary rounded-xl p-4 flex items-start gap-3">
                            <span className="text-xl">{a.icon}</span>
                            <div>
                                <p className="font-medium text-sm text-accent-cyan">{a.advice}</p>
                                <p className="text-xs text-text-muted mt-1">{a.impact}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {failureRisk && (
                <div className={`bg-white rounded-2xl border p-8 shadow-soft-sm ${failureRisk.level === 'high' ? 'border-red-200' : failureRisk.level === 'medium' ? 'border-yellow-200' : 'border-green-200'}`}>
                    <p className="text-sm font-mono mb-2" style={{ color: failureRisk.level === 'high' ? '#d04444' : failureRisk.level === 'medium' ? '#d4820a' : '#1a8a5e' }}>RISK ASSESSMENT</p>
                    <h3 className="font-display text-2xl font-bold mb-2 text-text-primary">Failure Risk: {failureRisk.score}/100</h3>
                    <p className="text-text-secondary text-sm mb-4">{failureRisk.label}</p>
                    <div className="w-full bg-bg-tertiary rounded-full h-4 overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${failureRisk.score}%`, background: failureRisk.level === 'high' ? '#d04444' : failureRisk.level === 'medium' ? '#d4820a' : '#1a8a5e' }} />
                    </div>
                </div>
            )}
        </div>
    );
}

// 🧠 COPILOT TAB
function CopilotTab({ advice }) {
    return (
        <div className="max-w-3xl space-y-4">
            <div className="bg-white rounded-2xl border border-accent-cyan/20 p-6 mb-4 shadow-soft-sm">
                <h3 className="font-display text-xl font-bold text-accent-cyan flex items-center gap-2">🧠 Founder Copilot</h3>
                <p className="text-text-muted text-sm mt-1">If I were building this, I would do THIS instead…</p>
            </div>
            {advice.map((a, i) => (
                <div key={i} className="bg-white rounded-2xl border border-black/6 p-6 hover-lift border-l-4" style={{ borderLeftColor: a.severity === 'high' ? '#d04444' : '#00857a' }}>
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">{a.icon}</span>
                        <div className="flex-1">
                            <p className="font-display font-semibold mb-1 text-text-primary">{a.advice}</p>
                            <p className="text-sm text-text-secondary">{a.impact}</p>
                            <span className={`inline-flex mt-2 px-2.5 py-0.5 rounded-full text-xs font-medium ${a.type === 'cut' ? 'bg-red-50 text-red-600' : a.type === 'alternative' ? 'bg-cyan-50 text-cyan-700' : a.type === 'simplify' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'}`}>
                                {a.type === 'cut' ? '✂️ Cut this' : a.type === 'alternative' ? '🔄 Use alternative' : a.type === 'simplify' ? '📐 Simplify' : '💭 Mindset'}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

// 💰 BREAKDOWN TAB
function BreakdownTab({ costResult, region }) {
    const sorted = [...costResult.featureBreakdown].sort((a, b) => b.cost - a.cost);
    const maxCost = Math.max(...sorted.map(f => f.cost));
    return (
        <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-black/6 p-6 shadow-soft-sm">
                <h3 className="font-display font-semibold text-lg mb-6 text-text-primary">Cost by Category</h3>
                <div className="space-y-4">
                    {Object.entries(costResult.breakdown).map(([key, value]) => {
                        const pct = (value / costResult.totalCost) * 100;
                        return (<div key={key}><div className="flex justify-between text-sm mb-1"><span className="text-text-secondary capitalize">{key.replace(/([A-Z])/g, ' $1')}</span><span className="font-medium text-text-primary">{formatRegionCost(value, region)} ({pct.toFixed(1)}%)</span></div><div className="w-full bg-bg-tertiary rounded-full h-3"><div className="h-full bg-gradient-to-r from-yellow-400 via-rose-400 to-blue-400 rounded-full transition-all duration-700" style={{ width: `${pct}%` }} /></div></div>);
                    })}
                </div>
            </div>
            <div className="bg-white rounded-2xl border border-black/6 p-6 shadow-soft-sm">
                <h3 className="font-display font-semibold text-lg mb-6 text-text-primary">Per-Feature Cost</h3>
                <div className="space-y-2">
                    {sorted.map((f, i) => (
                        <div key={f.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-bg-secondary transition-colors">
                            <span className="text-xs text-text-muted w-6">{i + 1}.</span>
                            <div className="flex-1"><div className="flex items-center justify-between mb-1"><span className="text-sm font-medium text-text-primary">{f.name}</span><span className="text-sm font-semibold text-text-primary">{formatRegionCost(f.cost, region)}</span></div><div className="w-full bg-bg-tertiary rounded-full h-1.5"><div className="h-full bg-black/20 rounded-full" style={{ width: `${(f.cost / maxCost) * 100}%` }} /></div></div>
                            <span className="text-xs text-text-muted whitespace-nowrap">{f.hours}h</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="bg-white rounded-2xl border border-black/6 p-6 shadow-soft-sm">
                <h3 className="font-display font-semibold text-lg mb-4 text-text-primary">🔄 Ongoing Costs</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-bg-secondary rounded-xl p-4 text-center"><div className="text-2xl font-display font-bold text-accent-orange">{formatRegionCost(costResult.maintenance.monthly, region)}</div><div className="text-xs text-text-muted mt-1">per month</div></div>
                    <div className="bg-bg-secondary rounded-xl p-4 text-center"><div className="text-2xl font-display font-bold text-accent-pink">{formatRegionCost(costResult.maintenance.yearly, region)}</div><div className="text-xs text-text-muted mt-1">per year</div></div>
                </div>
            </div>
        </div>
    );
}

// ☠️ RISK TAB
function RiskTab({ failureRisk, aiCosts, costResult }) {
    return (
        <div className="max-w-3xl space-y-6">
            {failureRisk && (
                <>
                    <div className={`bg-white rounded-2xl border p-8 text-center shadow-soft-sm ${failureRisk.level === 'high' ? 'border-red-200' : failureRisk.level === 'medium' ? 'border-yellow-200' : 'border-green-200'}`}>
                        <div className="text-6xl font-display font-bold mb-3" style={{ color: failureRisk.level === 'high' ? '#d04444' : failureRisk.level === 'medium' ? '#d4820a' : '#1a8a5e' }}>{failureRisk.score}</div>
                        <div className="text-text-muted">Failure Risk Score</div>
                        <div className="mt-2 text-sm text-text-primary">{failureRisk.label}</div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        {failureRisk.risks.map((r, i) => (
                            <div key={i} className="bg-white rounded-2xl border border-black/6 p-5 hover-lift shadow-soft-sm">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-2"><span className="text-xl">{r.icon}</span><h4 className="font-semibold text-sm text-text-primary">{r.factor}</h4></div>
                                    <span className="text-lg font-bold text-accent-red">{r.score}</span>
                                </div>
                                <p className="text-xs text-text-muted">{r.description}</p>
                                <div className="w-full bg-bg-tertiary rounded-full h-2 mt-3"><div className="h-full rounded-full bg-red-300" style={{ width: `${Math.min(100, r.score * 3)}%` }} /></div>
                            </div>
                        ))}
                    </div>
                </>
            )}
            {aiCosts && (
                <div className="bg-white rounded-2xl border border-black/6 p-6 shadow-soft-sm">
                    <h3 className="font-display font-semibold text-lg mb-4 text-text-primary">🤖 Dynamic AI Cost Projection</h3>
                    <div className="space-y-2">
                        {aiCosts.scaling.map((s, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-bg-secondary rounded-xl">
                                <div><span className="text-sm font-medium text-text-primary">{s.label}</span><span className="text-xs text-text-muted ml-2">({s.users} users)</span></div>
                                <span className="font-semibold text-sm text-text-primary">{formatINR(s.cost)}/mo</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

// 🧬 DNA TAB
function DNATab({ dnaScore }) {
    if (!dnaScore) return null;
    const dims = [
        { label: 'Cost Efficiency', value: dnaScore.costEfficiency, color: '#1a8a5e', desc: 'How affordable is this to build?' },
        { label: 'Build Difficulty', value: dnaScore.buildDifficulty, color: '#3b6ec9', desc: 'How hard is it to implement?' },
        { label: 'Time to Market', value: dnaScore.timeToMarket, color: '#00857a', desc: 'How fast can you launch?' },
        { label: 'Scalability', value: dnaScore.scalability, color: '#c94277', desc: 'How well does it scale?' },
        { label: 'AI Readiness', value: dnaScore.aiReadiness, color: '#d4820a', desc: 'How AI-integrated is the product?' },
    ];
    return (
        <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-black/6 p-8 text-center shadow-soft-sm">
                <div className="text-6xl font-display font-bold text-gradient mb-3">{dnaScore.overall}</div>
                <div className="text-text-muted">Overall DNA Score</div>
                <div className="mt-2 text-sm text-text-primary">{dnaScore.overall >= 70 ? '🟢 Great foundation for a startup' : dnaScore.overall >= 50 ? '🟡 Good potential, some optimization needed' : '🔴 Consider simplifying your MVP'}</div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                {dims.map(d => (
                    <div key={d.label} className="bg-white rounded-2xl border border-black/6 p-6 hover-lift shadow-soft-sm">
                        <div className="flex justify-between items-start mb-3">
                            <div><h4 className="font-semibold text-text-primary">{d.label}</h4><p className="text-xs text-text-muted">{d.desc}</p></div>
                            <span className="text-2xl font-display font-bold" style={{ color: d.color }}>{d.value}</span>
                        </div>
                        <div className="w-full bg-bg-tertiary rounded-full h-3"><div className="h-full rounded-full transition-all duration-1000" style={{ width: `${d.value}%`, background: d.color }} /></div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// 🎛️ SIMULATOR TAB
function SimulatorTab({ features, config, setConfig, region }) {
    const [simConfig, setSimConfig] = useState(config);
    const simResult = useMemo(() => calculateCost(features, simConfig), [features, simConfig]);
    return (
        <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-black/6 p-6 shadow-soft-sm">
                <h3 className="font-display font-semibold text-lg mb-2 text-text-primary">🎛️ What-if Simulator</h3>
                <p className="text-sm text-text-muted mb-6">Drag the sliders to see how changes affect your cost</p>
                <div className="space-y-8">
                    <SliderControl label="Team Level" value={simConfig.teamLevel === 'junior' ? 0 : simConfig.teamLevel === 'mid' ? 1 : 2} max={2} labels={['Junior', 'Mid', 'Senior']}
                        onChange={(v) => setSimConfig(c => ({ ...c, teamLevel: ['junior', 'mid', 'senior'][v] }))} display={simConfig.teamLevel} />
                    <SliderControl label="Team Size" value={['solo', 'small', 'medium', 'large'].indexOf(simConfig.teamSize)} max={3} labels={['Solo', 'Small', 'Medium', 'Large']}
                        onChange={(v) => setSimConfig(c => ({ ...c, teamSize: ['solo', 'small', 'medium', 'large'][v] }))} display={simConfig.teamSize} />
                    <SliderControl label="Timeline" value={simConfig.timeline === 'rush' ? 0 : simConfig.timeline === 'standard' ? 1 : 2} max={2} labels={['Rush (+40%)', 'Standard', 'Relaxed (-10%)']}
                        onChange={(v) => setSimConfig(c => ({ ...c, timeline: ['rush', 'standard', 'relaxed'][v] }))} display={simConfig.timeline} />
                </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-black/6 p-6 text-center shadow-soft-sm"><div className="text-xs text-text-muted mb-2">Estimated Cost</div><div className="text-2xl font-display font-bold text-gradient">{formatRegionCost(simResult.costRange.min, region)} – {formatRegionCost(simResult.costRange.max, region)}</div></div>
                <div className="bg-white rounded-2xl border border-black/6 p-6 text-center shadow-soft-sm"><div className="text-xs text-text-muted mb-2">Timeline</div><div className="text-2xl font-display font-bold text-accent-cyan">{simResult.timeline.weeksMin}–{simResult.timeline.weeksMax} weeks</div></div>
                <div className="bg-white rounded-2xl border border-black/6 p-6 text-center shadow-soft-sm"><div className="text-xs text-text-muted mb-2">Monthly Burn</div><div className="text-2xl font-display font-bold text-accent-orange">{formatRegionCost(simResult.maintenance.monthly, region)}</div></div>
            </div>
        </div>
    );
}

function SliderControl({ label, value, max, labels, onChange, display }) {
    return (
        <div>
            <div className="flex justify-between mb-2"><span className="text-sm font-medium text-text-primary">{label}</span><span className="text-sm text-accent-cyan capitalize">{display}</span></div>
            <input type="range" min="0" max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full" />
            <div className="flex justify-between text-xs text-text-muted mt-1">{labels.map(l => <span key={l}>{l}</span>)}</div>
        </div>
    );
}

// 📋 EXECUTION TAB
function ExecutionTab({ plan, costResult }) {
    return (
        <div className="space-y-4 max-w-3xl">
            <div className="bg-white rounded-2xl border border-black/6 p-6 mb-2 shadow-soft-sm">
                <h3 className="font-display font-semibold text-lg mb-1 text-text-primary">📋 Sprint Roadmap</h3>
                <p className="text-sm text-text-muted">A phased approach — copy this into Notion or Jira</p>
            </div>
            {plan.map((phase, pi) => (
                <div key={pi} className="bg-white rounded-2xl border border-black/6 p-6 hover-lift shadow-soft-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="font-display font-semibold flex items-center gap-2 text-text-primary">
                            <span className="text-lg">{phase.emoji}</span> {phase.name}
                        </h4>
                        <span className="text-xs text-text-muted px-3 py-1 bg-bg-secondary rounded-full">{phase.duration}</span>
                    </div>
                    <div className="space-y-2">
                        {phase.tasks.map((task, ti) => (
                            <div key={ti} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-bg-secondary transition-colors border border-black/4">
                                <span className="w-5 h-5 rounded border border-black/15 flex items-center justify-center text-xs text-text-muted">{ti + 1}</span>
                                <span className="flex-1 text-sm text-text-primary">{task.name}</span>
                                <span className="text-xs text-text-muted bg-bg-secondary px-2 py-0.5 rounded">{task.hours}h</span>
                                <div className="flex gap-0.5">{[1, 2, 3, 4, 5].map(d => <div key={d} className={`w-1 h-2 rounded-sm ${d <= task.difficulty ? 'bg-black' : 'bg-gray-200'}`} />)}</div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

// 📈 INVESTOR TAB
function InvestorTab({ costResult, dnaScore, idea, failureRisk, region }) {
    return (
        <div className="space-y-6 max-w-3xl">
            <div className="bg-white rounded-2xl border border-black/6 p-8 shadow-soft-sm">
                <div className="text-center mb-6">
                    <h3 className="font-display text-2xl font-bold mb-2 text-text-primary">📈 Investor-Ready Summary</h3>
                    <p className="text-sm text-text-muted">If you pitch this today: MVP needs {formatRegionCost(costResult.costRange.min, region)}, break-even possible in ~3 months, risk is manageable.</p>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-bg-secondary rounded-xl p-4 text-center"><div className="text-xs text-text-muted mb-1">MVP Investment</div><div className="text-xl font-display font-bold text-gradient">{formatRegionCost(costResult.costRange.min, region)}</div></div>
                    <div className="bg-bg-secondary rounded-xl p-4 text-center"><div className="text-xs text-text-muted mb-1">Full Product</div><div className="text-xl font-display font-bold text-accent-cyan">{formatRegionCost(costResult.costRange.max, region)}</div></div>
                    <div className="bg-bg-secondary rounded-xl p-4 text-center"><div className="text-xs text-text-muted mb-1">Time to Launch</div><div className="text-xl font-display font-bold text-accent-green">{costResult.timeline.weeksMin} weeks</div></div>
                    <div className="bg-bg-secondary rounded-xl p-4 text-center"><div className="text-xs text-text-muted mb-1">Failure Risk</div><div className="text-xl font-display font-bold" style={{ color: failureRisk?.level === 'high' ? '#d04444' : failureRisk?.level === 'medium' ? '#d4820a' : '#1a8a5e' }}>{failureRisk?.score || 0}/100</div></div>
                </div>
                <div className="bg-bg-secondary rounded-xl p-6 mb-6">
                    <h4 className="font-semibold mb-4 text-text-primary">🏃 Runway Analysis</h4>
                    <div className="space-y-3">
                        {[500000, 1000000, 2500000, 5000000].map(f => {
                            const months = Math.round(f / (costResult.maintenance.monthly + 50000));
                            return (<div key={f} className="flex items-center justify-between"><span className="text-sm text-text-secondary">With {formatRegionCost(f, region)} funding</span><span className="text-sm font-semibold text-text-primary">~{months} months runway</span></div>);
                        })}
                        <p className="text-xs text-text-muted">With ₹5L you get ~{Math.round(500000 / (costResult.maintenance.monthly + 50000))} months runway — only if you keep the team small and MVP-focused.</p>
                    </div>
                </div>
                <div className="bg-bg-secondary rounded-xl p-6">
                    <h4 className="font-semibold mb-4 text-text-primary">🗺️ Tech Roadmap for Pitch</h4>
                    <div className="space-y-4">
                        {[
                            { m: 'M1', title: 'Month 1-2: Build core only', desc: 'Ship the core workflow, NO AI yet. Get paying users first.', c: '#1a8a5e' },
                            { m: 'M3', title: 'Month 3-4: Add analytics', desc: 'Instrument usage, tighten onboarding, run pricing tests.', c: '#00857a' },
                            { m: 'M5', title: 'Month 5-6: Scale', desc: 'Layer AI, marketing, and infra once you have traction.', c: '#3b6ec9' }
                        ].map(({ m, title, desc, c }) => (
                            <div key={m} className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm" style={{ background: `${c}15`, color: c }}>{m}</div>
                                <div><div className="font-semibold text-sm text-text-primary">{title}</div><div className="text-xs text-text-muted">{desc}</div></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function getTemplateEmoji(id) {
    const e = { saas: '☁️', marketplace: '🏪', ai_tool: '🤖', social: '💬', ecommerce: '🛒', edtech: '📚', fintech: '💳', health: '❤️' };
    return e[id] || '📦';
}

export default function AnalyzePage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center text-slate-900"><div className="w-8 h-8 border-2 border-black/10 border-t-black rounded-full animate-spin" /></div>}>
            <AnalyzeContent />
        </Suspense>
    );
}
