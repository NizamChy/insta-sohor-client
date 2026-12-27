# Insta Sohor — Web Client

A social web app where people share posts with a photo, comment on each other's posts and save the ones they like.

**Live:** https://insta-sohor.web.app · **API:** [insta-sohor-server](https://github.com/NizamChy/insta-sohor-server)

## Features

- Sign up with email and password (with email verification) or with Google
- Create, edit and delete your own posts
- Comment on other people's posts
- Save posts to a wishlist
- Search by title, filter by category, load more as you go
- Featured list and a simple profile page
- Responsive layout for phone, tablet and desktop, with loading, empty and error states

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 18, Tailwind CSS 3, daisyUI |
| Routing and data | React Router 7 (route loaders, lazy pages) |
| Authentication | Firebase Authentication |
| Feedback | SweetAlert2, React Toastify |
| Build | Vite 6, ESLint |
| Hosting | Firebase Hosting |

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

| Name | Value |
| --- | --- |
| `VITE_apiKey` | Firebase `apiKey` |
| `VITE_authDomain` | Firebase `authDomain` |
| `VITE_projectId` | Firebase `projectId` |
| `VITE_storageBucket` | Firebase `storageBucket` |
| `VITE_messagingSenderId` | Firebase `messagingSenderId` |
| `VITE_appId` | Firebase `appId` |
| `VITE_API_URL` | Optional. API address; defaults to the live API. Use `http://localhost:5000` with a local server |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```
src/
├── components/   Reusable UI: header, post card and form, auth pieces, states
├── pages/        One folder per screen
├── layout/       Shared page frame
├── routes/       Routes, loaders and the private route guard
├── providers/    Authentication context
├── firebase/     Firebase setup and Google sign-in
├── constants/    Post categories
├── utils/        Small helpers
└── api.js        The one place that talks to the server
```

## Deployment

```bash
npm run build
firebase deploy --only hosting
```

## Roadmap

User profiles with usernames and photo upload, likes, follows and a personal feed, along with a move to TypeScript.

## Author

[Nizam Chowdhury](https://github.com/NizamChy)
