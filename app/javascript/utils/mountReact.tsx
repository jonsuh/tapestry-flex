import { createElement, type ComponentType } from "react"
import { createRoot } from "react-dom/client"

type Registry = Record<string, ComponentType<Record<string, unknown>>>

export function mountReact(registry: Registry) {
  document.querySelectorAll<HTMLElement>("[data-react-component]").forEach((el) => {
    const name = el.dataset.reactComponent!
    const props = el.dataset.reactProps ? JSON.parse(el.dataset.reactProps) : {}
    const Component = registry[name]
    if (Component) createRoot(el).render(createElement(Component, props))
  })
}
