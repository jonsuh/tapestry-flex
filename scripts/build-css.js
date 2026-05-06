import { writeFileSync, mkdirSync, readdirSync } from "fs"
import { dirname, basename, extname, join, resolve } from "path"
import { fileURLToPath } from "url"
import postcss from "postcss"
import * as sass from "sass"
import responsive from "../postcss-responsive.js"
import breakpoints from "../app/javascript/tokens/breakpoints.ts"

const EXCLUDE = new Set(["application.scss"])

export async function buildCss(input) {
  const inputPath = resolve(input)
  const distDir = join(dirname(inputPath), "dist")
  const outputPath = join(distDir, basename(inputPath, extname(inputPath)) + ".css")
  mkdirSync(distDir, { recursive: true })

  const compiled = sass.compile(inputPath)
  const result = await postcss([responsive(breakpoints)]).process(compiled.css, {
    from: inputPath,
    to: outputPath,
  })

  writeFileSync(outputPath, result.css.trimEnd() + "\n")
  return outputPath
}

// CLI usage
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const inputs = process.argv.slice(2)

  if (inputs.length === 0) {
    const stylesheetsDir = resolve("app/javascript/stylesheets")
    const files = readdirSync(stylesheetsDir).filter((f) => f.endsWith(".scss") && !EXCLUDE.has(f))
    inputs.push(...files.map((f) => join(stylesheetsDir, f)))
  }

  await Promise.all(
    inputs.map((input) => buildCss(input).then((outputPath) => console.log(`→ ${outputPath}`))),
  )
}
