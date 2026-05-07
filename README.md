# tapestry-flex

A Rails 8 app exploring responsive flex layouts through parallel **ViewComponent** (Ruby) and **React** implementations, sharing a single CSS build pipeline driven by design tokens.

## Contents

- [Requirements](#requirements)
- [Getting started](#getting-started)
- [Useful commands](#useful-commands)
- [Where things live](#where-things-live)
- [Stack reference](#stack-reference)
- [Exploration findings](#exploration-findings)

## Requirements

- **Ruby** 3.3.5 (see `.ruby-version`)
- **Node.js** (any recent LTS)

## Getting started

Install dependencies:

```sh
bundle install
npm install
```

Set up the database (one-time, even though there's no app data — Rails needs it to boot):

```sh
bin/rails db:prepare
```

Start the app:

```sh
bin/dev
```

This boots both the Rails server and the Vite dev server (via `Procfile.dev`):

- Rails → http://localhost:3000 (default; overridden by the `PORT` env var if set)
- Vite dev server (HMR) → http://localhost:3100, used internally by Rails — you don't open it directly

Note: Check the terminal output from `bin/dev` for the actual Rails URL — look for the `Listening on http://127.0.0.1:…` line, since your shell may set `PORT` to something other than `3000` like `5100`.

## Useful commands

```sh
bundle exec rubocop     # lint Ruby
npm run lint            # lint JS/TS
npm run lint:fix        # auto-fix JS/TS lint issues
npm run format          # format JS/TS with Prettier
npm run build:css       # rebuild responsive CSS (usually automatic via Vite)
```

## Where things live

```
app/
├── assets/stylesheets/      # Global CSS (Propshaft)
│   └── application.css
│
├── components/              # ViewComponent (Ruby + ERB pairs)
│   ├── flex_class.rb
│   ├── flex_class.html.erb
│   ├── flex_data.rb
│   └── flex_data.html.erb
│
├── controllers/             # Rails controllers
├── views/                   # ERB templates
│   └── layouts/application.html.erb
│
└── javascript/
    ├── entrypoints/
    │   └── application.ts   # Main JS entry; React component registry
    │
    ├── components/          # React components (CSS Modules co-located when needed)
    │   ├── FlexClass.tsx
    │   └── FlexData.tsx
    │
    ├── examples/            # Demo React components (registered in application.ts)
    │   ├── CSSModules.tsx
    │   └── CSSModules.module.css
    │
    ├── stylesheets/         # Global SCSS (bundled by Vite)
    │   ├── application.scss
    │   └── dist/            # Generated responsive CSS output
    │
    ├── tokens/
    │   └── breakpoints.ts   # Shared breakpoints (TS + CSS build)
    │
    └── utils/
        └── mountReact.tsx   # Mounts React into ERB containers
```

### Rails + ViewComponent

ERB views live in `app/views/`. The main layout (`app/views/layouts/application.html.erb`) wires up Propshaft for CSS and Vite for JS.

ViewComponent classes live in `app/components/` next to their `.html.erb` templates. Render them from any ERB view:

```erb
<%= render FlexClass.new(direction: :row, responsive: { sm: { direction: :column } }) do %>
  <div>One</div>
  <div>Two</div>
<% end %>
```

### React

React components are written in TypeScript and mounted into ERB views via a small registry pattern.

1. Add the component to the registry in `app/javascript/entrypoints/application.ts`.
2. In ERB, render a container:

```erb
<div data-react-component="MyComponent" data-react-props="<%= { foo: 'bar' }.to_json %>">
  <!-- inner HTML is passed to the component as `children` -->
</div>
```

`mountReact` (in `app/javascript/utils/mountReact.tsx`) finds these containers on `turbo:load` and mounts the registered components.

### Styles

There are three places styles can live, depending on scope:

| Where                                      | What for                   | Served by          |
| ------------------------------------------ | -------------------------- | ------------------ |
| `app/assets/stylesheets/application.css`   | Global CSS, Rails-wide     | Propshaft          |
| `app/javascript/stylesheets/*.scss`        | Global SCSS, design system | Vite               |
| `*.module.css` co-located with a component | Scoped component styles    | Vite (CSS Modules) |

**CSS Modules** are co-located with the component that uses them — e.g. `CSSModules.tsx` and `CSSModules.module.css` sit side-by-side in `app/javascript/examples/`. Class names are locally scoped and imported as a JS object.

### Flex components

Two parallel implementations of the same idea, both backed by the responsive CSS build:

- **`FlexClass`** — applies utility classes like `flex-direction--row@sm`.
- **`FlexData`** — applies `data-direction`, `data-direction-sm`, etc. attributes targeted by attribute selectors.

Each exists as both a ViewComponent (`app/components/`) and a React component (`app/javascript/components/`), and both accept a `responsive: { sm:, md:, lg: }` option for breakpoint-specific overrides.

For a comparison of the two and why I lean toward `FlexData`, see [Exploration findings](#exploration-findings) below.

## Stack reference

- Rails 8 with Propshaft
- Vite + React 19 + TypeScript + Sass
- ViewComponent
- Hotwire (Turbo)

### The responsive CSS pipeline

SCSS files in `app/javascript/stylesheets/` (except `application.scss`) are run through a custom PostCSS plugin (`postcss-responsive.js`) that expands two custom at-rules using breakpoints from `app/javascript/tokens/breakpoints.ts`:

- `@responsive-class { ... }` → clones rules into `@media (min-width: …)` blocks with `\@sm` / `\@md` / `\@lg` suffixed selectors (e.g. `.flex-direction--row@sm`).
- `@responsive-data { ... }` → clones rules and rewrites `data-foo=` selectors to `data-foo-sm=`, `-md=`, `-lg=`.

The build is driven by `scripts/build-css.js`, writing to `app/javascript/stylesheets/dist/`. It runs automatically on Vite startup and on SCSS changes; run it manually with `npm run build:css` if needed.

The breakpoints token is the **single source of truth** consumed by both the PostCSS plugin and the React `FlexClass` / `FlexData` components.

## Exploration findings

Note: This was heavily written with the help of Claude so please keep that in mind. I tried to have it focus in on my approach, what I found valuable or better, and some of the philosophical why behind them.

Notes and opinions formed while building this out. These are observations, not prescriptions — but they're the kind of thing worth writing down before they fade.

### Class-based vs. data-attribute styling — leaning toward `FlexData`

Given the same input — `direction: row`, with `column` at `sm` and `row` at `md` — the rendered DOM looks very different:

**`FlexClass`**

```html
<div class="flex flex-direction--row flex-direction--column@sm flex-direction--row@md">…</div>
```

**`FlexData`**

```html
<div class="flex" data-direction="row" data-direction-sm="column" data-direction-md="row">…</div>
```

When you pop open DevTools, the `FlexData` version reads almost like a config object: each property is a discrete attribute, breakpoints are clearly suffixed, and there's no escaped `@` to parse mentally. The `FlexClass` version smashes everything into one space-separated string and forces you to scan for the `flex-direction--…` token among potentially many others.

Both compile to the same CSS rules (the responsive CSS pipeline generates both forms), so the runtime behavior is identical. The difference is purely ergonomic — but inspecting and debugging layout issues is most of what you do with these components, so the readability win matters.

### Designing the component API

A few principles fell out of building these:

- **Mobile-first, min-width.** The base props (`direction`, `align`, `justify`, `gap`) define the smallest-screen layout. Larger breakpoints layer on top via `min-width` media queries — not the other way around.
- **Solid defaults via the most useful layout props.** I started with a small subset of the obvious ones — `direction`, `align`, `justify`, `gap` — each mapped to a curated set of values (e.g. `gap: 0–4`) that pre-compile to CSS classes. There's room to expand for genuinely useful additions (`wrap` is a likely candidate), but it's also worth deliberately limiting the surface: things like `flex-basis`, the `flex` shorthand, and `flex-flow` don't fit a constrained API cleanly and are better left to a `className` escape hatch.
- **Responsiveness as a single nested prop.** Breakpoint-specific overrides go through one `responsive` prop with the shape `{ breakpoint: { prop: value } }`. This keeps the top-level API clean and makes the responsive intent visually grouped instead of scattered across the individual flex props (`direction`, `align`, `justify`, `gap`, …).
- **React and ViewComponent APIs match.** The same prop names, the same shape, the same responsive object — so switching between an ERB view and a React component is mostly muscle memory. Each implementation leans into its environment (TS types and `HTMLAttributes` on the React side, kwargs and `**html_options` on the Ruby side) but the surface is intentionally aligned.

Both implementations ultimately resolve to the same set of CSS classes generated by the responsive CSS pipeline.

#### 8-point grid for spacing props

Spacing-related props like `gap` accept a small numeric scale rather than a token name like `"space-md"` or a raw value like `"0.75rem"`. Each step maps onto an **8-point grid**, with half-steps available for tighter spacing:

| Scale | Pixels |
| ----- | ------ |
| `0`   | 0      |
| `0.5` | 4px    |
| `1`   | 8px    |
| `2`   | 16px   |
| `3`   | 24px   |
| `4`   | 32px   |

```tsx
<FlexClass gap={0.5} />        // 4px gap — tight
<FlexClass gap={1} />          // 8px gap — base unit
<FlexClass gap={2} />          // 16px gap
<FlexClass gap={3} />          // 24px gap
```

A few things this gets us:

- **No token-name memorization.** You don't have to remember whether the right value is `"space-md"`, `"spacing.medium"`, or `"sp-3"`. You just count: bigger number = more space.
- **Built-in design discipline.** The scale is bounded and consistent, so layouts naturally land on grid-aligned values instead of one-off `13px` margins.
- **Decoupled from the underlying token system.** The integer is a stable public API; under the hood it maps to whatever spacing tokens / CSS custom properties the design system uses today. If the tokens get renamed or restructured, the component API doesn't change.
- **Easy to extend.** Need a tighter or looser scale later? Add `5`, `6`, etc. — additive, non-breaking.

The same idea would extend cleanly to other spacing-shaped props (`padding`, `margin`, etc.) if they're added later.

#### Why responsiveness lives under one `responsive` prop

A common alternative is to make every prop responsive by giving it a per-breakpoint object. Compare:

**Per-prop responsive objects** (responsiveness scattered across props):

```tsx
<FlexClass
  direction={{ base: "column", sm: "row" }}
  justify={{ base: "start", sm: "center", lg: "end" }}
  gap={{ base: 1, sm: 3, lg: 4 }}
>
  …
</FlexClass>
```

**Nested `responsive` prop** (responsiveness grouped by breakpoint — what we landed on):

```tsx
<FlexClass
  direction="column"
  justify="start"
  gap={1}
  responsive={{
    sm: { direction: "row", justify: "center", gap: 3 },
    lg: { justify: "end", gap: 4 },
  }}
>
  …
</FlexClass>
```

Both express the same final layout, but they read very differently. With the per-prop version you have to scan three separate props and mentally reconstruct "what does this look like at `sm`?" by reading down the `sm` value of each one. With the nested version, the base props stay clean (one value, no object) and each breakpoint is a single object — you can see at a glance everything that changes at `sm`, and everything that changes at `lg`, as discrete groups.

It also mirrors how you naturally write CSS. Media queries group everything that changes at a breakpoint inside one block — they don't scatter `@media` declarations across each individual property:

```css
.layout {
  flex-direction: column;
  justify-content: start;
  gap: 0.25rem;

  @media (min-width: 640px) {
    flex-direction: row;
    justify-content: center;
    gap: 0.75rem;
  }

  @media (min-width: 1024px) {
    justify-content: end;
    gap: 1rem;
  }
}
```

The nested `responsive` prop is the same mental model expressed in JSX/Ruby — one block per breakpoint, every property that responds to it grouped inside.

#### Matching React and ViewComponent APIs

A second goal was that working in ERB and working in React should feel like the same component. The two implementations mirror each other as closely as their host languages allow:

- **Same prop names** — `direction`, `align`, `justify`, `gap`, `responsive`.
- **Same accepted values** — `"row" | "column" | "row-reverse" | "column-reverse"` for `direction`, `0–4` for `gap`, etc.
- **Same `responsive` shape** — `{ sm: { … }, md: { … }, lg: { … } }` in both.
- **Same final DOM** — both render the identical class list (or data attributes for `FlexData`), driven by the same shared CSS pipeline and breakpoint tokens.

Where they differ, it's only because the host environment differs — and we lean into the local idiom rather than fight it:

| Concern           | React (TSX)                        | ViewComponent (Ruby)                       |
| ----------------- | ---------------------------------- | ------------------------------------------ |
| Value style       | string literals: `direction="row"` | symbols or strings: `direction: :row`      |
| Type safety       | TypeScript union types             | runtime lookup against frozen hashes       |
| Pass-through HTML | `...rest` spread into `<div>`      | `**html_options` merged into `content_tag` |
| Children          | `children` prop                    | `content` block (`do … end`)               |
| Custom class      | `className`                        | `class:` in html options                   |

Compare the two side-by-side — the shape is intentionally the same:

```tsx
// React
<FlexClass
  direction="column"
  gap={1}
  responsive={{
    sm: { direction: "row", justify: "center", gap: 3 },
    lg: { justify: "end", gap: 4 },
  }}
>
  <div>Item A</div>
  <div>Item B</div>
  <div>Item C</div>
</FlexClass>
```

```erb
<%# ViewComponent %>
<%= render FlexClass.new(
  direction: "column",
  gap: 1,
  responsive: {
    sm: { direction: "row", justify: "center", gap: 3 },
    lg: { justify: "end", gap: 4 }
  }
) do %>
  <div>Item A</div>
  <div>Item B</div>
  <div>Item C</div>
<% end %>
```

You can move a layout from an ERB view into a React component (or vice versa) by mostly translating syntax, not rethinking the API. More live examples are in `app/views/pages/_view_component.html.erb` and `_react_component.html.erb`.

### CSS Modules as a first-class escape hatch

The Flex components cover the common cases, but you'll always run into something the API doesn't express — a one-off background, a child-selector tweak, a custom `flex-grow` ratio. Rather than expanding the prop surface to chase every edge case, the components accept a `className`, and **CSS Modules** are the recommended way to layer on custom styles.

Why CSS Modules earn the "first-class" label here:

- **Co-located.** `Component.module.css` sits next to `Component.tsx`, so the styles travel with the thing they style. No hunting through a global stylesheet.
- **No name collisions.** Class names are hashed at build time (`custom-class` becomes something like `CSSModules_custom-class__a1b2c3`), so two components can both export `.button` with no conflict.
- **Plain CSS.** Nesting, media queries, pseudo-selectors, custom properties, `light-dark()` — anything you'd write in a vanilla stylesheet works. No special syntax to learn.
- **Composable with the Flex API.** You're not opting _out_ of the design system — you're keeping the layout primitives and adding scoped styling on top.

Example — `app/javascript/examples/CSSModules.tsx`:

```tsx
import FlexData from "@components/FlexData"
import styles from "./CSSModules.module.css"

export function FlexDataCSSModules() {
  return (
    <FlexData
      direction="column"
      gap={1}
      responsive={{ sm: { direction: "row", justify: "center", gap: 3 } }}
      className={styles["custom-class"]}
    >
      <div>Item A</div>
      <div>Item B</div>
      <div>Item C</div>
    </FlexData>
  )
}
```

…with the co-located stylesheet doing things the prop API deliberately doesn't:

```css
/* CSSModules.module.css */
.custom-class {
  div {
    flex-grow: 1;
  }

  @media (min-width: 678px) {
    div:nth-of-type(1) {
      background: light-dark(lightcoral, darkred);
    }
    div:nth-of-type(2) {
      background: light-dark(khaki, darkgoldenrod);
    }
    div:nth-of-type(3) {
      background: light-dark(palegreen, darkolivegreen);
    }
  }
}
```

See `app/javascript/examples/` for the full file.

### Container queries fit the same shape

Breakpoints answer "how wide is the viewport?" — but a sidebar widget often cares about "how wide is _my_ container?" instead. Container queries are the modern answer, and they slot naturally into the existing `responsive` prop: keep the shape, swap the key from a named breakpoint (`sm`, `md`, `lg`) to a container query.

I haven't explored this in depth — Garrett dug into it more — but the rough sketch we landed on:

```tsx
<FlexData
  direction="column"
  gap={1}
  responsive={{
    sm: { direction: "row", gap: 3 },
    "(min-width: 800px)": { justify: "center", gap: 4 },
  }}
>
  …
</FlexData>
```

The idea is that the consumer wraps the component (or an ancestor) in a `container-type` context, and each key becomes a `@container` rule instead of `@media`. The mental model — "one block per breakpoint, every property that responds to it grouped inside" — carries over unchanged; only the unit of "breakpoint" shifts from viewport to container.

Open questions worth working through before committing to it: how to express named containers cleanly, whether to keep the breakpoint shorthand (`sm`/`md`/`lg`) alongside raw queries or replace it, and how the responsive CSS pipeline would generate `@container` blocks parallel to the existing `@media` ones.
