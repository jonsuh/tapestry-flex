import breakpoints from "./app/javascript/tokens/breakpoints.ts"
import responsive from "./postcss-responsive.js"

export default {
  plugins: [responsive(breakpoints)],
}
