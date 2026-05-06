import clsx from "clsx"
import type { HTMLAttributes } from "react"
import type { Breakpoint } from "../tokens/breakpoints"

interface DirectionProps {
  direction?: "row" | "column" | "row-reverse" | "column-reverse"
}

interface WrapProps {
  wrap?: "nowrap" | "wrap" | "wrap-reverse"
}

interface AlignProps {
  align?: "stretch" | "start" | "center" | "end" | "baseline"
}

interface JustifyProps {
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly"
}

interface GapProps {
  gap?: 0 | 1 | 2 | 3 | 4
}

interface BaseFlexDataProps extends DirectionProps, WrapProps, AlignProps, JustifyProps, GapProps {}

interface FlexDataProps extends HTMLAttributes<HTMLDivElement>, BaseFlexDataProps {
  responsive?: Partial<Record<Breakpoint, BaseFlexDataProps>>
}

export default function FlexData({
  direction,
  wrap,
  align,
  justify,
  gap,
  responsive,
  className,
  children,
  ...rest
}: FlexDataProps) {
  const sm = responsive?.sm
  const md = responsive?.md
  const lg = responsive?.lg

  return (
    <div
      {...rest}
      className={clsx("flex", className)}
      data-direction={direction}
      data-wrap={wrap}
      data-align={align}
      data-justify={justify}
      data-gap={gap !== undefined ? String(gap) : undefined}
      data-direction-sm={sm?.direction}
      data-wrap-sm={sm?.wrap}
      data-align-sm={sm?.align}
      data-justify-sm={sm?.justify}
      data-gap-sm={sm?.gap !== undefined ? String(sm.gap) : undefined}
      data-direction-md={md?.direction}
      data-wrap-md={md?.wrap}
      data-align-md={md?.align}
      data-justify-md={md?.justify}
      data-gap-md={md?.gap !== undefined ? String(md.gap) : undefined}
      data-direction-lg={lg?.direction}
      data-wrap-lg={lg?.wrap}
      data-align-lg={lg?.align}
      data-justify-lg={lg?.justify}
      data-gap-lg={lg?.gap !== undefined ? String(lg.gap) : undefined}
    >
      {children}
    </div>
  )
}
