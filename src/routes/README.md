# Routes

TanStack Start uses **file-based routing**. Every `.tsx` file in this directory
is a route. Do **not** create `src/pages/`, `src/routes/_app/index.tsx`, or
`app/layout.tsx` — those are Next.js / Remix conventions. The only root layout
is `src/routes/__root.tsx`.

## Conventions

| File                     | URL                                                     |
| ------------------------ | ------------------------------------------------------- |
| `index.tsx`              | `/`                                                     |
| `about.tsx`              | `/about`                                                |
| `users/index.tsx`        | `/users`                                                |
| `users/$id.tsx`          | `/users/:id` (dynamic — bare `$`, no curly braces)      |
| `posts/{-$category}.tsx` | `/posts/:category?` (optional segment)                  |
| `files/$.tsx`            | `/files/*` (splat — read via `_splat` param, never `*`) |
| `_layout.tsx`            | layout route (renders children via `<Outlet />`)        |
| `__root.tsx`             | app shell — wraps every page; preserve `<Outlet />`     |

## Locales

Every page lives under `{-$locale}/`, an optional segment that holds the language:

| File                     | English (default) | Spanish       |
| ------------------------ | ----------------- | ------------- |
| `{-$locale}/index.tsx`   | `/`               | `/es`         |
| `{-$locale}/pricing.tsx` | `/pricing`        | `/es/pricing` |

- `{-$locale}/route.tsx` returns a 404 for any other prefix.
- Link with `to="/{-$locale}/pricing"`: the current locale is kept automatically.
- For a new page, add its copy to `meta` in `en.ts` and `es.ts`, its path to `src/i18n/seo.ts`, use
  `getPageHead` in the route's `head`, and list both URLs in `public/sitemap.xml`.

`routeTree.gen.ts` is auto-generated. Don't edit it by hand.
