import js from "@eslint/js";
import ts from "typescript-eslint";
import globals from "globals";

export default ts.config(
  { ignores: ["dist", "playwright-report", "test-results"] },
  js.configs.recommended,
  ...ts.configs.strict,
  {
    languageOptions: { globals: globals.browser },
    rules: {
      // DOM lookups of elements that index.html guarantees read better with `!`.
      "@typescript-eslint/no-non-null-assertion": "off",
      // Scenes and panels optionally return a cleanup: `Cleanup | void` says exactly that.
      "@typescript-eslint/no-invalid-void-type": "off",
    },
  },
);
