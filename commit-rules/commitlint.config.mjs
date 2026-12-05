// The lmipsum commit rules: Conventional Commits as @commitlint/config-conventional
// checks them, without a scope, with an issue reference and no co-author in
// every commit. Dependabot's commits, which cannot reference an issue, are left
// out by their author in CI (.github/workflows/commit-rules.yml).
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "scope-empty": [2, "always"],
    "references-empty": [2, "never"],
    "trailer-exists": [2, "never", "Co-authored-by:"],
  },
};
