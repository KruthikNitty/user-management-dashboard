# User Management Dashboard

A React (Vite) web application to view, add, edit, and delete users, backed by the
[JSONPlaceholder](https://jsonplaceholder.typicode.com/) REST API.

Built for the Ajackus Frontend Engineer assignment.

## Tech Stack

- React 18 (Vite)
- Axios for HTTP requests
- Plain CSS (no UI framework)

## Setup & Run

1. Clone the repo:
   ```bash
   git clone <your-repo-url>
   cd user-management-dashboard
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser.

To create a production build:
```bash
npm run build
npm run preview
```

## Features

- **View** — fetches and displays all users from `/users` in a table (ID, First Name, Last Name, Email, Department)
- **Add** — modal form to create a new user (POST to `/users`)
- **Edit** — modal form pre-filled with existing data (PUT to `/users/:id`)
- **Delete** — confirmation modal before deleting (DELETE to `/users/:id`)
- **Search** — single search box matches across first name, last name, email, and department
- **Filter popup** — separate filters per field (first name, last name, email, department)
- **Sort** — click any column header to sort ascending/descending
- **Pagination** — numbered pagination with 10 / 25 / 50 / 100 results-per-page options
- **Client-side validation** — required fields and email format checked before submit
- **Error handling** — failed API calls show a dismissible error banner instead of crashing
- **Responsive layout** — usable on mobile, tablet, and desktop widths

## Assumptions

- **Data shape mismatch:** JSONPlaceholder's `/users` endpoint returns a single `name`
  field and has no `department` field. I split `name` into `firstName` / `lastName`
  on the first space, and mapped `company.name` to `department` since it's the
  closest available field. This mapping is handled in `src/hooks/useUsers.js`.
- **No real persistence:** JSONPlaceholder simulates successful POST / PUT / DELETE
  responses but does not actually store any changes server-side. To make the app
  feel functional, a successful API response triggers a corresponding local state
  update (add / update / remove from the in-memory user list), so the UI reflects
  changes for the current session even though a page refresh would reset to the
  original API data.
- **New user IDs:** Since JSONPlaceholder doesn't return a usable new ID for POST
  requests in a way that integrates with existing IDs, new users are assigned a
  client-side ID via `Date.now()`.

## Project Structure

```
src/
├── api/
│   └── userApi.js          # Axios calls (GET, POST, PUT, DELETE)
├── components/
│   ├── UserTable.jsx        # Table with sortable headers
│   ├── UserForm.jsx         # Add/Edit modal form with validation
│   ├── FilterPopup.jsx      # Per-field filter modal
│   ├── Pagination.jsx       # Page controls + page-size selector
│   ├── SearchBar.jsx        # Global search input
│   ├── ErrorBanner.jsx      # Dismissible error message
│   └── ConfirmDeleteModal.jsx
├── hooks/
│   └── useUsers.js          # Centralized state: fetch, search, filter, sort, paginate
├── pages/
│   └── Dashboard.jsx        # Composes everything together
├── App.jsx
└── App.css
```

## Challenges Faced

- JSONPlaceholder's data shape didn't match the assignment's required fields
  (First Name, Last Name, Department), so I had to transform the API response
  and explicitly document the mapping so it's clear what's "real" data vs. derived.
- Since the mock API doesn't persist changes, CRUD operations needed to be
  simulated by syncing local state with "successful" API responses, while still
  going through the actual network calls so error handling stays meaningful.
- Keeping search, filters, sorting, and pagination all consistent with each other
  (e.g., filtering should reset to page 1, sorting shouldn't break pagination)
  required centralizing all of that logic in one hook (`useUsers`) rather than
  spreading it across components.

## Improvements With More Time

- Add automated tests (Jest + React Testing Library) for the hook and key components
- Debounce the search input to avoid filtering on every keystroke
- Add optimistic UI updates with rollback on API failure
- Replace the error banner with proper toast notifications
- Persist local changes via `localStorage` so a refresh doesn't lose session edits
- Add loading skeletons instead of a plain "Loading..." text
