class FlexClass < ViewComponent::Base
  FLEX_DIRECTION_CLASSES = {
    "row" => {
      default: "flex-direction--row",
      sm: "flex-direction--row@sm",
      md: "flex-direction--row@md",
      lg: "flex-direction--row@lg",
    },
    "column" => {
      default: "flex-direction--column",
      sm: "flex-direction--column@sm",
      md: "flex-direction--column@md",
      lg: "flex-direction--column@lg",
    },
    "row-reverse" => {
      default: "flex-direction--row-reverse",
      sm: "flex-direction--row-reverse@sm",
      md: "flex-direction--row-reverse@md",
      lg: "flex-direction--row-reverse@lg",
    },
    "column-reverse" => {
      default: "flex-direction--column-reverse",
      sm: "flex-direction--column-reverse@sm",
      md: "flex-direction--column-reverse@md",
      lg: "flex-direction--column-reverse@lg",
    },
  }.freeze

  ALIGN_ITEMS_CLASSES = {
    "stretch" => {
      default: "flex-align--stretch",
      sm: "flex-align--stretch@sm",
      md: "flex-align--stretch@md",
      lg: "flex-align--stretch@lg",
    },
    "start" => {
      default: "flex-align--start",
      sm: "flex-align--start@sm",
      md: "flex-align--start@md",
      lg: "flex-align--start@lg",
    },
    "center" => {
      default: "flex-align--center",
      sm: "flex-align--center@sm",
      md: "flex-align--center@md",
      lg: "flex-align--center@lg",
    },
    "end" => {
      default: "flex-align--end",
      sm: "flex-align--end@sm",
      md: "flex-align--end@md",
      lg: "flex-align--end@lg",
    },
    "baseline" => {
      default: "flex-align--baseline",
      sm: "flex-align--baseline@sm",
      md: "flex-align--baseline@md",
      lg: "flex-align--baseline@lg",
    },
  }.freeze

  JUSTIFY_CONTENT_CLASSES = {
    "start" => {
      default: "flex-justify--start",
      sm: "flex-justify--start@sm",
      md: "flex-justify--start@md",
      lg: "flex-justify--start@lg",
    },
    "center" => {
      default: "flex-justify--center",
      sm: "flex-justify--center@sm",
      md: "flex-justify--center@md",
      lg: "flex-justify--center@lg",
    },
    "end" => {
      default: "flex-justify--end",
      sm: "flex-justify--end@sm",
      md: "flex-justify--end@md",
      lg: "flex-justify--end@lg",
    },
    "between" => {
      default: "flex-justify--between",
      sm: "flex-justify--between@sm",
      md: "flex-justify--between@md",
      lg: "flex-justify--between@lg",
    },
    "around" => {
      default: "flex-justify--around",
      sm: "flex-justify--around@sm",
      md: "flex-justify--around@md",
      lg: "flex-justify--around@lg",
    },
    "evenly" => {
      default: "flex-justify--evenly",
      sm: "flex-justify--evenly@sm",
      md: "flex-justify--evenly@md",
      lg: "flex-justify--evenly@lg",
    },
  }.freeze

  GAP_CLASSES = {
    0 => { default: "flex-gap--0", sm: "flex-gap--0@sm", md: "flex-gap--0@md", lg: "flex-gap--0@lg" },
    1 => { default: "flex-gap--1", sm: "flex-gap--1@sm", md: "flex-gap--1@md", lg: "flex-gap--1@lg" },
    2 => { default: "flex-gap--2", sm: "flex-gap--2@sm", md: "flex-gap--2@md", lg: "flex-gap--2@lg" },
    3 => { default: "flex-gap--3", sm: "flex-gap--3@sm", md: "flex-gap--3@md", lg: "flex-gap--3@lg" },
    4 => { default: "flex-gap--4", sm: "flex-gap--4@sm", md: "flex-gap--4@md", lg: "flex-gap--4@lg" },
  }.freeze

  def initialize(direction: nil, align: nil, justify: nil, gap: nil, responsive: {}, **html_options)
    @direction = direction&.to_s
    @align = align&.to_s
    @justify = justify&.to_s
    @gap = gap
    @responsive = responsive
    @html_options = html_options
  end

  def html_attrs
    @html_options.except(:class).merge(class: css_classes)
  end

  def css_classes
    token_list(
      "flex",
      breakpoint_classes(:default, @direction, @align, @justify, @gap),
      breakpoint_classes(:sm, *responsive_opts(:sm)),
      breakpoint_classes(:md, *responsive_opts(:md)),
      breakpoint_classes(:lg, *responsive_opts(:lg)),
      @html_options[:class],
    )
  end

  private

  def responsive_opts(bp)
    opts = @responsive[bp] || @responsive[bp.to_s] || {}
    [
      (opts[:direction] || opts["direction"])&.to_s,
      (opts[:align] || opts["align"])&.to_s,
      (opts[:justify] || opts["justify"])&.to_s,
      opts[:gap] || opts["gap"],
    ]
  end

  def breakpoint_classes(bp, direction, align, justify, gap)
    [
      direction && FLEX_DIRECTION_CLASSES.dig(direction, bp),
      align && ALIGN_ITEMS_CLASSES.dig(align, bp),
      justify && JUSTIFY_CONTENT_CLASSES.dig(justify, bp),
      (!gap.nil?) && GAP_CLASSES.dig(gap, bp),
    ]
  end
end
