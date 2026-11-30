module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Disable the subject-case rule entirely
    'subject-case': [0],
  },
}
