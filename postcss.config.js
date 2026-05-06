import breakpoints from "./app/javascript/tokens/breakpoints.js"
import responsive from "./postcss-responsive.js"

export default {
  plugins: [responsive(breakpoints)],
}
