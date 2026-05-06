import eslint from "@eslint/js"
import reactHooks from "eslint-plugin-react-hooks"
import prettier from "eslint-config-prettier"
import tseslint from "typescript-eslint"
import { defineConfig } from "eslint/config"
import globals from "globals"

export default defineConfig(
  { ignores: ["node_modules"] },
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    plugins: {
      "react-hooks": reactHooks,
    },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { varsIgnorePattern: "^_", argsIgnorePattern: "^_" },
      ],
      "no-console": "warn",
      "prefer-const": "error",
    },
  },
  {
    files: ["scripts/**/*.js", "*.js"],
    languageOptions: {
      globals: globals.node,
    },
  },
  prettier,
)
