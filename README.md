# Campus

**Live demo:** Not published yet.

Campus is a multi-tenant learning portal prototype for two fictional institutions. It demonstrates tenant-specific branding, role-based dashboards, course and notification views, and an assistant that guides users to approved campus services.

> **Prototype notice:** This project uses synthetic sample data and demo-only authentication. Accounts and campus data are not backed by a database, and route guards are not a production security boundary. Do not enter real student information or credentials.

## Features

- **Two themed campuses:** Northbridge University and Harbor Tech College.
- **Three demo roles:** student, instructor, and administrator, each with a role-specific dashboard and routes.
- **Campus learning views:** courses, course details, instructor gradebook, and administrator roster and settings.
- **Notifications and notices:** role-aware notifications, with administrator-created notices saved in the current browser.
- **Campus Guide:** recommends from the selected campus's approved service catalog. It works with keyword matching by default and can use Groq when configured. Users can review a suggestion and choose whether to open its service guide.
- **Responsive interface:** layouts adapt to smaller screens.

## Campuses and access

| Campus ID | Institution |
| --- | --- |
| `northbridge` | Northbridge University |
| `harbor` | Harbor Tech College |

| Page | Student | Instructor | Administrator |
| --- | :---: | :---: | :---: |
| Role-specific dashboard | ✓ | ✓ | ✓ |
| Courses and course details | ✓ | ✓ | ✓ |
| Notifications | ✓ | ✓ | ✓ |
| Campus Guide and service guides | ✓ | ✓ | ✓ |
| Gradebook | — | ✓ | ✓ |
| Roster, settings, and notices | — | — | ✓ |

Signed-in routes are scoped by campus, for example `/t/northbridge/courses`. The app redirects users who try to open routes outside their selected role or campus.

## Run locally

### Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

### Install and start

```bash
npm install
cp .env.example .env
npm run dev
```

The development command starts the Vite web app at [http://localhost:5173](http://localhost:5173) and the Express API at `http://localhost:3001`. Open the web app and sign in with one of the sample users; no password is required.

### Optional Groq setup

The assistant works without an API key using local keyword matching. To enable AI-generated responses, add a Groq API key to `.env`:

```dotenv
GROQ_API_KEY=your_key_here
GROQ_MODEL=openai/gpt-oss-120b
PORT=3001
```

Keep the key server-side. Do not use a `VITE_` prefix or commit `.env`. When Groq is enabled, assistant requests are sent to the configured provider; use synthetic example prompts only.

## Demo walkthrough

1. Start the app and open [http://localhost:5173](http://localhost:5173).
2. Sign in with **Northbridge University** and **Lelia Jonas (student)**.
3. Explore the student dashboard, course pages, and notifications.
4. Open **Campus Guide**, ask for a campus resource, review the suggestion, then choose whether to continue to its guide.
5. Sign out and select **Priya Nair (admin)** to explore roster, settings, and notices.
6. Sign out and select **Harbor Tech College** to see its separate sample data and theme.

The login screen lists the available sample users for each campus and role.

## Data and prototype limitations

- Campus, course, service, notification, and sample-user data is synthetic and defined in `src/data/`.
- There is no database. Signup adds a user in memory for the current app session; that account is not retained after a reload.
- Demo sign-in selects a sample user rather than verifying credentials. The selected session and some preferences are stored in browser `localStorage`.
- Role and campus checks run in the client. They demonstrate navigation behavior, not secure authorization.
- Service guides provide information only; they do not submit real requests or contact campus offices.
- If the Groq integration is enabled, the assistant uses the external Groq API. Never provide private or identifying information.

## Technology

- React 19, TypeScript, and Vite
- React Router for campus-scoped routes
- Zustand for client-side state
- Express for the assistant API
- Groq SDK for optional AI responses, with a keyword-based fallback
- Vitest and Testing Library for tests; oxlint for linting

## Project decisions

- **Path-based tenants:** `/t/:tenantId/...` keeps both campus experiences in one app without requiring separate domains.
- **Seeded catalog:** the assistant can only route to services in the selected campus's approved catalog.
- **Review before navigation:** a recommendation is a draft; users choose whether to continue.
- **Optional AI:** keyword matching keeps the assistant usable without a provider key.
- **Synthetic data:** the prototype can be explored without importing real campus records.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the web app and API server |
| `npm run dev:web` | Start only the Vite web app |
| `npm run dev:api` | Start only the Express API server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run the test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run oxlint |

## Submission materials

- [ ] Add the deployed application URL to the top of this README.
- [ ] Add responsive screenshots (mobile, tablet, desktop) to `Screenshots/`.
- [ ] Add a link to a colour palette covering both campus themes.
- [ ] Add a direct presentation PDF link (not Google Drive).
- [ ] Add a 3–5 minute demo video link.
- [ ] Complete an AI reflection describing what was built, where AI assisted, and how the output was verified.
- [ ] Confirm that only synthetic data is included and no API keys are committed.

## Repository layout

```text
src/
  components/   Shared UI, auth, layout, courses, notifications, and assistant
  context/      Tenant context and theme setup
  data/         Synthetic campus and feature data
  hooks/        React hooks
  lib/          Auth and permission helpers
  pages/        Application pages and dashboards
  routes/       Route definitions
  store/        Client-side Zustand stores
  styles/       Global styles and design tokens
  test/         Vitest tests and test setup
  types/        Shared TypeScript types
server/
  assistantStream.ts  Streaming assistant endpoint
  groq.ts             Assistant recommendations and fallback
  index.ts            Express API entry point
public/
  brands/       Campus logos
```
