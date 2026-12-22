import github from 'eslint-plugin-github'
import tseslint from 'typescript-eslint'

export default tseslint.config(
    {ignores: ['dist/', 'build/', 'node_modules/', 'test/', 'examples/', '*.config.js']},
    github.getFlatConfigs().browser,
    github.getFlatConfigs().recommended,
    ...github.getFlatConfigs().typescript,
    {
        files: ['src/**/*.ts'],
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {project: './tsconfig.json'}
        },
        rules: {
            'no-console': ['error', {allow: ['error']}],
            'import/no-unresolved': 'off'
        }
    }
)
