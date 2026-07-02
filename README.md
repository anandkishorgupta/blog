# 📝 BlogApp — Frontend Developer Test

A responsive blog platform with authentication and full post CRUD.

## Live Demo

**Application:** https://blogg-hy7u.onrender.com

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

## 📸 Screenshots

| Home | Dashboard |
|------|-----------|
| ![](./docs/home.png) | ![](./docs/dashboard.png) |

| Login | Register |
|------|----------|
| ![](./docs/login.png) | ![](./docs/register.png) |

| Create Post | Filter |
|------------|--------|
| ![](./docs/createPost.png) | ![](./docs/filter.png) |

| Dark Theme |
|------------|
| ![](./docs/darktheme.png) |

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
