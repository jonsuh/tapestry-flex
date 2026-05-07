import "@hotwired/turbo-rails"
import "@stylesheets/application.scss"
import { mountReact } from "@utils/mountReact"
import FlexClass from "@components/FlexClass"
import FlexData from "@components/FlexData"

const registry = { FlexClass, FlexData }

document.addEventListener("turbo:load", () => mountReact(registry))
