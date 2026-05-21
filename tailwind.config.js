/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",],
    theme: {
        screens: {
            lg: '1920px',
            md: '1440px',
            sm: '1024px',
            mb: '650px'
        },
        extend: {
            animation: {
                "slide-down": "slide-down 0.8s",
                "fade-in": "fade-in 0.8s",
                "open-mobile-menu": "slide-left 0.8s",
            },
            keyframes: {
                right: {
                    '0%, 100%': {transform: 'translateX(-25%)'},
                    '50%': {transform: 'none'}
                },
                "slide-down": {
                    "0%": {
                        opacity: "0",
                        transform: "translateY(-50px)",
                    },
                    "100%": {
                        opacity: "1",
                        transform: "translateY(0)",
                    },
                },"slide-left": {
                    "0%": {

                        transform: "translateX(300px)",
                    },
                    "100%": {

                        transform: "translateY(0)",
                    },
                },
                "fade-in": {
                    "0%": {
                        opacity: "0",
                    },
                    "100%": {
                        opacity: "1",
                    },
                },
            },
            backgroundImage: {
                'maimTop': "./src/assets/top-min.jpg"
            },
            colors: {
                black: "#000000",
                white: "#FFFFFF",
                stone950: "#0F0F0F",
                stone: "#1E1E1E",
                zinc: "#484848",
                neutral100: "#F6F6F6",
                neutral500: "#7B7B7B",
                rose: "#FF1744"
            }
        },
    },
    plugins: [
        require('tailwindcss-animated')
    ],
}

