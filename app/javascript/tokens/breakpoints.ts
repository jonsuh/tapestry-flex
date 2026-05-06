const breakpoints = {
  sm: "600px",
  md: "720px",
  lg: "960px",
} as const

export default breakpoints
export type Breakpoint = keyof typeof breakpoints
