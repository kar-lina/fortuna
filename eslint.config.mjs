// @ts-check
import { createConfigForNuxt } from '@nuxt/eslint-config';

export default createConfigForNuxt({
    linterOptions: {
        reportUnusedDisableDirectives: false,
    },
    rules: {
        complexity: ['warn', { max: 10 }],
        'no-alert': 'off',
        'no-console': 'off',
        'no-debugger': 'warn',
        'no-empty-function': 'error',
        'no-eval': 'error',
        'no-implied-eval': 'error',
        'no-labels': 'error',
        'no-loss-of-precision': 'error',
        'no-new': 'error',
        'no-new-func': 'error',
        'no-new-wrappers': 'error',
        'no-promise-executor-return': 'error',
        'no-return-await': 'error',
        'no-self-compare': 'error',
        'no-undef-init': 'error',
        'no-unused-expressions': 'off',
        'no-unused-vars': 'off',
        '@typescript-eslint/no-unused-expressions': ['error', { allowTernary: true }],
        '@typescript-eslint/no-unused-vars': [
            'error',
            {
                argsIgnorePattern: '^_',
                ignoreRestSiblings: true,
            },
        ],
        'vue/multi-word-component-names': 'off',
        'vue/no-v-html': 'off',
        'vue/require-explicit-emits': 'off',
    },
    ignores: [
        'node_modules/**',
        '.nuxt/**',
        '.output/**',
        'dist/**',
        'coverage/**',
    ],
});
