# Frisbii Subscription Client

A single-page application built with Angular 21 that provides a customer management interface on top of the Frisbii subscription API. It allows operators to search customers, browse paginated results with infinite scroll, and drill into individual customer details and subscriptions.

---

## Environment Requirements

| Tool | Required Version |
|------|-----------------|
| Node.js | >= 20.x |
| npm | >= 10.x (ships with Node 20) |
| Angular CLI | 21.x 

> The project locks its package manager to `npm@10.8.2` via the `packageManager` field in `package.json`.

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone <repository-url>
cd frisbii-subscription-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the environment

The API base URL and private key are configured in `src/environments/environment.ts`. 

```ts
export const environment = {
  production: false,
  baseApiUrl: 'https://api.frisbii.com/v1',
  privateKey: 'YOUR_PRIVATE_KEY',
};
```

Replace `privateKey` with your own Frisbii API private key if needed. The key is injected as a `Basic` `Authorization` header on every outgoing request via `auth-interceptor.ts`.

> **Note:** Do not commit real credentials. Consider moving sensitive values to a `.env` file and loading them at build time for production use.

### 4. Run the development server

```bash
npm start
# or
npx ng serve
```

The app will be available at `http://localhost:4200`. It redirects `/` to `/customers` automatically.

### 5. Build for production

```bash
npm run build
```

Output is written to `dist/`.

### 6. Run the tests

```bash
npm test
```

### 7. Format the code

```bash
npm run format
npm run format:check
```
---

## Application Overview

| Route | Description |
|-------|-------------|
| `/customers` | Customer list with search-by-handle and infinite scroll |
| `/customer/:handle` | Customer detail — subscriptions, invoices, contact info, KPIs |
| `**` | 404 not-found page |

---

## Features

### 1. Customer List View

Displays a paginated table of customers with the following columns:

| Column | Description |
|--------|-------------|
| Handle | Unique customer identifier |
| First Name | Customer's first name |
| Email | Customer's email address |
| Company | Associated company name |
| Created At | Account creation date |

**Search**
- Search customers by handle using three modes selectable via radio buttons: *Contains*, *Prefix*, *Exact*
- Input is debounced by 300 ms to avoid unnecessary API calls
- Switching the search mode resets the list and re-fetches from the first page

**Infinite scroll**
- A custom `IntersectionObserver` directive appends a sentinel element at the bottom of the list and fires a `scrolledToEnd` event when it enters the viewport
- The next page is fetched automatically; results are appended to the existing list
- Scroll is disabled while a request is in-flight or when there are no more pages

**Loading & error states**
- A spinner is shown while any request is pending
- On error, an `ErrorBox` component displays the error message in place of the table

---

### 2. Customer Detail View

Navigating to `/customer/:handle` shows a full breakdown of a customer.

**Header**
- Avatar showing initials (computed from the customer's full name)
- Full name (title-cased), handle, and total subscription count

**Contact information**
- Email, company, address, city, country, and account creation date displayed as labelled key-value pairs

**KPI summary row**
Eight at-a-glance metrics displayed as cards:

| Metric | Format |
|--------|--------|
| Settled Invoices | Count |
| Settled Amount | Currency |
| Pending Invoices | Count |
| Failed Invoices | Count |
| Active Subscriptions | Count |
| Cancelled Subscriptions | Count |
| On Hold Subscriptions | Count |
| Expired Subscriptions | Count |

**Invoices table**

Each row shows:

| Column | Details |
|--------|---------|
| Handle | Invoice identifier |
| State | Color-coded badge (see below) |
| Amount | Formatted with currency |
| Created date | Formatted as "dd MMM yyyy" |

Invoice state badges:

| State | Color |
|-------|-------|
| created | Dark blue |
| pending | Dark amber |
| settled | Dark teal |
| authorized | Dark purple |
| failed | Dark red |
| *(anything else)* | Dark gray ("unknown") |

**Subscriptions table**

Each row shows:

| Column | Details |
|--------|---------|
| Handle | Subscription identifier |
| State | Color-coded badge (see below) |
| Plan handle | Associated plan identifier |
| Created date | Formatted as "dd MMM yyyy" |
| Action | Context-aware button (see below) |

Subscription state badges:

| State | Color |
|-------|-------|
| active | Green (with pulse animation) |
| cancelled | Dark brown |
| expired | Dark slate |
| on_hold | Dark yellow |
| *(anything else)* | Dark gray ("unknown") |

Subscription action buttons:

| Current state | Button label | API action |
|--------------|--------------|------------|
| active | Pause | Put on hold |
| on_hold / cancelled / expired | Unpause | Reactivate |

Actions use optimistic UI — the row updates immediately and reverts if the API call fails.

**Loading & error states**
- A spinner is shown while customer data is loading
- `ErrorBox` is displayed if the request fails, with the API error message

---

### 3. Navigation & Layout

- Persistent top navigation bar with links to **Home** and **Customers**
- Active route is highlighted with a distinct style via Angular's `routerLinkActive` directive
- All routes are lazy-loaded for faster initial page load
- Invalid routes fall through to a dedicated **404 Not Found** page
- Global toast notifications (bottom-right) surface API errors with auto-dismiss:
  - Error toasts dismiss after 6 s
  - Success/neutral toasts dismiss after 4 s
- All HTTP requests are automatically retried up to 2 times (with exponential back-off) on network failures or 5xx responses

---

## Challenges Faced

### 1. Infinite scroll without a third-party library
**Challenge:** Implementing infinite scroll that feels native without adding a dependency.

**Solution:** Built a custom `InfiniteScrollDirective` using the browser's `IntersectionObserver` API. The directive appends a sentinel `<div>` at the bottom of the scrollable container and emits a `scrolledToEnd` event when the sentinel enters the viewport. The `margin` input lets callers trigger the load before the user actually reaches the bottom (default 200 px lookahead), giving a seamless experience.

### 2. Coordinating search + variation + pagination as one reactive stream
**Challenge:** The customer list has three independent inputs — the search query, the search variation (radio buttons), and the "load next page" trigger — all of which affect the same paginated API call. Keeping these in sync without race conditions or stale data required careful RxJS design.

**Solution:** Used two separate pipelines. The first uses `combineLatest([query$, variation$])` with `switchMap` to react to query/variation changes, resetting the list and cursor on each emission. The second reacts to explicit `loadMore$` subject emissions, reading the current query/variation/cursor via `untracked()` signals to append the next page without triggering reactive re-subscriptions.

### 3. Retry logic with selective back-off
**Challenge:** Network blips and transient server errors should be retried automatically, but client errors (4xx) should surface immediately.

**Solution:** The global `errorInterceptor` uses RxJS `retry` with a custom `delay` function. It only retries when the status is `0` (network failure) or `>= 500`. For anything else it throws immediately. Retries use a `timer(1000 * retryCount)` back-off, so the first retry waits 1 s and the second waits 2 s.

---

## AI Assistance

**AI used for:** 
- Generating the initial README outline and content based on the project description
- Suggesting improvements for refactoring.
- Writing descriptive commit messages 
