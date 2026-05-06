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

## Frontend

JavaScript lives in `app/javascript/`:
- `entrypoints/application.ts` — main JS entry
- `components/` — React components (`.tsx`)
- `stylesheets/` — Sass stylesheets
- `utils/mountReact.tsx` — utility for mounting React components into the Rails view layer

React components are mounted into ERB views using `mountReact`. ViewComponent (Ruby) handles server-rendered component logic in `app/components/`.

## Tests

```sh
bin/rails test
```

## Linting

```sh
bundle exec rubocop
```
