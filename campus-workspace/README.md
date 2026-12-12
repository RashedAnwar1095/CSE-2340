# Campus Workspace

A React single page application for the Department of Computer Science and Engineering (CSE-2340). Students sign in with a verified institutional `ac.bd` email and keep private notes in Cloud Firestore. It extends the earlier Secure Login Portal and Notes project.

**Live site:** [https://campus-workspace.vercel.app/](https://campus-workspace.vercel.app/)

## Features

- Landing page, login, registration, dashboard, notes and 404 routes
- Email and password authentication restricted to `ac.bd` addresses (including subdomains such as `student@iiuc.ac.bd`)
- Automatic verification email on registration, with resend cooldown and a status refresh button
- Protected `/dashboard` and `/notes` routes with persistent auth state and redirect to login
- Note create, view, edit and delete, scoped to the signed-in user
- Three entry types in the same `notes` collection: plain notes, code snippets (with language and copy button) and saved resource links
- Filter by type (All, Notes, Code, Resources) alongside search, date and sort
- Debounced search, five sort modes, Today and Last 7 Days filters
- Dashboard metrics: total notes, notes this week, total words, average words, reading time
- Loading skeletons, empty states, mapped error messages and a missing-configuration alert
- Tailwind CSS, ShadCN/ui style primitives (Radix), lucide-react icons, holographic card styling on a dark-only theme

## How code and resources are stored

The schema stays at four fields. A code snippet is saved in `content` as a fenced block (the language follows the opening fence). A resource is saved in `content` as a link on the first line, followed by an optional description. The app reads these formats back to show the right layout. Links are opened only if they start with http or https.

## Installation

```bash
npm install
cp .env.example .env
npm run dev
```

## Environment variables

Fill `.env` with the values from Firebase Console > Project settings > Your apps > Web app:

```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

`.env` and `.env.local` are git-ignored. Never commit them or include them in the submission ZIP.

## Firebase configuration

1. Create a Firebase project and add a Web app.
2. Authentication > Sign-in method: enable Email/Password.
3. Authentication > Settings > Authorized domains: add your deployed domain.
4. Firestore Database: create a database in production mode.
5. Collection `notes` is created automatically. Documents hold only `title`, `content`, `userId` and `createdAt`.

### Composite index

The notes query uses `where('userId', '==', uid)` with `orderBy('createdAt', 'desc')`. Firestore requires a composite index:

- Collection: `notes`
- Fields: `userId` Ascending, `createdAt` Descending

On first run the browser console prints a link that creates it, or add it manually under Firestore > Indexes.

### Security rules

Copy `firestore.rules` into Firestore > Rules and publish, or run `firebase deploy --only firestore:rules`. The rules require authentication, a verified email, an `ac.bd` address and document ownership, enforce the four-field schema, keep `userId` and `createdAt` immutable on update, and deny every other path.

## Deployment

Build with `npm run build`; output goes to `dist`.

- Vercel: import the repository, add the six `VITE_FIREBASE_*` variables, deploy. `vercel.json` rewrites all routes to `index.html`.
- Netlify: build command `npm run build`, publish directory `dist`, add the variables. `public/_redirects` handles SPA routing.

The deployed version is hosted on Vercel at [https://campus-workspace.vercel.app/](https://campus-workspace.vercel.app/).

After deploying, test registration, email verification, login, refresh on `/dashboard` and `/notes`, note CRUD and sign-out on the live URL.
