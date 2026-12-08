<div align="center">

<img src="docs/cover.png" alt="Souqly, an e-commerce admin dashboard" width="100%" />

# Souqly · E-commerce Admin Dashboard

A fast, bilingual admin panel for running an online store: orders, products, inventory and analytics in one place.

**[Live demo →](https://admin-dashboard-sigma-navy-63.vercel.app)** &nbsp;·&nbsp; Click **"Explore the live demo"** on the login page. No sign-up needed.

![React](https://img.shields.io/badge/React_18-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?logo=tailwindcss&logoColor=38BDF8)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?logo=chartdotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase_Auth-3FCF8E?logo=supabase&logoColor=white)

</div>

---

## Highlights

- **Every page works.** You can filter, sort, search, edit, export and change order status. None of it is mock UI.
- **One consistent dataset.** A seeded store with 16 products, 140 customers and 180 days of orders feeds every page, so the dashboard, orders, inventory and analytics totals all agree.
- **English and Arabic.** Full translations with a true right-to-left layout, mirrored charts and an Arabic typeface.
- **Responsive.** Collapsible sidebar on desktop, drawer navigation and scrollable tables on mobile.
- **Live demo mode.** Visitors explore with sample data. Their changes persist in their own browser and can be reset in one click.
- **Real authentication.** Sign up, sign in, password reset and protected routes with Supabase.

## Features

| Page | What it does |
| --- | --- |
| **Dashboard** | KPI cards with sparklines and period-over-period change, a revenue chart against the previous period, sales by category, top products, order status mix, low-stock alerts and recent orders. Switch between 7, 30 and 90 days. |
| **Orders** | Status tabs with counts, search, channel and date filters, sortable columns, pagination and CSV export. An order drawer shows progress steps, customer, items, VAT and totals, with actions to accept, ship, deliver or cancel. |
| **Products** | Grid or table view, filters by category and stock, sorting, and an add/edit drawer with validation and a live margin preview. Products can be deleted after confirmation. |
| **Product details** | 90-day sales KPIs, a units-per-day chart and recent orders that include the product. |
| **Inventory** | Units and stock value, stock bars with the reorder point, *days of cover* based on recent sales velocity, quick ± adjustments and one-click restock. |
| **Analytics** | Revenue vs. gross profit, revenue by channel, orders by weekday, top cities, automatic insights and a product performance table. Export to CSV or a PDF report. |
| **Tasks** | A team to-do list with progress, filters, inline editing and animations. |

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/dashboard.png" alt="Dashboard" /><br/><sub><b>Dashboard</b></sub></td>
    <td width="50%"><img src="docs/screenshots/analytics.png" alt="Analytics" /><br/><sub><b>Analytics</b></sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/orders.png" alt="Orders" /><br/><sub><b>Orders</b> with filters and status tabs</sub></td>
    <td><img src="docs/screenshots/order-drawer.png" alt="Order drawer" /><br/><sub><b>Order details</b> with status actions</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/products.png" alt="Products" /><br/><sub><b>Products</b>, grid view</sub></td>
    <td><img src="docs/screenshots/product-form.png" alt="Add product" /><br/><sub><b>Add / edit product</b> with validation</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/inventory.png" alt="Inventory" /><br/><sub><b>Inventory</b> with days of cover and restock</sub></td>
    <td><img src="docs/screenshots/product-details.png" alt="Product details" /><br/><sub><b>Product details</b></sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/dashboard-ar.png" alt="Arabic dashboard" /><br/><sub><b>Arabic, right-to-left</b></sub></td>
    <td><img src="docs/screenshots/login.png" alt="Login" /><br/><sub><b>Login</b> with one-click demo</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/mobile-dashboard.png" alt="Mobile dashboard" width="260" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile-orders.png" alt="Mobile orders" width="260" />
</p>

## Tech stack

- **React 18 + TypeScript**, built with **Vite**
- **Tailwind CSS** with a small design system (tokens plus shared card, button, input, table and badge classes)
- **Chart.js** via `react-chartjs-2`, with custom tooltips, a crosshair and RTL-aware axes
- **Zustand** for state (auth, language, modals and demo edits, persisted to `localStorage`)
- **i18next** for English and Arabic, with translations loaded on demand
- **Supabase** for authentication
- **Framer Motion**, **lucide-react**, **jsPDF**

## Getting started

```bash
npm install
```

Create a `.env` file in the project root with your Supabase project values:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY=your-publishable-key
```

```bash
npm run dev       # start the dev server
npm run build     # type-check and build for production
npm run preview   # preview the production build
```

## Project structure

```
src/
├─ components/     shell (Sidebar, Topbar, DemoBanner, modals)
│  └─ ui/          shared UI: Drawer, Pagination, badges, Sparkline, …
├─ pages/          Home, OrderLists, Products, ProductDetails, ProductStock,
│                  Analytics, Todos, auth pages
├─ layouts/        dashboard and auth layouts
├─ lib/
│  └─ storeData.ts seeded store dataset and metric helpers
├─ store/          Zustand stores (auth, language, demo edits, …)
├─ styles/         Tailwind layers and component classes
└─ supabase/       Supabase client and auth helpers
public/locales/    en and ar translation files
```

## About

Designed and built by **Moutaz Mahmoud**, a front-end developer focused on React, TypeScript and clean, usable interfaces.
