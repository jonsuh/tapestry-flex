import { defineConfig, type AliasOptions, type Plugin } from "vite"
import { resolve } from "path"
import RubyPlugin from "vite-plugin-ruby"
import react from "@vitejs/plugin-react"
import { buildCss } from "./scripts/build-css.js"

function buildCssPlugin(): Plugin {
  return {
    name: "build-css",
    async buildStart() {
      await buildCss("app/javascript/stylesheets/flex.scss")
    },
    async watchChange(id) {
      const EXCLUDE = new Set(["application.scss"])
      if (
        id.includes("app/javascript/stylesheets/") &&
        id.endsWith(".scss") &&
        !EXCLUDE.has(id.split("/").pop()!)
      ) {
        await buildCss(id)
      }
    },
  }
}

export default defineConfig({
  plugins: [RubyPlugin(), react(), buildCssPlugin()],
  resolve: {
    alias: {
      "@stylesheets": resolve(__dirname, "app/javascript/stylesheets"),
      "@components": resolve(__dirname, "app/javascript/components"),
      "@utils": resolve(__dirname, "app/javascript/utils"),
    } as AliasOptions,
  },
})
