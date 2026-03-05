# Admin Dashboard — React + TypeScript + Tailwind + Vite ✅

A feature-rich admin dashboard built with **React**, **TypeScript**, **Tailwind CSS** and **Vite**. The project uses **Supabase** for authentication/data and lightweight local stores for state management.

---

## Technologies

- React + TypeScript
- Vite
- Tailwind CSS
- Supabase (auth + data)
- Lightweight local stores (Zustand-style)
- Vanilla CSS for some components

---

## Working features

- **Authentication**: Sign up, sign in, forgot password and protected routes (Supabase-backed).
- **Dashboard layout**: Responsive Sidebar, Topbar, PageWrapper and layouts for authenticated and auth pages.
- **Product management**: Product grid, product cards, product details, add/edit product modal, rating component and banner slider.
- **Orders & Inventory**: Order lists and Product stock pages (UI implemented).
- **Todos**: CRUD UI with local API, typed store and components (composer, list, item).
- **Favorites & Profile**: Favorites page, Profile dropdown and Profile modal.
- **Global modal & notifications**: Reusable global modal system and notifications UI.
- **Reusable UI system**: Button, Input, Checkbox, Select, Searchbar, Nav items and more.

---

## Quick start

1. Install dependencies:

```powershell
npm install
```

2. Add environment variables (create a `.env` file in the project root):

- `VITE_SUPABASE_URL` — your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — your Supabase anon key

3. Run the dev server:

```powershell
npm run dev
```

4. Build for production:

```powershell
npm run build
```

5. Preview production build:

```powershell
npm run preview
```

---

## Project layout (high level)

- `src/components` — Reusable UI components (Button, Input, Modals, Sidebar, Topbar)
- `src/pages` — Feature pages (Products, Orders, Todos, Auth, etc.)
- `src/layouts` — Auth and Dashboard layouts
- `src/services` — API service layer
- `src/store` — Local stores (auth, todos, modals, favorites)
- `src/supabase` — Supabase client initialization
- `src/types` — Domain types

---

## Notes & TODOs ⚠️

- **Testing:** No automated tests included yet — add Jest + React Testing Library for unit/integration tests.
- **Linting & CI:** Add ESLint + Prettier and configure a CI workflow (GitHub Actions) for quality checks.
- **Accessibility:** Audit components for ARIA attributes and keyboard navigation improvements.
- **Performance:** Add route-based code-splitting (React.lazy + Suspense) and virtualize long lists where needed.
- **Secrets:** Ensure keys & secrets are stored in environment variables and not committed.

---

## Suggested CV bullets

- Implemented Supabase authentication and protected routes in a React + TypeScript admin dashboard.
- Built a modular dashboard layout with reusable UI components, global modal architecture, and product management UI (listing, details, add/edit).
- Developed Todos CRUD feature with a typed local store and mock data utilities for development.

---

Contributions, issues, or questions are welcome — open a PR or issue.

