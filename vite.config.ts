import { defineConfig, type AliasOptions } from "vite"
import { resolve } from "path"
import RubyPlugin from "vite-plugin-ruby"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [RubyPlugin(), react()],
  resolve: {
    alias: {
      stylesheets: resolve(__dirname, "app/javascript/stylesheets"),
    } as AliasOptions,
  },
})
