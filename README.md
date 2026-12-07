# Portfolio Front End

Personal portfolio built with React 19, Vite, Tailwind CSS, React Router, Motion and Zod.

This repository contains a usable portfolio frontend with initial Neon Auth flows for account creation, sign-in and sign-out. Route protection, roles and other authorization features are still in development.

## Project structure

```text
src/
  api/                 Neon authentication client and session/account functions
  assets/              Images and icons
  components/          Shared components, including the menu header
  pages/
    home/              Portfolio home page
    authLogin.jsx      Login page
    authSignUp.jsx     Sign-up page
    features.jsx       Reserved for feature demonstrations
  main.jsx             Application routes and React entry point
  index.css            Global and Tailwind styles
```

## Current routes

| Route | Page | Status |
| --- | --- | --- |
| `/` | Portfolio home | Implemented |
| `/home` | Portfolio home | Implemented |
| `/authorization/login` | Login form | Neon Auth sign-in, error/loading feedback and redirect implemented |
| `/authorization/sign-up` | Sign-up form | Form validation and Neon Auth account creation implemented |
| `/features` | Features page | Reserved for development |

The router is configured in `src/main.jsx`. The login and sign-up pages are separate routes, and `MenuHeader` provides navigation between them.

## What is already implemented

- Responsive portfolio layout.
- Home page sections for introduction, projects, technologies and experience.
- External links for GitHub and LinkedIn.
- GitHub Pages-ready Vite base configuration.
- React Router route setup.
- Sticky and motion-enabled menu header.
- Login and sign-up page layouts.
- Login form submission with loading/error feedback and redirect to the home page after successful sign-in.
- Sign-up form submission, password confirmation validation with Zod, and loading/success/error feedback.
- Neon authentication integration for session lookup, sign-up, sign-in and sign-out.
- A user menu that displays the session user's name and provides a sign-out action. The profile item is currently a placeholder.
- Reduced-motion support for UI animations.
- ESLint and production build scripts.

## Sign-up flow (`AuthorizationSignUp`)

`src/pages/authSignUp.jsx` exports the `AuthorizationSignUp` page, which is registered at `/authorization/sign-up` in `src/main.jsx`. The sign-up link in `MenuHeader` navigates to this route. The page also renders `MenuHeader` so users can continue navigating from the form.

The component is connected to these parts of the app:

```text
MenuHeader link
  -> /authorization/sign-up (src/main.jsx)
  -> AuthorizationSignUp (src/pages/authSignUp.jsx)
  -> createUserAccount(email, password, name) (src/api/neonAuth.js)
  -> client.auth.signUp.email(...) (@neon/neon-js)
  -> Neon Auth
```

### Form and validation

The form collects a name (`nome`), email, password and password confirmation. The browser's `required` and `type="email"` attributes provide basic field validation. A Zod schema in `authSignUp.jsx` checks that the password and confirmation match; when they do not, the error is displayed beside the confirmation field. Editing either password clears that validation message.

### Submission behavior

`handleSubmit` is asynchronous and prevents the browser's default form submission. It reads the form values with `FormData`, validates the passwords, then awaits `createUserAccount` with the email, password and name. While the request is pending, the submit button is disabled and displays a loading label. If the API helper returns an error, the page displays its message; otherwise, it displays a success confirmation. The loading state is reset in `finally`.

`createUserAccount` in `src/api/neonAuth.js` calls the Neon SDK's `client.auth.signUp.email(...)` and returns `{ data, error }`. It catches errors from the SDK and returns them in the `error` field for the page to display. The client uses `VITE_NEON_DATABASE_URL` when provided, or the configured fallback Neon base URL.

## Login and sign-out flows

The `/authorization/login` route renders `AuthorizationLogin` from `src/pages/authLogin.jsx`. Its asynchronous `handleSubmit` prevents the browser's default form submission, passes the email and password to `signIn` in `src/api/neonAuth.js`, and displays a returned error. The submit button is disabled while the request is pending. On success, the page navigates to `/`; the menu then looks up the current session with `getUserSession()`.

When a session is found, `MenuHeaderPageAuth` in `src/components/menuHeader.jsx` displays the user's name and opens a dropdown. Selecting **Log out** awaits `signOut()`. On success, it clears the menu's local user data; on failure, it displays the error and keeps the menu open. **Profile** is only a placeholder and does not navigate yet.

## What is still in development

### Authentication

- Improve session loading/error handling and keep authentication state synchronized across the UI.
- Add the profile page and protected-route behavior.
- Add server-side validation and authentication rules.
- Add any required account recovery or email-verification flows.

### Authorization

- Define user roles and permissions.
- Protect private routes and actions.
- Integrate role and permission checks with the frontend.
- Decide what is publicly accessible and what requires authentication.

### Render backend integration

- Connect the frontend to the Node.js API hosted on Render.
- Centralize API configuration in environment variables.
- Replace the remaining local/development endpoints with real backend endpoints.
- Define and handle CORS, cookies or bearer tokens consistently.
- Display backend and network failures safely in the UI.
- Add integration and end-to-end tests for the complete login, sign-up and logout flows.

## Authentication helpers

`src/api/neonAuth.js` exports:

- `getUserSession()` - reads the current session.
- `createUserAccount(email, password, name)` - creates an account.
- `signIn(email, password)` - signs in with email and password.
- `signOut()` - ends the current session.

The sign-up form calls `createUserAccount`, the login form calls `signIn`, the menu calls `getUserSession`, and the user dropdown calls `signOut`.

## Manual authentication smoke test

Before deploying, test the complete flow against the configured Neon project:

1. From the sign-up page, create a test account; also confirm that mismatched passwords are rejected.
2. Sign in with that account and confirm the app returns to the home page and shows the user's name.
3. Use the user menu to sign out and confirm the login/sign-up links return.
4. Try an incorrect password and confirm the error is shown without navigating away.

The browser origin used for each environment must be allowed by Neon Auth. The local development origin and the GitHub Pages production origin are separate settings.

## Development

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Useful commands:

```bash
npm run lint
npm run build
npm run preview
```

The production build is generated in `dist/`. That directory and `node_modules/` should not be committed.

## Environment variables

Create a local `.env` file for environment-specific values. Do not commit secrets or credentials.

```text
VITE_NEON_DATABASE_URL=<Neon base URL ending in /neondb>
VITE_RENDER_API_URL=<Render backend URL>
```

The local `.env` file is intentionally ignored by Git.
The Neon client uses the base URL to derive its Auth and Data API endpoints and calls Neon directly; the current client configuration does not route requests through the Vite `/neonAuthApi` proxy. Configure Neon Auth to allow the frontend's origin in each environment, including the deployed production origin.

## Next steps

The initial browser-based authentication flows are implemented. The next steps are:

1. Run the manual authentication smoke test locally and on the deployed site.
2. Add session loading/error handling and protected routes.
3. Implement the profile page and authorization with roles and permissions.
4. Connect the frontend to the Render backend where needed.
