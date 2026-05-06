import { defineConfig, type AliasOptions } from "vite"
import { resolve } from "path"
import RubyPlugin from "vite-plugin-ruby"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [RubyPlugin(), react()],
  resolve: {
    alias: {
      "@stylesheets": resolve(__dirname, "app/javascript/stylesheets"),
      "@components": resolve(__dirname, "app/javascript/components"),
      "@utils": resolve(__dirname, "app/javascript/utils"),
    } as AliasOptions,
  },
})
