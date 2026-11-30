# Nextail

[![CI](https://github.com/rmvenu2712/Nextail/actions/workflows/ci.yml/badge.svg)](https://github.com/rmvenu2712/Nextail/actions/workflows/ci.yml)

Nextail is Venu R M's portfolio project: a storefront and analytics dashboard built with the Next.js App Router. Shoppers browse a catalog, keep a cart, and walk through a multi-step checkout. A separate dashboard summarizes revenue from DummyJSON's sample orders.

**Live demo:** [nextail-vert.vercel.app](https://nextail-vert.vercel.app/)

Product listings and dashboard figures come from the public [DummyJSON](https://dummyjson.com) API. No API key is required. Checkout is a demo: the form validates contact, shipping, and card fields in the browser, then shows a confirmation. No payment is sent anywhere, and no account is created.

## Screenshots

![Nextail home page, with the hero and featured products](docs/screenshots/home.png)

![Product catalog with search, category, and sort controls](docs/screenshots/products.png)

![Product detail page for Essence Mascara Lash Princess](docs/screenshots/product.png)

![Analytics dashboard with revenue totals, a weekly chart, and top products](docs/screenshots/dashboard.png)

## Features

- Home page with a hero, top-rated products, and a category grid
- Catalog search, category filter, sort, and pagination
- Product pages with an image gallery, stock, rating, and add to cart
- Command palette search with Ctrl+K or Cmd+K, backed by `/api/search`
- Cart stored in the browser with Zustand persist
- Four-step checkout (contact, shipping, payment, review) validated with Zod
- Dashboard with revenue totals, a weekly revenue chart, and top products
- Light and dark theme that follows the system preference and stays after a toggle
- Loading, error, and not-found states for the main routes

## Tech stack

| Area       | What the repo uses                                                                          |
| ---------- | ------------------------------------------------------------------------------------------- |
| App        | Next.js 15 (App Router, Turbopack for `dev` and `build`), React 19, TypeScript              |
| Styling    | Tailwind CSS 4, `class-variance-authority`, `clsx`, `tailwind-merge`                        |
| UI         | Local primitives (button, card, input, label, badge, skeleton), Lucide icons, Sonner toasts |
| State      | Zustand (persisted cart, command palette open state)                                        |
| Forms      | React Hook Form, Zod, `@hookform/resolvers`                                                 |
| Charts     | Recharts                                                                                    |
| Search UI  | cmdk                                                                                        |
| Motion     | Framer Motion, with `reducedMotion="user"`                                                  |
| Theme      | next-themes                                                                                 |
| Data       | DummyJSON over `fetch`, with retry and backoff on HTTP 429 and 5xx                          |
| Unit tests | Jest, React Testing Library, jest-dom, MSW, jest-axe                                        |
| End-to-end | Playwright (Chromium, Firefox, WebKit)                                                      |
| Quality    | ESLint (`eslint-config-next`, `eslint-plugin-jsx-a11y`), Prettier, Husky, lint-staged       |

## Architecture

Routes choose a rendering strategy that matches the data:

| Route                | Rendering                                                                                                                           |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `/`                  | Static, revalidated every 60 seconds                                                                                                |
| `/products/[id]`     | Pre-rendered for every catalog id (`generateStaticParams`), revalidated every 60 seconds. Unknown ids 404 (`dynamicParams = false`) |
| `/products`          | Server-rendered from the URL search params (query, category, sort, page)                                                            |
| `/dashboard`         | Server-rendered on every request (`force-dynamic`) from DummyJSON carts                                                             |
| `/cart`, `/checkout` | Client components. The cart lives in Zustand and `localStorage`                                                                     |
| `/api/search`        | Route handler that proxies product search for the command palette                                                                   |

`src/lib/api/client.ts` is the only fetch wrapper. `next.config.ts` caps how many static pages Next.js renders at once so a production build does not overwhelm DummyJSON's rate limit. Requests that still receive HTTP 429 retry with exponential backoff.

```text
src/app            App Router pages, layouts, loading/error/not-found, /api/search
src/components     Layout (navbar, footer, theme, skip link) and UI primitives
src/features       home, products, cart, checkout, dashboard, search
src/hooks          Client mount hook used by persisted state
src/lib/api        DummyJSON client (products and carts)
src/lib/utils      classNames helper and price formatting
src/mocks          MSW server, handlers, and fixtures
src/store          Cart store and UI store
src/types          Product and cart types
e2e                Playwright specs
```

## Testing

### Unit and component tests

Jest and React Testing Library cover components, the cart store, checkout validation, and dashboard math. Product and cart API tests run in Jest's Node environment, with MSW intercepting DummyJSON so they never hit the network.

```bash
npm test
npm run test:watch
npm run test:coverage
```

`jest.config.ts` enforces global coverage of 80% statements, 70% branches, 80% functions, and 80% lines. Page, layout, loading, and error files, plus type declarations and the MSW fixtures, are excluded from that threshold.

### Accessibility tests

`eslint-plugin-jsx-a11y` (recommended) runs with `npm run lint`. `jest-axe` checks the navbar and the product card (`*.a11y.test.tsx`) for axe-core violations. Those checks run as part of `npm test`.

### End-to-end tests

Playwright drives the real app in Chromium, Firefox, and WebKit:

- `e2e/shopping-flow.spec.ts` — browse, search, add to cart, and complete checkout
- `e2e/keyboard-navigation.spec.ts` — skip link, command palette, and filter tab order
- `e2e/dark-mode.spec.ts` — theme toggle persists across reload

```bash
npx playwright install --with-deps   # once per machine
npm run e2e
npm run e2e:ui                       # interactive runner
```

In CI the Playwright web server builds the app and starts it. Locally, Playwright reuses a server that is already listening on port 3000, and otherwise builds and starts one.

## Continuous integration

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on every pull request and on pushes to `main` and `master` (this repository's default branch is `master`). Node.js 22.

| Job                    | What it runs                                                                      |
| ---------------------- | --------------------------------------------------------------------------------- |
| Lint & type-check      | `npm run lint`, `npm run type-check`, `npm run format:check`                      |
| Unit & component tests | `npm run test:coverage -- --ci`, and uploads the coverage report                  |
| Build                  | `npm run build`, after lint and unit tests pass                                   |
| Playwright E2E         | `npx playwright install --with-deps`, then `npm run e2e`. Uploads the HTML report |

A pre-commit hook (Husky + lint-staged) runs ESLint and Prettier on staged files.

## Accessibility

The interface is built toward WCAG 2.2 Level AA.

- A skip link moves keyboard focus to `#main-content`.
- The navbar, main content, and footer are landmarks. Icon-only controls have accessible names, including the cart count.
- Checkout fields use visible labels, `aria-invalid`, and `aria-describedby` for errors. The stepper sets `aria-current="step"`.
- The product gallery is a tab list. Quantity changes use `aria-live="polite"`.
- The theme toggle exposes its pressed state. The revenue chart has an accessible name.
- Focusable controls use a visible focus ring.
- Framer Motion follows the operating system's reduced-motion setting.

ESLint, jest-axe, and the Playwright keyboard specs cover part of that. They are automated checks, and they are not a completed manual WCAG audit.

## Getting started

Install Node.js 22.12 or newer (MSW 3, used by the API tests, requires it), then:

```bash
git clone https://github.com/rmvenu2712/Nextail.git
cd Nextail
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`npm install` also sets up Husky. Optional: set `NEXT_PUBLIC_SITE_URL` to the public origin (for example `https://nextail-vert.vercel.app`) so Open Graph URLs resolve. It defaults to `http://localhost:3000`.

## Scripts

| Script          | Command                  |
| --------------- | ------------------------ |
| `dev`           | `next dev --turbopack`   |
| `build`         | `next build --turbopack` |
| `start`         | `next start`             |
| `lint`          | `eslint`                 |
| `type-check`    | `tsc --noEmit`           |
| `format`        | `prettier --write .`     |
| `format:check`  | `prettier --check .`     |
| `test`          | `jest`                   |
| `test:watch`    | `jest --watch`           |
| `test:coverage` | `jest --coverage`        |
| `e2e`           | `playwright test`        |
| `e2e:ui`        | `playwright test --ui`   |
