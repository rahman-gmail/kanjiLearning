// import js from "@eslint/js";
// import globals from "globals";
// import reactHooks from "eslint-plugin-react-hooks";
// import reactRefresh from "eslint-plugin-react-refresh";
// import tseslint from "typescript-eslint";

// export default tseslint.config(
//     { ignores: ["dist"] },
//     {
//         extends: [js.configs.recommended, ...tseslint.configs.recommended],
//         files: ["**/*.{ts,tsx}"],
//         languageOptions: {
//             ecmaVersion: 2020,
//             globals: globals.browser,
//         },
//         plugins: {
//             "react-hooks": reactHooks,
//             "react-refresh": reactRefresh,
//         },
//         rules: {
//             ...reactHooks.configs.recommended.rules,
//             "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
//         },
//     }
// );

import js from "@eslint/js";
import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import reactPlugin from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";

export default [
    // Base JS recommendations
    js.configs.recommended,

    // TypeScript support
    {
        files: ["**/*.ts", "**/*.tsx"],
        languageOptions: {
            parser: tsParser,
            parserOptions: {
                ecmaFeatures: { jsx: true },
                project: "./tsconfig.json",
            },
        },
        plugins: {
            "@typescript-eslint": tsPlugin,
        },
        rules: {
            ...tsPlugin.configs.recommended.rules,
            "@typescript-eslint/no-explicit-any": "warn",
        },
    },

    // React specific rules
    {
        files: ["**/*.tsx", "**/*.jsx"],
        plugins: {
            react: reactPlugin,
            "react-hooks": reactHooks,
            "jsx-a11y": jsxA11y,
        },
        settings: {
            react: {
                version: "detect",
            },
        },
        languageOptions: {
            globals: {
                React: "readonly",
                JSX: "readonly",
            },
        },
        rules: {
            ...reactPlugin.configs.recommended.rules,
            ...reactHooks.configs.recommended.rules,
            ...jsxA11y.configs.recommended.rules,
            "react/react-in-jsx-scope": "off", // Not needed with React 17+
            "react/jsx-uses-react": "off", // Not needed with React 17+
            "react/jsx-key": "error",
            "react-hooks/rules-of-hooks": "error",
            "react-hooks/exhaustive-deps": "warn",
        },
    },

    // Project-wide rules
    {
        rules: {
            "no-console": "warn",
            "no-unused-vars": "warn",
        },
    },
];
