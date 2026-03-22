import './globals.css';

export const metadata = {
    title: 'CostMyStartup — AI Startup Cost Intelligence Platform',
    description: 'Tell us your startup idea and we\'ll tell you exactly what to build, the cost, team, roadmap, and how to reduce cost. The smartest way for founders to plan their MVP.',
    keywords: 'startup cost calculator, MVP cost, startup budget, AI cost estimation, startup planning, development cost',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="bg-white text-slate-900 min-h-screen antialiased">
                {children}
            </body>
        </html>
    );
}
