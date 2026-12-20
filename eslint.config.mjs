import tseslint from 'typescript-eslint';

export default [
    ...tseslint.configs.recommended,
    {
        files: ['**/*.ts'],
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            '@typescript-eslint/no-floating-promises': 'error',
        },
    },
    { ignores: ['node_modules/', 'playwright-report/', 'test-results/','.gitbub/'] },
];