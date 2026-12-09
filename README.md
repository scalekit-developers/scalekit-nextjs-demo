<p align="left">
  <a href="https://scalekit.com" target="_blank" rel="noopener noreferrer">
    <picture>
      <img src="https://cdn.scalekit.cloud/v1/scalekit-logo-dark.svg" height="64">
    </picture>
  </a>
  <br/>
</p>

# Scalekit Next.js Demo App

[![Next.js](https://img.shields.io/badge/Next.js-13+-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

A modern Next.js application demonstrating <a href="https://scalekit.com" target="_blank" rel="noopener noreferrer">Scalekit</a>'s enterprise authentication capabilities. This example showcases how to implement SSO authentication flows in a React/Next.js application using the app router.

Scalekit provides auth and actions on behalf of users, with 600+ connectors and 35,000+ tools.

## Run it with your agent

Paste this into your coding agent (Claude Code, Codex, Cursor…). It clones the repo if you haven't:

```text
Run the Scalekit example at https://github.com/scalekit-developers/scalekit-nextjs-demo.
If the current folder isn't this example in a clone of that repo, run
`git clone https://github.com/scalekit-developers/scalekit-nextjs-demo.git` and `cd scalekit-nextjs-demo`.
Then install Scalekit's setup skill there with
`npx skills add scalekit-inc/authstack --skill setup-saaskit`,
and follow "How to run this example" in that folder's AGENTS.md.
```

Your agent asks you to paste your Scalekit API credentials into `.env` yourself, so they never pass through the chat.

**Expected result:** the app starts on http://localhost:3000 and opens the login page. Submitting a form sends you to Scalekit's sign-in. In a development environment, any `@example.com` email reaches the SSO simulator, and after you submit its form the app shows your name and email on `/me`.

Your agent reads [`AGENTS.md`](AGENTS.md) for the redirect URI, env vars, expected output and gotchas.

## What this demo shows

- **Enterprise SSO integration**: SAML/OIDC authentication flows using Scalekit
- **Next.js App Router**: server actions and a route handler for the callback
- **Session management**: authentication state in HTTP-only cookies
- **OAuth 2.0**: authorization code flow with a `state` check against CSRF
- **User profile**: the signed-in user's details on `/me`

## Prerequisites
- Node.js 18.17 or later
- A [Scalekit](https://scalekit.com) account, with your environment URL, client ID and client secret (Developers → Settings → API Credentials)

## Run it yourself
1. In the Scalekit dashboard, add `http://localhost:3000/auth/callback` under Authentication → Redirect URLs.
2. Copy the env file and fill in your credentials:
   ```bash
   cp .env.example .env
   ```
   ```bash
   SCALEKIT_ENVIRONMENT_URL=your_env_url
   SCALEKIT_CLIENT_ID=your_client_id
   SCALEKIT_CLIENT_SECRET=your_client_secret
   ```
3. Install, build and start (the build reads `.env`, so do step 2 first):
   ```bash
   npm ci
   npm run build && npm start
   ```
   For development with hot reload, run `npm run dev` instead.
4. Open [http://localhost:3000](http://localhost:3000).

## 🔧 Tech Stack

- **Framework**: Next.js 13+ with App Router
- **Language**: TypeScript
- **Authentication**: Scalekit SDK
- **Styling**: Tailwind CSS (if configured)
- **Font**: Inter (optimized with `next/font`)

## 🔗 Helpful Links

### 📖 Quickstart Guides
- [**SSO Integration**](https://docs.scalekit.com/authenticate/sso/add-modular-sso/) - Implement enterprise Single Sign-on
- [**Full Stack Auth**](https://docs.scalekit.com/authenticate/fsa/quickstart/) - Complete authentication solution
- [**Passwordless Auth**](https://docs.scalekit.com/passwordless/quickstart/) - Modern authentication flows
- [**Social Logins**](https://docs.scalekit.com/authenticate/auth-methods/social-logins/) - Popular social identity providers
- [**Machine-to-Machine**](https://docs.scalekit.com/authenticate/m2m/api-auth-quickstart/) - API authentication

### 📚 Documentation & Reference
- [**API Reference**](https://docs.scalekit.com/apis) - Complete API documentation
- [**Developer Kit**](https://docs.scalekit.com/dev-kit/) - Tools and utilities
- [**API Authentication Guide**](https://docs.scalekit.com/guides/authenticate-scalekit-api/) - Secure API access

### 🛠️ Additional Resources
- [**Setup Guide**](https://docs.scalekit.com/authenticate/set-up-scalekit/) - Initial platform configuration
- [**Code Examples**](https://docs.scalekit.com/directory/code-samples/) - Ready-to-use code snippets
- [**Admin Portal Guide**](https://docs.scalekit.com/authenticate/sso/admin-portal/) - Administrative interface

## 📱 More Example Apps

Explore other Scalekit integrations:

| Framework | Repository | Description |
|-----------|------------|-------------|
| **Express.js** | [scalekit-express-example](https://github.com/scalekit-developers/scalekit-express-example) | Node.js/Express integration |
| **FastAPI** | [scalekit-fastapi-example](https://github.com/scalekit-developers/scalekit-fastapi-example) | Python/FastAPI integration |
| **Go** | [scalekit-go-example](https://github.com/scalekit-developers/scalekit-go-example) | Go HTTP server integration |
| **Spring Boot** | [scalekit-springboot-example](https://github.com/scalekit-developers/scalekit-springboot-example) | Java/Spring Boot integration |

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.
