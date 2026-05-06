# tapestry-flex

A Rails 8 app with a React + Vite frontend. Uses ViewComponent for server-rendered components alongside React components mounted via a custom `mountReact` utility. Hotwire (Turbo) is also in play. SQLite for all environments.

## Stack

- **Ruby** 3.3.5 (see `.ruby-version`)
- **Rails** 8.0.x with Propshaft (asset pipeline)
- **Frontend** Vite + React 19 + TypeScript + Sass
- **Components** ViewComponent (Ruby) + React (JS)
- **Database** SQLite3 (stored in `storage/`)
- **Background jobs** Solid Queue
- **Cache** Solid Cache

## Setup

```sh
bundle install
npm install
bin/rails db:create db:migrate
```

## Running locally

```sh
bin/dev
```

This runs both the Rails server and Vite dev server via `Procfile.dev`:

- `web`: `bin/rails s` → http://localhost:3000
- `vite`: `bin/vite dev`

## Rails views & components

ERB views live in `app/views/`. The main layout is `app/views/layouts/application.html.erb`, which includes:

- Propshaft-served CSS via `stylesheet_link_tag :app`
- Vite-served JS via `vite_typescript_tag 'application'`
- `vite_client_tag` and `vite_react_refresh_tag` for HMR in development

ViewComponent classes live in `app/components/` alongside their `.html.erb` templates. Render them in ERB with `render MyComponent.new(...)`.

## Frontend

JavaScript lives in `app/javascript/`:

- `entrypoints/application.ts` — main JS entry; registers React components and calls `mountReact` on `turbo:load`
- `components/` — React components (`.tsx`) with co-located CSS Modules (`.module.css`)
- `stylesheets/` — Sass stylesheets (imported through Vite)
- `utils/mountReact.tsx` — mounts React components into ERB via `data-react-component` / `data-react-props` attributes

### Mounting a React component in ERB

1. Add the component to the registry in `entrypoints/application.ts`
2. In ERB, render a container with the attributes:

```erb
<div data-react-component="MyComponent" data-react-props="<%= { foo: 'bar' }.to_json %>"></div>
```

Inner HTML of the container is passed as `children` to the React component.

### CSS

- **Global CSS** — `app/assets/stylesheets/application.css`, served by Propshaft
- **Global SCSS** — `app/javascript/stylesheets/application.scss`, bundled by Vite
- **Component styles** — CSS Modules (`.module.css` or `.module.scss`) co-located with the component file

## Tests

```sh
bin/rails test
```

## Linting & Formatting

Ruby:

```sh
bundle exec rubocop
```

JavaScript/TypeScript:

```sh
npm run lint
npm run lint:fix
npm run format
npm run format:check
```
