/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    primary: '#ffffff',
                    secondary: '#f8fafc',
                    tertiary: '#e2e8f0',
                    card: '#ffffff',
                    'card-hover': '#f1f5f9',
                },
                accent: {
                    primary: '#ffffff',
                    secondary: '#cbd5e1',
                    cyan: '#22D3EE',
                    pink: '#EC4899',
                    orange: '#F59E0B',
                    green: '#10B981',
                    red: '#ef4444',
                    blue: '#3b82f6',
                },
                text: {
                    primary: '#0f172a',
                    secondary: '#334155',
                    muted: '#64748b',
                },
                border: {
                    subtle: 'rgba(255, 255, 255, 0.08)',
                    active: 'rgba(255, 255, 255, 0.2)',
                },
            },
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', '"Sora"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
                display: ['"Sora"', '"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'soft-sm': '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
                'soft-md': '0 4px 16px rgba(0,0,0,0.08)',
                'soft-lg': '0 8px 30px rgba(0,0,0,0.10)',
                'card': '0 2px 12px rgba(0,0,0,0.06)',
                'card-hover': '0 8px 30px rgba(0,0,0,0.12)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'slide-up': 'slide-up 0.6s ease-out',
                'fade-in': 'fade-in 0.5s ease-out',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                'slide-up': {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                'fade-in': {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
            },
        },
    },
    plugins: [],
};
