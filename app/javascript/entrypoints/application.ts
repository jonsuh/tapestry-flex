import "@hotwired/turbo-rails"
import "@stylesheets/application.scss"
import { mountReact } from "@utils/mountReact"
import Flex from "@components/Flex"
import FlexClass from "@components/FlexClass"

const registry = { Flex, FlexClass }

document.addEventListener("turbo:load", () => mountReact(registry))
