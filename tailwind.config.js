/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./pages/**/*.{js,ts,jsx,tsx}",
        "./*.{js,ts,jsx,tsx}"
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                brand: {
                    black: '#000000', // Update with actual brand colors if known, otherwise these are placeholders based on usage
                    teal: '#20c997',
                    gold: '#ffd700',
                    surface: '#1a1a1a',
                    card: '#2d2d2d'
                }
            },
            fontFamily: {
                manrope: ['Manrope', 'sans-serif'],
                mont: ['Montserrat', 'sans-serif'],
                hand: ['Caveat', 'cursive']
            }
        },
    },
    plugins: [],
}
