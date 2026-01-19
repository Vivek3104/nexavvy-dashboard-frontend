/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,jsx}',
        './src/components/**/*.{js,jsx}',
        './src/app/**/*.{js,jsx}',
    ],
    theme: {
        extend: {
            colors: {
                nexavvy: {
                    cyan: '#00BCD4',
                    'cyan-light': '#17D4D4',
                    green: '#4CAF50',
                    'green-light': '#5FD068',
                    dark: '#0a0a0a',
                    'dark-secondary': '#1a1a1a',
                    'dark-tertiary': '#0f1419',
                    'dark-card': '#1e2530',
                },
            },
            backgroundImage: {
                'gradient-nexavvy': 'linear-gradient(135deg, #00BCD4 0%, #4CAF50 100%)',
                'gradient-nexavvy-hover': 'linear-gradient(135deg, #17D4D4 0%, #5FD068 100%)',
                'gradient-dark': 'linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%)',
            },
            animation: {
                'fade-in': 'fadeIn 0.3s ease-in-out',
                'slide-up': 'slideUp 0.3s ease-out',
                'slide-down': 'slideDown 0.3s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(10px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideDown: {
                    '0%': { transform: 'translateY(-10px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
            },
        },
    },
    plugins: [],
}
