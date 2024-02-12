module.exports = {
    env: {
        browser: true,
        node: true,
        commonjs: true,
        es2021: true,
    },
    extends: [
        'eslint:recommended',
        'plugin:playwright/playwright-test',
        'prettier',
    ],
    plugins: ['prettier'],

    overrides: [],
    parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
    },
    rules: {
        quotes: ['error', 'single'],
        semi: ['error', 'always'],
        'no-unused-vars': 'error',
        'no-console': 'warn',
        'prefer-arrow-callback': 'error',
        'prettier/prettier': ['error'],
        'sort-imports': [
            'error',
            {
                ignoreDeclarationSort: true,
            },
        ],
    },
};
