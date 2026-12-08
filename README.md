# Portfolio Front End

Personal portfolio built with React 19, Vite, Neon Auth, React Router, Motion, Tailwind CSS and Zod.

The authentication center of this project is [`src/api/neonAuth.js`](src/api/neonAuth.js). This file creates the Neon client and concentrates all communication with `client.auth` for session lookup, account creation, sign-in and sign-out. Pages and components should import their functions from this file instead of accessing the SDK directly.

## Overview

| Area | Technology |
| --- | --- |
| Interface | React 19 |
| Build and local server | Vite |
| Navigation | React Router |
| Styling | Tailwind CSS 4 |
| Animations | Motion |
| Validation | Zod |
| Authentication | Neon Auth + `@neon/neon-js` |
| Deployment | GitHub Pages |

## Project Structure

```text
src/
├── api/
│   └── neonAuth.js          # Neon Auth integration center
├── assets/
│   ├── icons/               # Portfolio icons
│   └── images/              # Project images
├── components/
│   └── menuHeader.jsx       # Navigation and authenticated-session menu
├── pages/
│   ├── authLogin.jsx        # Sign-in page
│   ├── authSignUp.jsx       # Sign-up page
│   ├── features.jsx         # Reserved features page
│   └── home/
│       └── index.jsx        # Main portfolio page
├── index.css                # Global styles
└── main.jsx                 # Routes and application entry point
```

## Routes

| Route | Component | Status |
| --- | --- | --- |
| `/` | `Home` | Implemented |
| `/home` | `Home` | Implemented |
| `/authorization/login` | `AuthorizationLogin` | Sign-in implemented |
| `/authorization/sign-up` | `AuthorizationSignUp` | Account creation implemented |
| `/features` | Features | Reserved for development |

Routes are registered in [`src/main.jsx`](src/main.jsx). The header in [`src/components/menuHeader.jsx`](src/components/menuHeader.jsx) also controls the login and sign-up links displayed according to the navigation context.

## Authentication Center: `neonAuth.js`

[`src/api/neonAuth.js`](src/api/neonAuth.js) is the central authentication file. It:

- Creates the client with `createClient`.
- Uses `VITE_NEON_DATABASE_URL` or a fallback Neon URL.
- Wraps SDK calls in asynchronous functions.
- Standardizes return values as `{ data, error }`.
- Converts network failures and server errors into readable messages for the interface.

No component accesses `@neon/neon-js` directly; communication goes through the functions exported by this file.

## Authentication Functions

All of the functions below are exported from [`src/api/neonAuth.js`](src/api/neonAuth.js).

| Function | Where it comes from | Where it is used | Purpose |
| --- | --- | --- | --- |
| `getUserSession()` | Exported by `src/api/neonAuth.js`; calls `client.auth.getSession()` | `useUserData` in `src/components/menuHeader.jsx` | Checks whether an active authenticated session exists and retrieves the user's name and session data. |
| `createUserAccount(email, password, name)` | Exported by `src/api/neonAuth.js`; calls `client.auth.signUp.email(...)` | `handleSubmit` in `src/pages/authSignUp.jsx` | Creates a new account with name, email and password. Returns the account data or an error to the sign-up page. |
| `signIn(email, password)` | Exported by `src/api/neonAuth.js`; calls `client.auth.signIn.email(...)` | `handleSubmit` in `src/pages/authLogin.jsx` | Authenticates a user with email and password. On success, the login page redirects to the home page. |
| `signOut()` | Exported by `src/api/neonAuth.js`; calls `client.auth.signOut()` | `handleSignOut` in `src/components/menuHeader.jsx` | Ends the current session. On success, removes the local user data from the menu and closes the account menu. |

### Common Function Return Shape

Each function returns an object with this structure:

```js
{
  data: resultObjectOrNull,
  error: errorObjectOrNull,
}
```

When an error occurs, `error` contains `reason`, `message` and `status`. This allows components to control loading states and display appropriate messages without losing control of the flow.

## Implemented Flows

### Sign-Up

```text
AuthorizationSignUp
  -> src/pages/authSignUp.jsx
  -> createUserAccount(email, password, name)
  -> src/api/neonAuth.js
  -> client.auth.signUp.email(...)
  -> Neon Auth
```

The sign-up form collects name, email, password and password confirmation.

- The browser validates required fields and the email format.
- Zod compares the password with the confirmation in `src/pages/authSignUp.jsx`.
- `createUserAccount()` creates the account in Neon.
- While the operation is running, the submit button is disabled and displays “Submitting”.
- A success or error message is shown on the page.

### Sign-In

```text
AuthorizationLogin
  -> src/pages/authLogin.jsx
  -> signIn(email, password)
  -> src/api/neonAuth.js
  -> client.auth.signIn.email(...)
  -> Neon Auth
  -> navigation to /
```

On the login page:

1. The component prevents the form's default browser submission.
2. It reads email and password with `FormData`.
3. It calls `signIn(email, password)`.
4. It displays an error when one is returned.
5. It redirects to `/` after successful authentication.

### Session Lookup and User Menu

```text
MenuHeaderPageAuth
  -> useUserData()
  -> getUserSession()
  -> src/api/neonAuth.js
  -> client.auth.getSession()
  -> Neon Auth
```

When `getUserSession()` finds a session, [`src/components/menuHeader.jsx`](src/components/menuHeader.jsx) uses the user's name to replace the Log In and Sign Up links with a user button. The button opens a menu containing `Profile` and `Log out`.

`Profile` is currently only a placeholder item and does not yet have a page or navigation.

### Sign-Out

```text
“Log out” button
  -> handleSignOut()
  -> signOut()
  -> src/api/neonAuth.js
  -> client.auth.signOut()
  -> clear local user data from the menu
```

If sign-out fails, the error message remains in the menu and the menu stays open. If it succeeds, the local user data is removed and the menu closes.

## Implemented Features

- Responsive portfolio layout.
- Introduction, projects, technologies and experience sections.
- External links to GitHub and LinkedIn.
- GitHub Pages base configuration for Vite.
- Navigation with React Router.
- Sticky header with Motion animations.
- Sign-in with loading and error states.
- Sign-up with password confirmation validation using Zod.
- User session lookup in the header.
- Sign-out control in the account menu.
- Support for `prefers-reduced-motion`.
- Lint, build and preview scripts.

## In Development OR How to use

### Authentication

- Improve session synchronization across the interface.
- Improve initial session loading states.
- Implement a profile page.
- Add account recovery and email verification when required.
- Define protected routes.

### Authorization

- Define user roles and permissions.
- Protect private pages and actions.
- Integrate authorization checks into the frontend.

### Render Backend

- Connect the frontend to the Node.js API hosted on Render.
- Centralize API URLs in environment variables.
- Handle CORS, cookies or tokens consistently.
- Display network and backend failures safely.
- Add integration tests for sign-up, sign-in and sign-out.

## Environment Variables

Create a `.env` file in the project root. Do not add credentials or private information to Git.

```text
VITE_NEON_DATABASE_URL=<Neon base URL ending in /neondb>
VITE_RENDER_API_URL=<URL of the API hosted on Render>
```

The `.env` file is ignored by Git. The client uses `VITE_NEON_DATABASE_URL` when it is defined; otherwise, it uses the fallback Neon URL configured in [`src/api/neonAuth.js`](src/api/neonAuth.js).

The browser origin used by the application must be allowed in the Neon Auth configuration. Local and GitHub Pages deployments may require separate origins.

## Installation and Development

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Available commands:

```bash
npm run lint
npm run build
npm run preview
```

The production output is generated in `dist/`. Do not commit `dist/` or `node_modules/`.

## Manual Authentication Test

Before publishing a change, validate the complete flow:

1. Open `/authorization/sign-up`.
2. Create a test account.
3. Confirm that different password values are rejected.
4. Open `/authorization/login` and sign in with the test account.
5. Confirm redirect to `/` and display of the user name in the menu.
6. Use `Log out` and confirm that the Log In and Sign Up links reappear.
7. Test an incorrect password and confirm that an error is shown without navigation.
