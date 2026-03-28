# React Todo App — Interview Task

A full-stack React + Redux application built for the fresher interview assessment.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| UI Framework | React 18 |
| State Management | Redux Toolkit + Redux Thunk |
| Routing | React Router v6 |
| Component Library | Ant Design 5 |
| HTTP Client | Axios |
| Auth | JWT via DummyJSON API |
| APIs | dummyjson.com |

---

## Features Implemented

### Step 1 — React App Setup
- CRA bootstrapped with clean folder structure
- Organized into `pages/`, `components/`, `store/`, `routes/`, `services/`, `utils/`

### Step 2 — Redux Configuration
- Redux Toolkit store with three slices: `auth`, `products`, `todos`
- Redux Thunk middleware (included by default in RTK) for async operations
- Structured selectors for all slices

### Step 3 — Authentication (Login & Register)
- Login page hitting `https://dummyjson.com/auth/login`
- JWT token stored in `localStorage` on success
- Error handling with user-friendly alerts
- Register page with form validation and simulated registration
- Protected routes — unauthenticated users are redirected to `/login`
- Logout clears token and user from state + localStorage

### Step 4 — Products List Page
- Fetches products from `https://dummyjson.com/products`
- Server-side pagination (limit/skip)
- Search functionality
- Data sourced from Redux store via selectors

### Step 5 — CRUD Operations (Todos & Products)
- **Create** — Add new todos and products via modal forms
- **Read** — Display all records with total count
- **Update** — Edit existing todos and products
- **Delete** — Remove records with confirmation popup
- Filter todos by All / Active / Completed
- Toggle todo completion with optimistic UI

### Step 6 — Git Repository
Push to GitHub and share the repo link.

---

## Project Structure

```
src/
├── components/
│   └── AppLayout.js        # Sidebar + header layout
├── pages/
│   ├── LoginPage.js        # Auth - Login
│   ├── RegisterPage.js     # Auth - Register
│   ├── DashboardPage.js    # Overview stats
│   ├── ProductsPage.js     # Products table + CRUD
│   └── TodosPage.js        # Todos CRUD
├── routes/
│   └── ProtectedRoute.js   # Auth guard
├── store/
│   ├── index.js            # Store configuration
│   └── slices/
│       ├── authSlice.js    # Auth state
│       ├── productsSlice.js # Products state
│       └── todosSlice.js   # Todos state
├── App.js                  # Root with routing
└── index.js                # Entry point
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# App runs at http://localhost:3000
```

### 
```
Username: emilys
Password: emilyspass
```

---

## Implementation Choices

- **Redux Toolkit** over plain Redux — reduces boilerplate, includes Immer and createAsyncThunk out of the box
- **Ant Design** — mature, feature-rich component library with table, form, modal support
- **Selectors** — all state access goes through dedicated selector functions for maintainability
- **JWT in localStorage** — persists auth across browser refreshes; token is restored on app init
- **Optimistic UI** — todo toggles update instantly in local state before API confirmation

---

## Challenges

- DummyJSON does not support real registration; simulated with mock data
- Token refresh not implemented (out of scope for demo)
- Server-side search works via `/products/search?q=` endpoint

---

Good luck with the interview!
