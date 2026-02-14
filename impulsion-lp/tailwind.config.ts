import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        container: {
            center: true,
            padding: {
                DEFAULT: "1rem", // 16px - mobile
                sm: "2rem",
                md: "2.5rem", // 40px - tablet/web
                lg: "4rem",
                xl: "5rem",
                "2xl": "6rem",
            },
            screens: {
                "2xl": "1400px", // max-wide
            },
        },
        screens: {
            sm: "640px",
            md: "768px",
            lg: "1024px",
            xl: "1280px",
            "2xl": "1440px",
        },
        extend: {
            colors: {
                "bg-0": "var(--bg-0)",
                "bg-1": "var(--bg-1)",
                "bg-2": "var(--bg-2)",
                primary: {
                    DEFAULT: "var(--primary)",
                    hover: "var(--primary-hover)",
                    soft: "var(--primary-soft)",
                },
                text: {
                    1: "var(--text-1)",
                    2: "var(--text-2)",
                    3: "var(--text-3)",
                },
                border: {
                    1: "var(--border-1)",
                    brand: "var(--border-brand)",
                },
            },
            fontFamily: {
                heading: ["var(--font-space)", "sans-serif"],
                display: ["var(--font-space)", "sans-serif"],
                body: ["var(--font-body)", "sans-serif"],
            },
            backgroundImage: {
                "grad-hero": "var(--grad-hero)",
            },
            boxShadow: {
                soft: "var(--shadow-soft)",
                "glow-primary": "var(--glow-primary)",
                "glow-soft": "var(--glow-soft)",
            },
            borderRadius: {
                sm: "var(--r-sm)",
                md: "var(--r-md)",
                lg: "var(--r-lg)",
                xl: "var(--r-xl)",
            },
            spacing: {
                18: "4.5rem",
                22: "5.5rem",
                30: "7.5rem",
            }
        },
    },
    plugins: [],
};

export default config;
