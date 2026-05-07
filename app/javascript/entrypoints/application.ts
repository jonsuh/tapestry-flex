import "@hotwired/turbo-rails"
import "@stylesheets/application.scss"
import { mountReact } from "@utils/mountReact"
import FlexClass from "@components/FlexClass"
import FlexData from "@components/FlexData"
import { FlexDataCSSModules } from "../examples/CSSModules"

const registry = { FlexClass, FlexData, FlexDataCSSModules }

document.addEventListener("turbo:load", () => mountReact(registry))
