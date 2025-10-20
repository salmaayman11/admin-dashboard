# Admin Dashboard (Next.js)

This is an example admin dashboard extended from the Next.js starter. It demonstrates a small, responsive admin UI built with React, Tailwind CSS and Redux Toolkit.

## Features (short)

- Mock authentication with a `/login` page and a `Protected` wrapper component.
- Global state managed with Redux Toolkit (`authSlice`, `dataSlice`).
- Responsive data table with filtering, sorting and pagination.
- Export table to XLSX and PDF (client-side).
- Sales overview chart using `recharts`.

## Prerequisites

- Node.js 18+ (recommended)
- npm (or your preferred package manager)

## Setup & Run (Windows PowerShell)

1. Open a PowerShell prompt and change to the project folder:


2. Install dependencies. In this workspace there may be conflicting peer dependencies between packages and the existing React/Next versions. If you encounter peer dependency errors, install using `--legacy-peer-deps`:

```powershell
npm install --legacy-peer-deps
```

3. Start the dev server:

```powershell
npm run dev
```

Next will print the local URL (typically `http://localhost:3000`). If port 3000 is in use, Next will select the next available port (e.g., 3001).

## Quick usage

- Visit `/login` to sign in. Submitting the form dispatches a mocked `loginSuccess` action and redirects to the overview page.
- Use the table controls to search, sort and paginate the data. Export buttons generate XLSX and PDF files from the currently filtered dataset.

## Important files

- `app/login/page.jsx` — mock login page
- `components/Protected.jsx` — client wrapper that redirects to `/login` when not authenticated
- `components/DataTable.jsx` — table UI, sorting, filtering, pagination, exports
- `components/SalesOverviewChart.jsx` — Recharts area chart
- `store/store.js` and `store/slices/*.js` — Redux store and slices



## Implementation approach

This dashboard app was extended from the default Next.js starter to include a small, responsive admin interface focused on the following features:

- Authentication (mocked): a simple `/login` page dispatches a mock `loginSuccess` action into a Redux slice. The `Protected` component redirects unauthenticated users to the login page. The header shows Login/Logout depending on auth state.
- State management: Redux Toolkit powers global state with two slices:
	- `authSlice` — stores mock user and token, handles login/logout.
	- `dataSlice` — generates mock table rows and provides filter/sort/pagination state.
- Data table: `components/DataTable.jsx` implements client-side filtering, sorting, and pagination. It includes export buttons:
	- Export to XLSX using `xlsx` + `file-saver`.
	- Export to PDF using `jspdf` + `jspdf-autotable`.
- Charting: `components/SalesOverviewChart.jsx` uses `recharts` to display aggregated sales by date.
- Styling: Tailwind CSS utility classes are used for responsive design.

Files to look at
- `app/login/page.jsx` — mock login form
- `components/Protected.jsx` — redirects to `/login` when not logged in
- `components/DataTable.jsx` — table UI + exports
- `components/SalesOverviewChart.jsx` — Recharts area chart
- `store/slices/*.js` — Redux slices and `store/store.js`



