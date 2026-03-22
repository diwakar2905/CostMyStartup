import Navbar from '../../components/Navbar';
import { templates } from '../../lib/data/templates';

export default function SolutionsPage() {
    return (
        <div className="min-h-screen bg-white text-slate-900">
            <Navbar />

            <main className="max-w-6xl mx-auto px-6 pt-28 pb-16 md:pt-32 md:pb-24 space-y-12">
                <header className="text-center space-y-4">
                    <p className="inline-flex px-4 py-2 rounded-full border border-slate-200 text-sm font-semibold">Solution Playbooks</p>
                    <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight">Pick your product type, we show the build</h1>
                    <p className="text-slate-600 max-w-3xl mx-auto text-base">Each playbook comes with a curated feature set, example benchmarks, and cost signals. Start from a template and trim ruthlessly.</p>
                    <div className="flex justify-center gap-3 flex-wrap">
                        <a href="/analyze" className="px-6 py-3 rounded-full bg-black text-white font-semibold shadow-soft-md">Analyze my idea</a>
                        <a href="/" className="px-6 py-3 rounded-full border border-slate-200 text-slate-900 font-semibold hover:bg-black/5 transition">Back to home</a>
                    </div>
                </header>

                <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {templates.map((tpl) => (
                        <div key={tpl.id} className="rounded-2xl border border-slate-200 bg-white shadow-soft-sm p-5 flex flex-col gap-3">
                            <div className="flex items-center gap-3">
                                <span className="h-10 w-10 rounded-xl" style={{ background: tpl.color }} />
                                <div>
                                    <h3 className="font-display text-xl font-semibold">{tpl.name}</h3>
                                    <p className="text-xs uppercase tracking-wide text-slate-500">Examples: {tpl.examples}</p>
                                </div>
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed">{tpl.description}</p>
                            <div className="flex flex-wrap gap-2 text-xs">
                                {tpl.features.slice(0, 6).map((feat) => (
                                    <span key={feat} className="px-3 py-1 rounded-full bg-slate-100 text-slate-700">{feat.replace(/_/g, ' ')}</span>
                                ))}
                                {tpl.features.length > 6 && (
                                    <span className="px-3 py-1 rounded-full bg-black text-white">+{tpl.features.length - 6} more</span>
                                )}
                            </div>
                            <div className="flex items-center justify-between pt-1">
                                <a href={`/analyze?template=${tpl.id}`} className="text-sm font-semibold text-slate-900 hover:underline">Use this template</a>
                                <span className="text-xs text-slate-500">Total features: {tpl.features.length}</span>
                            </div>
                        </div>
                    ))}
                </section>
            </main>
        </div>
    );
}
