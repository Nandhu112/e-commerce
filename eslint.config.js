import pluginJs from '@eslint/js';
import prettierConfig from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import';
import prettierPlugin from 'eslint-plugin-prettier';
import globals from 'globals';

export default [
    { languageOptions: { globals: globals.node } },
    pluginJs.configs.recommended,
    prettierConfig, //  Disables formatting rules from ESLint that conflict with Prettier
    {
        plugins: { import: importPlugin, prettier: prettierPlugin },
        rules: {
            //  Formatting is handled by Prettier
            'prettier/prettier': ['error'], //  Make Prettier formatting rules enforceable as ESLint errors

            //  Enforce strict equality (===) over loose equality (==)
            eqeqeq: ['error', 'always'],

            //  Require curly braces for all control structures
            curly: ['error', 'all'],

            //  Require semicolons at the end of statements
            semi: ['error', 'always'],

            //  Use single quotes for strings
            quotes: ['error', 'single', { avoidEscape: true }],

            //  Require trailing commas in objects, arrays, etc.
            'comma-dangle': ['error', 'always-multiline'],

            //  Enforce spacing inside object curly braces
            'object-curly-spacing': ['error', 'always'],

            //  Require space before and after `=>` in arrow functions
            'arrow-spacing': ['error', { before: true, after: true }],

            //  Prefer `const` for variables that are not reassigned
            'prefer-const': ['error'],

            //  Warn when a line exceeds 100 characters
            'max-len': [
                'warn',
                {
                    code: 100,
                    ignoreStrings: true,
                    ignoreTemplateLiterals: true,
                },
            ],

            //  Warn when using console.log
            'no-console': 'warn',

            //  Enforce import order for better readability
            'import/order': [
                'error',
                {
                    groups: ['builtin', 'external', 'internal'],
                    'newlines-between': 'always',
                    alphabetize: { order: 'asc', caseInsensitive: true },
                },
            ],
        },
    },
];
