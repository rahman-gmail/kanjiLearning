module.exports = {
    content: ["./src/**/*.{html,js,jsx,ts,tsx}"], // Adjust paths as needed

    important: "#root", // Avoids specificity conflicts
    corePlugins: {
        preflight: false, // Disable Tailwind's reset (MUI has its own)
    },
    theme: {
        extend: {},
    },
    plugins: [],
    safelist: [{ pattern: /grid-cols-\d+/ }],
    plugins: {
        tailwindcss: {},
    },
};
