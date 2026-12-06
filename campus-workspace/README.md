# Campus Workspace

A React single page application for the Department of Computer Science and Engineering (CSE-2340). Students sign in with a verified institutional `ac.bd` email and keep private notes in Cloud Firestore. It extends the earlier Secure Login Portal and Notes project.

**Live Application:** https://campus-workspace.vercel.app/

## Features

- Landing page, login, registration, dashboard, notes and 404 routes
- Email and password authentication restricted to `ac.bd` addresses (including subdomains such as `student@iiuc.ac.bd`)
- Automatic verification email on registration, with resend cooldown and a status refresh button
- Protected `/dashboard` and `/notes` routes with persistent auth state and redirect to login
- Note create, view, edit and delete, scoped to the signed-in user
- Debounced search, five sort modes, Today and Last 7 Days filters
- Dashboard metrics: total notes, notes this week, total words, average words, reading time
- Loading skeletons, empty states, mapped error messages and a missing-configuration alert
- Tailwind CSS, ShadCN/ui style primitives (Radix), lucide-react icons, holographic card styling on a dark-only theme

## Installation

```bash
npm install
cp .env.example .env
npm run dev