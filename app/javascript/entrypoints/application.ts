import "@hotwired/turbo-rails"
import "stylesheets/application.scss"
import { mountReact } from "../utils/mountReact"
import Counter from "../components/Counter"

const registry = { Counter }

document.addEventListener("turbo:load", () => mountReact(registry))
