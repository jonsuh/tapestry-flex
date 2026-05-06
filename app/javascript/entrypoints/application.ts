import "@hotwired/turbo-rails"
import "@stylesheets/application.scss"
import { mountReact } from "@utils/mountReact"
import Flex from "@components/Flex"

const registry = { Flex }

document.addEventListener("turbo:load", () => mountReact(registry))
