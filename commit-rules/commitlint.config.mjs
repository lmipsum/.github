// The lmipsum commit rules: Conventional Commits as @commitlint/config-conventional
// checks them, without a scope, with an issue reference and no co-author in
// every commit. Dependabot cannot reference an issue, so its commits are left out.
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "scope-empty": [2, "always"],
    "references-empty": [2, "never"],
    "trailer-exists": [2, "never", "Co-authored-by:"],
  },
  ignores: [(message) => /^Signed-off-by: dependabot\[bot\]/m.test(message)],
};
