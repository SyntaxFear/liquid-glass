import hooks from 'eslint-plugin-react-hooks'
import parser from '@typescript-eslint/parser'
export default [{ files: ['**/*.ts', '**/*.tsx'], languageOptions: { parser, parserOptions: { ecmaFeatures: { jsx: true } } }, linterOptions: { reportUnusedDisableDirectives: false }, plugins: { 'react-hooks': hooks }, rules: { 'react-hooks/rules-of-hooks': 'error' } }]
