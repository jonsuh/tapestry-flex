class FlexData < ViewComponent::Base
  DIRECTION_ATTRS = { default: "direction", sm: "direction-sm", md: "direction-md", lg: "direction-lg" }.freeze
  WRAP_ATTRS = { default: "wrap", sm: "wrap-sm", md: "wrap-md", lg: "wrap-lg" }.freeze
  ALIGN_ATTRS = { default: "align", sm: "align-sm", md: "align-md", lg: "align-lg" }.freeze
  JUSTIFY_ATTRS = { default: "justify", sm: "justify-sm", md: "justify-md", lg: "justify-lg" }.freeze
  GAP_ATTRS = { default: "gap", sm: "gap-sm", md: "gap-md", lg: "gap-lg" }.freeze

  def initialize(direction: nil, wrap: nil, align: nil, justify: nil, gap: nil, responsive: {}, **html_options)
    @direction = direction&.to_s
    @wrap = wrap&.to_s
    @align = align&.to_s
    @justify = justify&.to_s
    @gap = gap
    @responsive = responsive
    @html_options = html_options
  end

  def html_attrs
    @html_options.except(:class).merge(
      class: token_list("flex", @html_options[:class]),
      data: data_attrs,
    )
  end

  def data_attrs
    attrs = {}
    attrs[DIRECTION_ATTRS[:default]] = @direction if @direction
    attrs[WRAP_ATTRS[:default]] = @wrap if @wrap
    attrs[ALIGN_ATTRS[:default]] = @align if @align
    attrs[JUSTIFY_ATTRS[:default]] = @justify if @justify
    attrs[GAP_ATTRS[:default]] = @gap.to_s unless @gap.nil?

    %i[sm md lg].each do |bp|
      opts = @responsive[bp] || @responsive[bp.to_s]
      next unless opts

      dir = (opts[:direction] || opts["direction"])&.to_s
      wr = (opts[:wrap] || opts["wrap"])&.to_s
      al = (opts[:align] || opts["align"])&.to_s
      just = (opts[:justify] || opts["justify"])&.to_s
      g = opts[:gap] || opts["gap"]

      attrs[DIRECTION_ATTRS[bp]] = dir if dir
      attrs[WRAP_ATTRS[bp]] = wr if wr
      attrs[ALIGN_ATTRS[bp]] = al if al
      attrs[JUSTIFY_ATTRS[bp]] = just if just
      attrs[GAP_ATTRS[bp]] = g.to_s unless g.nil?
    end

    attrs
  end
end
