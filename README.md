# 📝 BlogApp — Frontend Developer Test

A responsive blog platform with authentication and full post CRUD, built to the test spec.

## Tech Stack

| Concern | Choice |
| --- | --- |
| Framework | **Next.js 14** (App Router) |
| Routing | **Next.js Router** |
| State Management | **Redux Toolkit** + react-redux |
| Auth | **JWT** (token in `localStorage`) |
| Styling | **TailwindCSS** |
| API | [JSONPlaceholder](https://jsonplaceholder.typicode.com) |

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Demo login

JSONPlaceholder has no real auth, so login is mocked against its `/users` list.
Use username **`Bret`** (any password). Registration accepts any valid input.

## Features

### 1. Authentication
- Login & register pages with form validation.
- JWT minted on success and stored in `localStorage`; rehydrated on reload.
- `useAuth` hook → `login`, `register`, `logout`, `isAuthenticated`, `user`, and redirect handling.

### 2. Blog Post Management
- Dashboard lists posts with loader & error states.
- Create, edit, delete posts.
- `usePosts` hook → fetch + `create` / `update` / `remove`.

### 3. Protected Routes
- `PrivateRoute` guard wraps `/dashboard` and `/posts/*`.
- Unauthorized users are redirected to `/login`.

### Bonus implemented
- ✅ Form validation (custom).
- ✅ Rich-text editor for post content (bold/italic/underline/lists/quote), XSS-sanitized on render.
- ✅ Infinite scroll on the dashboard (IntersectionObserver).
- ✅ Search **and** filter by category.
- ✅ Persisted light/dark theme.

## Project Structure

```
src/
  app/
    layout.js              Root layout + providers + navbar
    page.js                Landing page
    login/ register/       Auth pages
    dashboard/             Protected posts list
    posts/new/             Create post
    posts/[id]/edit/       Edit post
  components/              Navbar, PrivateRoute, PostForm, PostCard, Loader, ThemeToggle
  hooks/                  useAuth, usePosts
  store/                  Redux store + auth & posts slices
  lib/                    api.js (JSONPlaceholder), jwt.js (token helpers)
```
