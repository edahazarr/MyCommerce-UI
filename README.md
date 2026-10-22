# MyCommerce UI

A React and TypeScript frontend for the MyCommerce e-commerce platform.

## Overview

MyCommerce UI is the frontend application of a multi-service e-commerce project. It communicates with an ASP.NET Core product API and a separate authentication service.

The project demonstrates frontend development, API integration, JWT-based authentication, role-based navigation, product management, and automated testing.

## Features

- Product listing, search, filtering, and sorting
- Product detail pages
- User registration and login
- JWT-based authenticated requests
- User profile page
- Role-based Admin navigation
- Admin product creation, updating, and deletion
- Responsive interface
- Automated unit, component, and browser tests

## Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type-safe development |
| Vite | Frontend tooling |
| React Router | Client-side routing |
| Vitest | Unit tests |
| React Testing Library | Component tests |
| Playwright | Browser tests |

## Architecture

The frontend communicates with two backend services:

- **MyCommerce-API:** Product operations, running locally on port 5150.
- **MyCommerce-AUTH:** Authentication and authorization, running locally on port 5160.

The Vite development server runs on port 5173 and proxies API and authentication requests to their respective services.

## Local Setup

### Requirements

- Node.js 24 or a compatible version
- npm
- Running MyCommerce-API and MyCommerce-AUTH services for full functionality

### Installation

```bash
npm ci
```

### Development

```bash
npm run dev
```

Open:

`http://localhost:5173`

### Tests

```bash
npm run test
npx playwright test
npm run lint
npm run build
```

## Authentication and Security

The application uses an authentication context for managing the current session.

JWT access tokens are kept in React memory rather than persistent browser storage.

Admin-only UI routes are protected on the client side. Actual authorization must be enforced by the backend API.

**Current limitation:** Sessions are not automatically restored after a page reload.

## Notes

- Product and authentication services must be configured separately.
- Some automated frontend tests use mocked API responses.
- The project includes a product management interface, not a completed checkout or payment system.

## Related Projects

- MyCommerce-API
- MyCommerce-AUTH

## Project Status

Educational portfolio project demonstrating frontend and backend service integration, authentication, product CRUD operations, and automated testing.