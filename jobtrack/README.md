# JobTrack – Job Application Tracker

#Live-webpage: https://jobtrack-eight-sigma.vercel.app/

React + Vite + Tailwind CSS + shadcn/ui-style components + React Router.

## Setup (from scratch)
```bash
npm create vite@latest jobtrack -- --template react
cd jobtrack
npm install react-router-dom lucide-react class-variance-authority clsx tailwind-merge @radix-ui/react-slot
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
# Optional: let the shadcn CLI manage components (answer: JavaScript, Zinc, CSS variables)
npx shadcn@latest init
npx shadcn@latest add button input card select badge textarea label
```
Or just run this finished project:
```bash
npm install
npm run dev
```

## Firebase Authentication setup
1. Install: `npm install firebase`
2. Go to https://console.firebase.google.com -> Add project.
3. Build -> Authentication -> Get started -> Sign-in method: enable **Email/Password** (and **Google** if you want the Google button).
4. Project settings -> Your apps -> add a **Web app** (`</>`) and copy the config values.
5. Copy `.env.example` to `.env` and paste the values. Restart `npm run dev`.
6. Authentication -> Settings -> Authorized domains: add your deployed domain later (`localhost` is already allowed).

Never commit `.env` (it is already in `.gitignore`).

## Folder structure
```
src/
  pages/        Login, Register, DashboardPage, AddApplicationPage, ApplicationDetailsPage
  context/      AuthContext.jsx (AuthProvider + useAuth)
  components/   PageShell, Navbar, ApplicationCard, AuthCard, LoadingScreen,
                ProtectedRoute, PublicRoute, ApplicationsRoutes
    ui/         shadcn/ui components (button, input, card, select, badge, textarea, label)
  lib/          firebase.js, authErrors.js, utils.js (cn), constants.js, validate.js
  data/         sampleApplications.js
  App.jsx       routes + state + localStorage + document.title
  main.jsx      BrowserRouter entry point
```