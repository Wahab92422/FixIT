module.exports = {
  root: true,
  extends: '@react-native',
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },
  rules: {
    'react-native/no-inline-styles': 'warn',
  },
};
