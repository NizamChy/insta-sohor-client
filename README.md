# Insta Sohor — Web Client

A social web app where people share posts with a photo, comment on each other's posts and save the ones they like.

**Live:** https://insta-sohor.web.app · **API:** [insta-sohor-server](https://github.com/NizamChy/insta-sohor-server)

## Features

- Sign up with email and password (with email verification) or with Google
- A feed of text and photo posts: create, edit and delete your own
- Like and comment on posts
- Follow people and see their posts in a Following tab
- Save posts to a wishlist
- Search posts, load more as you go
- Profiles: a username, bio and photo, with a public page at `/u/username`
- Responsive layout for phone, tablet and desktop, with loading, empty and error states

## Tech stack

| Area              | Tools                                                                         |
| ----------------- | ----------------------------------------------------------------------------- |
| Language          | TypeScript (strict)                                                           |
| UI                | React 18, Tailwind CSS 3, shadcn-style components on Radix UI, Sonner, Lucide |
| Data              | TanStack Query                                                                |
| Forms             | React Hook Form with Zod                                                      |
| Routing           | React Router 7 (lazy pages)                                                   |
| Authentication    | Firebase Authentication                                                       |
| Quality           | ESLint, Prettier, Vitest, GitHub Actions                                      |
| Build and hosting | Vite 6, Firebase Hosting                                                      |

## Architecture

```
Browser ── React app (Firebase Hosting)
   │
   ├── Firebase Authentication ── issues an ID token
   │
   └── REST API (Vercel) ── verifies the token ── MongoDB Atlas
```

The client never decides who owns something: it sends the Firebase ID token and the server does the checks.

## Getting started

Requirements: Node.js 20 or newer, a Firebase project with Email/Password and Google sign-in enabled.

```bash
git clone https://github.com/NizamChy/insta-sohor-client.git
cd insta-sohor-client
npm install
npm run dev        # http://localhost:5173
```

### Environment variables

Create `.env.local` with your Firebase web app configuration:

| Name                     | Value                                                                                            |
| ------------------------ | ------------------------------------------------------------------------------------------------ |
| `VITE_apiKey`            | Firebase `apiKey`                                                                                |
| `VITE_authDomain`        | Firebase `authDomain`                                                                            |
| `VITE_projectId`         | Firebase `projectId`                                                                             |
| `VITE_storageBucket`     | Firebase `storageBucket`                                                                         |
| `VITE_messagingSenderId` | Firebase `messagingSenderId`                                                                     |
| `VITE_appId`             | Firebase `appId`                                                                                 |
| `VITE_API_URL`           | Optional. API address; defaults to the live API. Use `http://localhost:5000` with a local server |

## Scripts

| Command             | What it does                                               |
| ------------------- | ---------------------------------------------------------- |
| `npm run dev`       | Start the dev server                                       |
| `npm run lint`      | Check the code with ESLint                                 |
| `npm run format`    | Format the code with Prettier (`format:check` only checks) |
| `npm run typecheck` | Check types with TypeScript                                |
| `npm test`          | Run the unit tests                                         |
| `npm run build`     | Type check, then build for production into `dist/`         |
| `npm run preview`   | Serve the production build locally                         |

CI runs lint, format check, type check, tests and build on every pull request and push to `main`.

## Project structure

```
src/
├── app/           Entry point, router, layout and error page
├── features/      One folder per feature: its pages, components, API calls and queries
│   ├── auth/
│   ├── posts/
│   ├── comments/
│   ├── wishlist/
│   ├── profile/
│   └── feed/
├── components/
│   ├── ui/        Reusable building blocks: button, form field, dialog, states
│   └── layout/    Navbar, footer, not-found page
└── lib/           API client, Firebase setup, query client, helpers
```

## Deployment

```bash
npm run build
firebase deploy --only hosting
```

## Roadmap

Photo and text posts, likes, follows and a personal feed.

## Roadmap

Live today: profiles, photo and text posts, likes, comments, follow and a Following feed.

Planned next, in this order:

1. **Safety:** report posts, comments and profiles; a moderation page for the admin; block people.
2. **Privacy and account:** privacy policy and terms; delete your own account with everything in it.
3. **Finding people:** search by name or username; follow straight from a post.
4. **Notifications:** likes, comments and new followers.

## Author

[Nizam Chowdhury](https://github.com/NizamChy)
