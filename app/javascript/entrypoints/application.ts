import "@hotwired/turbo-rails"
import "@stylesheets/application.scss"
import { mountReact } from "@utils/mountReact"
import Flex from "@components/Flex"
import FlexClass from "@components/FlexClass"
import FlexData from "@components/FlexData"

const registry = { Flex, FlexClass, FlexData }

document.addEventListener("turbo:load", () => mountReact(registry))
