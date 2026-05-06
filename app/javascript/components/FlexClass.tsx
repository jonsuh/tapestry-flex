import { clsx } from "clsx"
import type { HTMLAttributes } from "react"
import type { Breakpoint } from "../tokens/breakpoints"

const FLEX_DIRECTION_CLASSES = {
  row: {
    default: "flex-direction--row",
    sm: "flex-direction--row@sm",
    md: "flex-direction--row@md",
    lg: "flex-direction--row@lg",
  },
  column: {
    default: "flex-direction--column",
    sm: "flex-direction--column@sm",
    md: "flex-direction--column@md",
    lg: "flex-direction--column@lg",
  },
  "row-reverse": {
    default: "flex-direction--row-reverse",
    sm: "flex-direction--row-reverse@sm",
    md: "flex-direction--row-reverse@md",
    lg: "flex-direction--row-reverse@lg",
  },
  "column-reverse": {
    default: "flex-direction--column-reverse",
    sm: "flex-direction--column-reverse@sm",
    md: "flex-direction--column-reverse@md",
    lg: "flex-direction--column-reverse@lg",
  },
} as const

const ALIGN_ITEMS_CLASSES = {
  stretch: {
    default: "flex-align--stretch",
    sm: "flex-align--stretch@sm",
    md: "flex-align--stretch@md",
    lg: "flex-align--stretch@lg",
  },
  start: {
    default: "flex-align--start",
    sm: "flex-align--start@sm",
    md: "flex-align--start@md",
    lg: "flex-align--start@lg",
  },
  center: {
    default: "flex-align--center",
    sm: "flex-align--center@sm",
    md: "flex-align--center@md",
    lg: "flex-align--center@lg",
  },
  end: {
    default: "flex-align--end",
    sm: "flex-align--end@sm",
    md: "flex-align--end@md",
    lg: "flex-align--end@lg",
  },
  baseline: {
    default: "flex-align--baseline",
    sm: "flex-align--baseline@sm",
    md: "flex-align--baseline@md",
    lg: "flex-align--baseline@lg",
  },
} as const

const JUSTIFY_CONTENT_CLASSES = {
  start: {
    default: "flex-justify--start",
    sm: "flex-justify--start@sm",
    md: "flex-justify--start@md",
    lg: "flex-justify--start@lg",
  },
  center: {
    default: "flex-justify--center",
    sm: "flex-justify--center@sm",
    md: "flex-justify--center@md",
    lg: "flex-justify--center@lg",
  },
  end: {
    default: "flex-justify--end",
    sm: "flex-justify--end@sm",
    md: "flex-justify--end@md",
    lg: "flex-justify--end@lg",
  },
  between: {
    default: "flex-justify--between",
    sm: "flex-justify--between@sm",
    md: "flex-justify--between@md",
    lg: "flex-justify--between@lg",
  },
  around: {
    default: "flex-justify--around",
    sm: "flex-justify--around@sm",
    md: "flex-justify--around@md",
    lg: "flex-justify--around@lg",
  },
  evenly: {
    default: "flex-justify--evenly",
    sm: "flex-justify--evenly@sm",
    md: "flex-justify--evenly@md",
    lg: "flex-justify--evenly@lg",
  },
} as const

const GAP_CLASSES = {
  0: { default: "flex-gap--0", sm: "flex-gap--0@sm", md: "flex-gap--0@md", lg: "flex-gap--0@lg" },
  1: { default: "flex-gap--1", sm: "flex-gap--1@sm", md: "flex-gap--1@md", lg: "flex-gap--1@lg" },
  2: { default: "flex-gap--2", sm: "flex-gap--2@sm", md: "flex-gap--2@md", lg: "flex-gap--2@lg" },
  3: { default: "flex-gap--3", sm: "flex-gap--3@sm", md: "flex-gap--3@md", lg: "flex-gap--3@lg" },
  4: { default: "flex-gap--4", sm: "flex-gap--4@sm", md: "flex-gap--4@md", lg: "flex-gap--4@lg" },
} as const

type Direction = keyof typeof FLEX_DIRECTION_CLASSES
type Align = keyof typeof ALIGN_ITEMS_CLASSES
type Justify = keyof typeof JUSTIFY_CONTENT_CLASSES
type Gap = keyof typeof GAP_CLASSES

interface BaseFlexClassProps {
  direction?: Direction
  align?: Align
  justify?: Justify
  gap?: Gap
}

interface FlexClassProps extends HTMLAttributes<HTMLDivElement>, BaseFlexClassProps {
  responsive?: Partial<Record<Breakpoint, BaseFlexClassProps>>
}

export default function FlexClass({
  direction,
  align,
  justify,
  gap,
  responsive,
  className,
  children,
  ...rest
}: FlexClassProps) {
  const sm = responsive?.sm
  const md = responsive?.md
  const lg = responsive?.lg

  return (
    <div
      {...rest}
      className={clsx(
        "flex",
        direction && FLEX_DIRECTION_CLASSES[direction].default,
        align && ALIGN_ITEMS_CLASSES[align].default,
        justify && JUSTIFY_CONTENT_CLASSES[justify].default,
        gap !== undefined && GAP_CLASSES[gap].default,
        sm?.direction && FLEX_DIRECTION_CLASSES[sm.direction].sm,
        sm?.align && ALIGN_ITEMS_CLASSES[sm.align].sm,
        sm?.justify && JUSTIFY_CONTENT_CLASSES[sm.justify].sm,
        sm?.gap !== undefined && GAP_CLASSES[sm.gap!].sm,
        md?.direction && FLEX_DIRECTION_CLASSES[md.direction].md,
        md?.align && ALIGN_ITEMS_CLASSES[md.align].md,
        md?.justify && JUSTIFY_CONTENT_CLASSES[md.justify].md,
        md?.gap !== undefined && GAP_CLASSES[md.gap!].md,
        lg?.direction && FLEX_DIRECTION_CLASSES[lg.direction].lg,
        lg?.align && ALIGN_ITEMS_CLASSES[lg.align].lg,
        lg?.justify && JUSTIFY_CONTENT_CLASSES[lg.justify].lg,
        lg?.gap !== undefined && GAP_CLASSES[lg.gap!].lg,
        className,
      )}
    >
      {children}
    </div>
  )
}
