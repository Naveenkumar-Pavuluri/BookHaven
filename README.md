# BookHaven — Mini Product Showcase Website

A responsive, SEO-optimized book showcase built with Next.js (App Router) and TypeScript. Live demo: https://book-haven-olive.vercel.app/ | Repository: https://github.com/Naveenkumar-Pavuluri/BookHaven
---

## Table of Contents

- [Project Setup Instructions](#project-setup-instructions)
- [Features Implemented](#features-implemented)
- [Architectural Decisions](#architectural-decisions)
- [AI Tools/Platforms Utilized During Development](#ai-toolsplatforms-utilized-during-development)
- [Assumptions and Limitations](#assumptions-and-limitations)

---

## Project Setup Instructions

### Prerequisites
- Node.js 18.17 or later
- pnpm (project uses `pnpm-lock.yaml`)

### Local development

```bash
# Clone the repository
git clone https://github.com/Naveenkumar-Pavuluri/BookHaven.git
cd BookHaven

# Install dependencies
pnpm install

# Run the development server
pnpm dev
```

The app runs at `http://localhost:3000`.

### Build for production

```bash
pnpm build
pnpm start
```

### Environment variables

None required. This project uses static JSON data and mock authentication — there is no external API or database to configure.

### Deployment

Deployed on Vercel with automatic CI/CD: every push to `main` triggers a production build via Vercel's GitHub integration. No manual deployment steps or environment configuration were needed beyond connecting the repository.

---

## Features Implemented

### Pages
- **Home** — Hero section with primary CTA, a Featured Books grid, and a "Shop by Category" section linking into pre-filtered product listings.
- **Product Listing** (`/products`) — Full catalog with:
  - Live text search across title and author
  - Category filter (single-select)
  - Sort by: Featured, Price (low–high / high–low), Highest Rated
  - "In stock only" toggle
  - Result count feedback and an empty-state message when filters return nothing
  - Deep-linkable via `?category=` query param (e.g. clicking a Home page category card lands here pre-filtered)
- **Product Detail** (`/products/[slug]`) — Cover image, title, author, star rating, price (with strikethrough original price and discount badge where applicable), stock status, full description, quantity stepper, Add to Cart, and a specifications table (ISBN, page count, language, publisher, year, format).
- **Cart** (`/cart`) — Line items with quantity adjustment and removal, order summary with subtotal, a free-shipping threshold rule, and total. Empty-cart state with a link back to browsing.
- **Login / Guest Handling** (`/login`) — Email/password form with validation feedback, and a distinct "Continue as Guest" path. Both states persist across page reloads and are reflected in the header (logged-in name + logout, or "Browsing as guest" + logout).
- **About Us** (`/about`) — Brand story and value proposition sections.
- **Contact Us** (`/contact`) — Contact form with client-side validation and a success state, plus static contact details.

### Cross-cutting features
- Fully responsive layout (desktop, tablet, and phone breakpoints), including a collapsible mobile nav and stacking filter controls on narrow screens.
- Persistent cart and auth state via `localStorage`, hydrated safely on the client to avoid SSR mismatches.
- Global header cart badge showing live item count.
- SEO metadata (unique title + description) on every route, plus Open Graph tags on product detail pages.
- Semantic HTML throughout: `<main>`, `<section aria-labelledby>`, `<article>`, one `<h1>` per page, consistent heading hierarchy.

---

## Architectural Decisions

**Framework & routing**
Built entirely on the Next.js App Router (not Pages Router). Route folders (`app/products`, `app/cart`, `app/login`, `app/about`, `app/contact`, `app/products/[slug]`) sit alongside non-routing folders (`components`, `context`, `data`, `lib`, `types`) inside `app/`. Any folder without a `page.tsx` is not treated as a route, so this mixed structure is valid — it was adopted because the project's `tsconfig.json` alias (`@/*`) and initial scaffold (`pnpm create next-app@latest --yes`) did not include a `src/` directory.

**Styling**
SCSS Modules (`*.module.scss`) were used instead of Tailwind CSS, which is the framework default. Tailwind and its PostCSS plugin were explicitly removed after project creation in favor of Sass, to match a component-scoped, nested-selector styling approach (selectors mirror DOM depth rather than a flat BEM naming convention). Global design tokens (colors, fonts) are defined once as CSS custom properties in `globals.scss` and consumed across all modules.

**State management**
- **Cart state**: React Context + `useReducer` (`CartContext`). A reducer was chosen over multiple `useState` calls because cart operations (add, remove, update quantity, clear) are related state transitions best modeled as explicit, predictable actions. State hydrates from `localStorage` in a `useEffect` after mount (not during render) to avoid server/client markup mismatches, then persists on every change.
- **Auth state**: React Context (`AuthContext`) tracking two independent booleans/values an authenticated `user` object and an `isGuest` flag rather than a single tri-state union, so that `isAuthenticated` (`user` present OR guest) reads clearly at call sites like the header and route guards.

**Data layer**
Product data is static JSON (`data/books.json`), typed against a `Book` interface. It's imported directly into Server Components (Home, Product Listing shell, Product Detail) so initial HTML is fully rendered server-side no client-side fetch/loading spinner for the product catalog itself. Client-side filtering/sorting on the Listing page operates over this same in-memory array.

**Server vs. Client Component boundaries**
Each page that needs both SEO metadata and interactivity is split into a Server Component shell (owns `metadata`/`generateMetadata`, renders the `<h1>` and top-level semantic structure) and a Client Component child (owns `useState`, event handlers, and context consumption). This applies to the Product Listing page (`page.tsx` + `ProductListingClient.tsx`), Product Detail page (`page.tsx` + `ProductDetailClient.tsx`), Cart page (`page.tsx` + `CartClient.tsx`), and Contact page (`page.tsx` + `ContactFormClient.tsx`). The Product Listing page additionally wraps its client child in `<Suspense>`, required because it reads `useSearchParams()`.

**Component reusability**
`ProductCard` and `ProductGrid` are shared between the Home page's Featured section and the full Product Listing page, with `ProductGrid` accepting a `columns` prop so the Featured section (5 items) and full listing (4-column default) can each control their own layout without duplicating grid logic.

**SEO**
- Static `metadata` exports for fixed pages; `generateMetadata` for the dynamic product detail route (per-book title/description/OG data).
- `generateStaticParams` pre-renders every product detail page at build time (SSG) rather than resolving books client-side.
- Root layout defines a title template (`%s | BookHaven`) so every page's title is consistent without repeating the brand name manually.
- One `<h1>` per page; logical `<h2>`/`<h3>` nesting for subsections; `aria-labelledby` sections instead of unlabeled `<div>`s.

**Images**
`next/image` is used throughout for automatic optimization, `sizes` hints, and layout stability (`fill` + `aspect-ratio` containers). Since no licensed cover art was available, all product, hero, and about-page imagery uses `placehold.co` (configured via `remotePatterns` in `next.config.ts`), requested in PNG format specifically to avoid Next.js's SVG-optimization restriction (`dangerouslyAllowSVG`), which is intentionally left disabled for security reasons.

---

## AI Tools/Platforms Utilized During Development

**Claude (Anthropic)** was used as the primary development assistant throughout this project, in an iterative, file-by-file collaborative workflow:
- Scaffolding the component architecture (routing structure, Context providers, reusable component boundaries) before any code was written.
- Generating all TypeScript types, static mock data (`books.json`), utility functions, page components, and SCSS modules.
- Debugging real issues encountered during development, including:
  - A `tsconfig.json` path-alias mismatch (`@/*` pointing at a nonexistent `src/` directory) causing "Cannot find module" errors — diagnosed from a shared editor screenshot.
  - A Tailwind → Sass migration mid-project, restructuring styling approach and removing unused dependencies.
  - Next.js `next/image` failures caused by `placehold.co` serving SVG by default (`dangerouslyAllowSVG` restriction), resolved by requesting PNG output instead of disabling the security flag.
  - A stale/incorrect image URL for one product entry, traced via terminal error logs.
  - Layout bugs: an uneven Featured Products grid (5 items wrapping to two rows), filter controls wrapping unnecessarily on desktop, and a mobile-width overflow of the "In stock only" filter.
  - A missing "Log out" affordance for guest users, identified through manual UI testing.
- Producing this README.

All code was reviewed, tested locally, and adjusted based on actual browser/terminal output rather than accepted unverified.

---

## Assumptions and Limitations

- **No real backend.** All product data is static JSON bundled with the app; there is no database, live inventory, or order-processing system.
- **Authentication is mocked.** The login form accepts any syntactically valid email and a password of 4+ characters no account is actually created or persisted server-side, and no password is verified against real credentials. This is disclosed to the end user directly on the login form, not just in code comments.
- **Checkout is not implemented.** The Cart page's "Proceed to Checkout" button is intentionally disabled the spec covers cart management, not a payment flow.
- **Contact form does not send email.** Submission is simulated client-side (shows a success state); no message is actually transmitted anywhere.
- **Cover images are placeholders**, not licensed book cover art. All images are generated on-demand via `placehold.co` rather than downloaded/licensed assets, since no image sourcing was in scope for this assessment.
- **Star ratings render as whole stars only** (rounded via `Math.round`), not partial/half-star fills.
- **Filter state is not synced to the URL** beyond the initial `?category=` deep link from the Home page searching or changing filters after landing on the Listing page does not update the address bar, so filtered views aren't independently shareable via URL at this time.
- **Client-side filtering/sorting** operates over the full static dataset in the browser; this approach does not scale to a paginated, server-side product catalog and would need to be re-architected (e.g. server-side query params + data fetching) for a real backend.
