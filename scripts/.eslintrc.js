module.exports = {
  env: {
    node: true,
    es6: true
  },
  extends: [
    'eslint:recommended'
  ],
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module'
  },
  rules: {
    // Node.js specific rules
    'no-console': 'off',
    'no-process-exit': 'off'
  }
};
