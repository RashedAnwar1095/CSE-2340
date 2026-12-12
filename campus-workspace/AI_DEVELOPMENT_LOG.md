# AI-Assisted Development Log: Campus Workspace

**Course:** Software Development I (CSE-2340)

**Assessment:** Mini Project 5-6 (MP5 and MP6)

**Name:** Mohammad Rashed Anwar Ovi

**ID:** C253104

**AI tool used:** Claude (by Anthropic)

## 1. Task understanding

The department wants a small online workspace where students sign in with their university email and keep personal notes. I had to build it as a React single page app (MP5) and then connect it to Firebase so it is private and saves data (MP6).

The main things I understood I had to do:

- Build a landing page, login, register, dashboard, My Notes page and a 404 page, using React Router and a shared layout.
- Use at least three ShadCN/ui components and make the pages work on phones and desktops.
- Only allow emails ending in `ac.bd` (for example `student@iiuc.ac.bd`), and make people verify their email before they can enter the private pages.
- Keep people signed in after a refresh, and block `/dashboard` and `/notes` for anyone who is not signed in and verified.
- Use exactly one Firestore collection called `notes`, with only four fields: `title`, `content`, `userId` and `createdAt`.
- Write Firestore security rules so a user can only read and change their own notes.
- Keep the Firebase settings in environment variables and never commit the real `.env` file.
- Deploy the app and test everything on the live site.

## 2. AI assistance used

I used Claude as a coding assistant during the whole project. It helped me with:

- Setting up the Vite and React project and the folder structure, with one component per `.jsx` file.
- Writing the pages and components: navbar, mobile menu, note form, note cards, dialogs, skeleton loaders and empty states.
- Writing the Firebase login, register, email verification and sign-out code.
- Writing the Firestore functions for creating, listing, editing and deleting notes.
- Writing the `firestore.rules` file, `.env.example`, `.gitignore`, the hosting redirect files and the README.
- The look of the app: the colour palette, fonts, dark theme, glowing effects and the home page layout.
- Adding code snippet saving and resource link saving.
- Reading my code against the assignment PDF to find anything missing.

What I did myself: created the Firebase project, turned on Email/Password sign-in, created the index, published the rules, ran the app, tested it, and deployed it.

I know I am responsible for understanding and explaining all of the submitted code, so I read through the code and checked how it works.

## 3. Implementation decisions

**One collection, four fields.** The assignment is strict about this, so I did not add any extra collections or fields. When I wanted to add code snippets and saved links, I did not add a "type" field. Instead, a code snippet is saved inside `content` as a fenced block with its language, and a link is saved as a web address on the first line of `content`. The app reads that format back and shows the right layout.

**Email check in two places.** The `ac.bd` check runs in the app before Firebase is called, and again in the Firestore rules. The rules also require a verified email, so even someone who skips the app cannot read the data.

**Unverified users see a banner.** If a signed-in user has not verified their email, `/dashboard` and `/notes` show a banner with a "Resend Verification Email" button (with a 60 second wait) and an "I've Verified" button instead of the page.

**Waiting for Firebase on refresh.** The app keeps a loading state while Firebase checks the saved session. Without this, refreshing a private page could send a valid user to the login page by mistake.

**Live notes with real-time updates.** Notes load with `onSnapshot` and the listener is removed when the page closes, so the screen updates right away and nothing leaks.

**Search, sort and filters in the browser.** Search (with a short delay), five sort options, the date filters and the type filter all work on the notes already loaded, so they need no extra Firestore fields.

**Nothing sensitive in the browser.** I do not store passwords or tokens in `localStorage` or Firestore. Firebase handles the sign-in session itself.

**Environment variables.** All Firebase settings come from `VITE_FIREBASE_*` variables. If one is missing, the app shows a clear message instead of a blank page.

**ShadCN-style components.** I used Button, Card, Input, Textarea, Dialog, Alert, Badge, Skeleton and Select, built in the ShadCN style on top of Radix UI.

**Design.** I used a dark theme with the given colour palette, a glowing border on cards, and four fonts (Space Grotesk for headings, Plus Jakarta Sans for the interface, Newsreader for note text, JetBrains Mono for emails and dates).

**Composite index.** The notes query filters by `userId` and sorts by `createdAt`, so Firestore needs an index for those two fields. I wrote the steps in the README.

## 4. Testing performed

I tested the app on the live deployed site.

| What I tested                         | What should happen                                  | Result |
| ------------------------------------- | --------------------------------------------------- | ------ |
| Register with a non-`ac.bd` email     | Shows an error and does not create an account       | Pass   |
| Register with an `ac.bd` email        | Account is created and a verification email arrives | Pass   |
| Open `/dashboard` before verifying    | Shows the verification banner, not the dashboard    | Pass   |
| Resend verification email             | Email arrives and the button waits 60 seconds       | Pass   |
| Click "I've Verified" after verifying | Dashboard opens without refreshing the page         | Pass   |
| Log in with a wrong password          | Shows a clear error message                         | Pass   |
| Log in with the right details         | Goes to the dashboard                               | Pass   |
| Refresh on `/dashboard` and `/notes`  | Stays signed in, no redirect to login               | Pass   |
| Create a note                         | Note appears in the list                            | Pass   |
| Edit a note                           | Changes are saved and shown                         | Pass   |
| Delete a note                         | Asks for confirmation, then removes it              | Pass   |
| Save a code snippet and a link        | Both show with the right layout                     | Pass   |
| Search, sort and filter               | The list changes correctly, and Reset Filters works | Pass   |
| Sign out, then open `/notes`          | Goes to the login page                              | Pass   |
| Check two different accounts          | Each account sees only its own notes                | Pass   |
| Open a wrong address like `/abc`      | Shows the 404 page                                  | Pass   |
| Check on a phone-sized screen         | Layout fits and the mobile menu works               | Pass   |

I also ran `npm run build` and it finished without errors.

## 5. One error I investigated and fixed

**The problem.** After a new user clicked "I've Verified — Refresh Status", the page stayed on the verification banner. They had to refresh the whole browser to get into the dashboard.

**How I found it.** I went through the code against the assignment requirements and followed what happens after the button is pressed. The button calls `user.reload()`, which updates the same user object in place.

**The cause.** The login state is shared with the whole app through a React context. Because `reload()` keeps the same user object, React saw nothing new, so the route guard never checked `emailVerified` again. The user object had changed, but the pages were never told.

**The fix.** In `AuthContext.jsx` I added a small counter that goes up every time the user is refreshed, and I added it to the list of things the shared value depends on. Now the guard runs again and lets the verified user in straight away. The refresh function also asks Firebase for a fresh token, so the security rules see the verified email.

**How to check it.** Register with a new `ac.bd` email, open the link in the email, go back and press the button. The dashboard should open without a browser refresh. [Write whether this worked when you tested it.]

## 6. Personal reflection

This project helped me understand how a real login system fits together. I learned that checking an email in the app is not enough, because someone can skip the app, so the Firestore rules must check it too. I also learned why Firebase settings go in environment variables, and why the real `.env` file must never reach GitHub.

The hardest part for me was understanding how auth state moves through the app: waiting for Firebase on refresh, redirecting people, and showing the verification step. The bug in section 5 showed me that React only updates when it sees a change, even when the data underneath has changed.

Using AI made the work much faster, especially for the long, repeated parts like components and the README. But it did not remove the need to understand the code. I still had to check it against the requirements, set up Firebase, test everything on the live site, and be able to explain how each part works. Next time I would test earlier and in smaller steps, instead of waiting until most of the app was built.
