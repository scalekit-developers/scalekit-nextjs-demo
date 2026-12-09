# AGENTS.md: Scalekit Next.js demo (scalekit-nextjs-demo)

Next.js 14 (App Router, TypeScript) app that signs users in with Scalekit SSO: the `/login` page offers three ways to start SSO (organization ID, connection ID, email), and `/me` shows the signed-in user. Entry points: `app/actions/login.ts` (server action that builds the authorize URL), `app/api/auth/login/route.ts` (the same login as one GET) and `app/auth/callback/route.ts`.

## How to run this example
1. Install Scalekit's setup skill: `npx skills add scalekit-inc/authstack --skill setup-saaskit`, then read `.agents/skills/setup-saaskit/SKILL.md`. This example's code is complete, so the skill's part is the dashboard: where the API credentials live, and how to set up the redirect URI below. Step 2 is how the credentials reach `.env`.
   Done when: `.agents/skills/setup-saaskit/SKILL.md` exists.
2. Run `cp .env.example .env`. The developer pastes the three `SCALEKIT_` values into `.env` themselves. Ask them for the other values in the env table, and write those in.
   Done when: `diff <(grep '^SCALEKIT_' .env.example) <(grep '^SCALEKIT_' .env) | grep -c '^>'` prints 3 (all three changed from the samples) and every required variable has a value. These commands print counts only; values stay in `.env`.
3. The developer adds the Redirect URI below under Authentication → Redirect URLs in the Scalekit dashboard.
   Done when: they confirm it is saved.
4. Run the "Setup and run" commands, then open the login page.
   Done when: the output matches "Expected output". Give the developer the test login below.

When a run fails, give the developer the printed message and its next step. Fixes belong in their dashboard or `.env`; the code stays as cloned.

## Scalekit setup
| Setting | Value |
|---|---|
| Redirect URI | `http://localhost:3000/auth/callback` |
| Login request | `GET http://localhost:3000/api/auth/login` |
| Scopes | `openid profile email` |
| Test login | In a development environment, sign in with any `@example.com` email address. Scalekit's Test Organization sends it to the SSO simulator; fill in the form and submit |

No extra organization or SSO connection. `GET /login` returns the login page; each of its forms calls the `getAuthorizationUrl` server action, which sets a `state` cookie and returns the authorize URL that the browser then follows. `GET /api/auth/login` (`app/api/auth/login/route.ts`) runs the same action and redirects, so one request starts a login; it takes `connectionId` as an optional query parameter. The scopes are the Node SDK's default (the code sets none).

## Env vars (`cp .env.example .env`)
| Name | Where to get it | Required |
|---|---|---|
| `SCALEKIT_ENVIRONMENT_URL`, `SCALEKIT_CLIENT_ID`, `SCALEKIT_CLIENT_SECRET` | app.scalekit.com → Developers → Settings → API Credentials. The developer pastes these | yes |
| `AUTH_REDIRECT_URI` | Must match the Redirect URI above, including the port and path. The sample is already that URL | yes |
| `AUTH_CONNECTION_ID` | An SSO connection ID (`conn_…`) to use when the form sends none. Leave empty for the default routing | no |

## Setup and run (from this folder)
```bash
npm ci
npm run build && npm start
```

## Expected output
`▲ Next.js 14.1.4` and `- Local: http://localhost:3000`, then `✓ Ready`. Opening http://localhost:3000 redirects to `/login`. Submitting a form there, or opening http://localhost:3000/api/auth/login, sends the browser to `https://<your-env>/oauth/authorize?…`. After the simulator login, the app redirects to `/me` and shows the user's name, email and username.

## Scalekit calls
`new Scalekit(envUrl, clientId, clientSecret)` from `@scalekit-sdk/node` (`service/auth.ts`), `getAuthorizationUrl` (with `state` and `connectionId`), `authenticateWithCode(code, redirectUri)`.

## How to adapt
- Add a scope: pass `scopes: ['openid', 'profile', 'email', …]` in the options of `getAuthorizationUrl` in `app/actions/login.ts`. Unset, the SDK sends `openid profile email`.
- Force an organization or connection: the action passes only `connectionId` today (or `AUTH_CONNECTION_ID`). Add `organizationId` or `loginHint` to its options; the SDK sends them as `organization_id` and `login_hint`.

## Gotchas
- `redirect_uri` mismatch: the Redirect URI in `.env` must match the dashboard entry exactly, including the port and path.
- The login form's email and organization ID fields don't reach Scalekit: the server action forwards only the connection ID. With neither a connection ID nor `AUTH_CONNECTION_ID`, Scalekit routes the login itself (the simulator email works).
- `next.config.mjs` lists `@scalekit-sdk/node` under `serverComponentsExternalPackages`: Next 14's webpack can't bundle the SDK's ESM `jose` dependency. Keep it.
- The build needs `.env`: `service/auth.ts` creates the Scalekit client at import, and `next build` loads that module, so it fails with no `SCALEKIT_` values. That's why the build shares the run line, after step 2.
- `middleware.ts` sends every page except `/login` to `/login` when signed out, and to `/me` when signed in. The user and access token live in HTTP-only cookies.
