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
bin/rails db:prepare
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
- `components/` — React components (`.tsx`); CSS Modules (`.module.css`) are co-located when needed
- `examples/` — example React components used on demo pages (registered in `application.ts`)
- `stylesheets/` — Sass stylesheets (imported through Vite)
- `tokens/` — shared design tokens (e.g. `breakpoints.ts`, consumed by both TS and the CSS build)
- `utils/mountReact.tsx` — mounts React components into ERB via `data-react-component` / `data-react-props` attributes

Vite path aliases are configured in `vite.config.ts`:

- `@stylesheets` → `app/javascript/stylesheets`
- `@components` → `app/javascript/components`
- `@utils` → `app/javascript/utils`

### Mounting a React component in ERB

1. Add the component to the registry in `entrypoints/application.ts`
2. In ERB, render a container with the attributes:

```erb
<div data-react-component="MyComponent" data-react-props="<%= { foo: 'bar' }.to_json %>"></div>
```

Inner HTML of the container is passed as `children` to the React component.

### CSS

- **Global CSS** — `app/assets/stylesheets/application.css`, served by Propshaft
- **Global SCSS** — `app/javascript/stylesheets/application.scss`, bundled by Vite (imports `flex`, `flex-class`, `flex-data`)
- **Component styles** — CSS Modules (`.module.css` or `.module.scss`) co-located with the component file

### Responsive CSS build pipeline

SCSS files in `app/javascript/stylesheets/` (excluding `application.scss`) are compiled through a custom PostCSS plugin (`postcss-responsive.js`) that expands two custom at-rules using breakpoints from `app/javascript/tokens/breakpoints.ts`:

- `@responsive-class { ... }` — clones each rule into `@media (min-width: ...)` blocks with `\@sm` / `\@md` / `\@lg` suffixed selectors (e.g. `.flex-direction--row@sm`).
- `@responsive-data { ... }` — clones rules into media queries, rewriting `data-foo=` selectors to `data-foo-sm=` / `-md=` / `-lg=`.

The build is driven by `scripts/build-css.js`, which writes to `app/javascript/stylesheets/dist/`. It runs automatically:

- On Vite `buildStart` and on `.scss` file change (via the `buildCssPlugin` in `vite.config.ts`).
- Manually via `npm run build:css` (optionally with file paths as args).

The shared breakpoints token (`tokens/breakpoints.ts`) is the single source of truth used by both the PostCSS plugin and the React `FlexClass` / `FlexData` components' `Breakpoint` type.

### Flex components

Two parallel implementations exist as ViewComponent + React pairs, both backed by the responsive CSS build:

- **`FlexClass`** (`app/components/flex_class.rb`, `app/javascript/components/FlexClass.tsx`) — applies utility classes like `flex-direction--row@sm`. Class names are spelled out in full lookup maps; **never built via string interpolation**.
- **`FlexData`** (`app/components/flex_data.rb`, `app/javascript/components/FlexData.tsx`) — applies `data-direction`, `data-direction-sm`, etc. attributes targeted by attribute selectors in CSS.

Both accept a `responsive: { sm:, md:, lg: }` option for breakpoint-specific overrides.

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

## Build commands

```sh
npm run build:css
```

Recompiles SCSS in `app/javascript/stylesheets/` to `app/javascript/stylesheets/dist/`. Normally runs automatically through Vite — only needed manually if running the build outside `bin/dev`.
