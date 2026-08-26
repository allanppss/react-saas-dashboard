# Acme SaaS Dashboard

A modern, production-grade SaaS dashboard built with React 18, TypeScript, Vite, and Tailwind CSS. Features simulated authentication, a fully mocked API via MSW, interactive charts, virtualized data tables, and comprehensive unit tests.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd react-saas-dashboard

# Install dependencies
npm install

# Copy the MSW service worker to /public
npx msw init public/ --save

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Demo Credentials

| Field    | Value              |
|----------|--------------------|
| Email    | `admin@demo.com`   |
| Password | `password123`      |

---

## Available Scripts

| Command                 | Description                              |
|-------------------------|------------------------------------------|
| `npm run dev`           | Start the Vite dev server                |
| `npm run build`         | Type-check and build for production      |
| `npm run preview`       | Preview the production build locally     |
| `npm run test`          | Run unit tests in watch mode (Vitest)    |
| `npm run test:coverage` | Run tests with V8 coverage report        |
| `npm run lint`          | Lint the source code with ESLint         |

---

## Tech Stack

| Category         | Library / Tool                              | Version |
|------------------|---------------------------------------------|---------|
| Framework        | [React](https://react.dev/)                 | 18.x    |
| Language         | [TypeScript](https://typescriptlang.org/)   | 5.x     |
| Build tool       | [Vite](https://vitejs.dev/)                 | 5.x     |
| Styling          | [Tailwind CSS](https://tailwindcss.com/)    | 3.x     |
| Routing          | [React Router DOM](https://reactrouter.com) | 6.x     |
| Global state     | [Zustand](https://zustand-demo.pmnd.rs/)    | 5.x     |
| Data fetching    | [TanStack Query](https://tanstack.com/query)| 5.x     |
| Mock API         | [MSW](https://mswjs.io/)                    | 2.x     |
| Charts           | [Recharts](https://recharts.org/)           | 2.x     |
| Forms            | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) | 7.x / 3.x |
| Windowing        | [TanStack Virtual](https://tanstack.com/virtual) | 3.x |
| Icons            | [Lucide React](https://lucide.dev/)         | latest  |
| Testing          | [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) | 2.x |

---

## Project Structure

```
react-saas-dashboard/
├── public/
│   ├── favicon.svg
│   └── mockServiceWorker.js          # MSW service worker (auto-generated)
├── src/
│   ├── assets/                        # Static assets (images, fonts)
│   ├── components/
│   │   ├── charts/
│   │   │   ├── ChannelDonutChart.tsx  # Recharts donut chart
│   │   │   ├── MonthlyBarChart.tsx    # Recharts grouped bar chart
│   │   │   └── RevenueAreaChart.tsx   # Recharts area chart
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx          # Root shell (sidebar + navbar + outlet)
│   │   │   ├── Navbar.tsx             # Top navigation bar
│   │   │   └── Sidebar.tsx            # Side navigation
│   │   └── ui/                        # Reusable primitive components
│   │       ├── __tests__/
│   │       │   ├── Badge.test.tsx
│   │       │   ├── Button.test.tsx
│   │       │   └── Input.test.tsx
│   │       ├── Avatar.tsx
│   │       ├── Badge.tsx
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Input.tsx
│   │       ├── Select.tsx
│   │       ├── Spinner.tsx
│   │       └── index.ts               # Barrel export
│   ├── features/
│   │   └── auth/
│   │       ├── __tests__/
│   │       │   └── useAuth.test.tsx
│   │       └── AuthContext.tsx         # Auth context + useAuth hook
│   ├── hooks/
│   │   ├── __tests__/
│   │   │   ├── useDebounce.test.ts
│   │   │   └── useLocalStorage.test.ts
│   │   ├── useDebounce.ts
│   │   ├── useLocalStorage.ts
│   │   └── useMediaQuery.ts
│   ├── lib/
│   │   ├── api.ts                     # Axios instance with interceptors
│   │   ├── queryClient.ts             # TanStack Query client config
│   │   └── utils.ts                   # Utility functions (cn, format*)
│   ├── mocks/
│   │   ├── browser.ts                 # MSW browser worker setup
│   │   ├── factories.ts               # Deterministic mock data generators
│   │   └── handlers.ts                # MSW request handlers (all routes)
│   ├── pages/
│   │   ├── __tests__/
│   │   │   └── LoginPage.test.tsx
│   │   ├── AnalyticsPage.tsx          # Bar chart + donut chart + period filter
│   │   ├── DashboardPage.tsx          # KPI cards + area chart + transactions
│   │   ├── LoginPage.tsx              # Auth form (React Hook Form + Zod)
│   │   ├── NotFoundPage.tsx           # 404
│   │   ├── SettingsPage.tsx           # Profile form + dark mode toggle
│   │   └── UsersPage.tsx              # Virtualized table (100 users)
│   ├── router/
│   │   ├── __tests__/
│   │   │   └── ProtectedRoute.test.tsx
│   │   ├── ProtectedRoute.tsx         # Auth guard component
│   │   └── index.tsx                  # createBrowserRouter config
│   ├── store/
│   │   ├── authStore.ts               # Zustand auth slice (persisted)
│   │   └── uiStore.ts                 # Zustand UI slice (dark mode, sidebar)
│   ├── test/
│   │   └── setup.ts                   # Vitest + Testing Library setup
│   ├── types/
│   │   └── index.ts                   # Shared TypeScript interfaces
│   ├── App.tsx                        # DarkModeSync component
│   ├── index.css                      # Global styles + Tailwind directives
│   └── main.tsx                       # React root + MSW bootstrapping
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## Authentication Flow

1. User submits the login form (`/login`)
2. MSW intercepts `POST /api/auth/login` and returns a fake JWT token
3. Token + user data are stored in Zustand (persisted to `localStorage`)
4. `ProtectedRoute` guards all dashboard routes — unauthenticated users are redirected to `/login`
5. Axios interceptor automatically attaches the token as `Authorization: Bearer <token>` on every request
6. `GET /api/auth/me` is called on mount to re-validate the session

---

## Mock API Endpoints (MSW)

| Method | Path                          | Description                   |
|--------|-------------------------------|-------------------------------|
| POST   | `/api/auth/login`             | Authenticate user             |
| GET    | `/api/auth/me`                | Get current user              |
| GET    | `/api/dashboard/stats`        | KPI metrics                   |
| GET    | `/api/dashboard/revenue`      | 30-day revenue time series    |
| GET    | `/api/dashboard/transactions` | Latest transactions           |
| GET    | `/api/analytics/monthly`      | Monthly revenue / expenses    |
| GET    | `/api/analytics/channels`     | Traffic channel distribution  |
| GET    | `/api/users`                  | Paginated user list (100 rows)|

---

## Testing

Tests are written with **Vitest** and **Testing Library** and run in a **jsdom** environment. MSW is configured in node mode for all test suites.

```bash
# Run all tests
npm run test

# Generate a coverage report
npm run test:coverage
```

### Test Coverage Areas

| File | What's Tested |
|------|--------------|
| `Button.test.tsx` | Variants, sizes, disabled state, loading state, click handler |
| `Badge.test.tsx` | All color variants, dot indicator |
| `Input.test.tsx` | Label, error, hint, aria-invalid, onChange, disabled |
| `useDebounce.test.ts` | Delay timing, rapid changes, default delay |
| `useLocalStorage.test.ts` | Get/set/remove, functional updater, persistence |
| `useAuth.test.tsx` | Login, logout, unauthenticated state, error boundary |
| `LoginPage.test.tsx` | Form rendering, validation errors, invalid credentials, successful login |
| `ProtectedRoute.test.tsx` | Redirect when unauthenticated, render when authenticated |

---

## Dark Mode

Dark mode is **enabled by default**. The preference is persisted in `localStorage` via Zustand.

- Toggle from the **top navbar** (sun/moon icon) or the **Settings** page
- Built with Tailwind's `dark:` class strategy (`class` strategy on `<html>`)

---

## ⚡ Performance

The **Users** page renders 100 rows using **TanStack Virtual**, which only mounts DOM nodes for rows visible in the viewport — keeping memory usage flat regardless of list size.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push to the branch: `git push origin feat/your-feature`
5. Open a Pull Request