import clsx from "clsx"
import type { HTMLAttributes } from "react"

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

interface FlexDataProps
  extends
    HTMLAttributes<HTMLDivElement>,
    DirectionProps,
    WrapProps,
    AlignProps,
    JustifyProps,
    GapProps {}

export default function FlexData({
  direction,
  wrap,
  align,
  justify,
  gap,
  className,
  children,
  ...rest
}: FlexDataProps) {
  return (
    <div
      {...rest}
      className={clsx("flex", className)}
      data-direction={direction}
      data-wrap={wrap}
      data-align={align}
      data-justify={justify}
      data-gap={gap !== undefined ? String(gap) : undefined}
    >
      {children}
    </div>
  )
}
