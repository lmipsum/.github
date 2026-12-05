// The lmipsum commit rules: Conventional Commits as @commitlint/config-conventional
// checks them, without a scope and with an issue reference in every commit.
// Dependabot's commits, which cannot reference an issue, are left out by their
// author in CI; the owner's identity and AI traces are checked there too
// (.github/workflows/commit-rules.yml).
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "scope-empty": [2, "always"],
    "references-empty": [2, "never"],
  },
};
