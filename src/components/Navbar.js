'use client';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-soft-sm' : 'bg-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <a href="/" className="flex items-center gap-2.5 group">
                    <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
                        <span className="text-white font-bold text-sm tracking-tight">C$</span>
                    </div>
                    <span className="font-display font-bold text-lg text-slate-900">CostMyStartup</span>
                </a>

                {/* Nav Links — minimal like the reference */}
                <div className="hidden md:flex items-center gap-1">
                    <a href="/solutions" className="px-4 py-1.5 rounded-full text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-black/5 transition-all">
                        Solutions
                    </a>
                    <a href="/features" className="px-4 py-1.5 rounded-full text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-black/5 transition-all">
                        Features
                    </a>
                    <a href="/gallery" className="px-4 py-1.5 rounded-full text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-black/5 transition-all">
                        Explore
                    </a>
                    <a href="/analyze#saved-ideas" className="px-4 py-1.5 rounded-full text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-black/5 transition-all">
                        Saved
                    </a>
                </div>

                {/* CTA */}
                <a
                    href="/analyze"
                    className="px-5 py-2 rounded-full bg-black text-white text-sm font-semibold transition-all duration-300 hover:shadow-soft-md"
                >
                    Analyze Idea →
                </a>
            </div>
        </nav>
    );
}
