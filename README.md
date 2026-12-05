# Portfolio Front End

Personal portfolio built with React 19, Vite, Tailwind CSS, React Router, Motion and Zod.

This repository is a development map for the frontend. The portfolio UI is already usable, while the authentication and authorization system is being designed and implemented in planned development phases.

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
| `/authorization/login` | Login form | UI implemented; flow unfinished |
| `/authorization/sign-up` | Sign-up form | UI and basic validation implemented; flow unfinished |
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
- Sign-up password and password-confirmation validation with Zod.
- A Neon authentication client with functions for session lookup, sign-up and sign-in.
- Reduced-motion support for UI animations.
- ESLint and production build scripts.

## What is still in development

### Authentication

- Connect the login form to `signIn`.
- Connect the sign-up form to `createUserAccount`.
- Retrieve the active account with `getUserSession`.
- Add loading, success and API error states to both forms.
- Replace the temporary HTML form submissions and preserve navigation with the React Router flow.
- Add server-side validation and authentication rules.
- Provide logout and session-refresh behavior.
- Hide or change navigation and protected actions according to the authenticated session.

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

`src/api/neonAuth.js` contains the first Neon integration and exports:

- `getUserSession()` - reads the current session.
- `createUserAccount(email, password, name)` - creates an account.
- `signIn(email, password)` - signs in with email and password.

These helpers are available for the next implementation phase, but they are not yet connected to the current form submissions.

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
VITE_NEON_DATABASE_URL=<Neon authentication endpoint>
VITE_RENDER_API_URL=<Render backend URL>
```

The local `.env` file is intentionally ignored by Git.

## Next development phase

The next main milestone is to complete a real authentication system:

1. Finish login and sign-up integrations.
2. Add session loading and route protection.
3. Add authorization with roles and permissions.
4. Connect the frontend to the Render backend.
5. Add logout and persistent-session behavior.
6. Validate all flows in development and production.
