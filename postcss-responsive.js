import postcss from "postcss"

const responsive = (breakpoints = {}) => ({
  postcssPlugin: "postcss-responsive",
  AtRule: {
    "responsive-class"(atRule) {
      const bases = atRule.nodes.map((n) => n.clone())

      const mediaBlocks = Object.entries(breakpoints).map(([bp, width]) => {
        const media = postcss.atRule({
          name: "media",
          params: `(min-width: ${width})`,
        })
        atRule.nodes.forEach((node) => {
          if (node.type !== "rule") return
          const clone = node.clone()
          clone.selector = clone.selector.replace(/(\S+)/g, `$1\\@${bp}`)
          media.append(clone)
        })
        return media
      })

      atRule.replaceWith([...bases, ...mediaBlocks])
    },

    "responsive-data"(atRule) {
      const bases = atRule.nodes.map((n) => n.clone())

      const mediaBlocks = Object.entries(breakpoints).map(([bp, width]) => {
        const media = postcss.atRule({
          name: "media",
          params: `(min-width: ${width})`,
        })
        atRule.nodes.forEach((node) => {
          if (node.type !== "rule") return
          const clone = node.clone()
          clone.selector = clone.selector.replace(/data-([a-z]+)=/g, `data-$1-${bp}=`)
          media.append(clone)
        })
        return media
      })

      atRule.replaceWith([...bases, ...mediaBlocks])
    },
  },
})

responsive.postcss = true

export default responsive
