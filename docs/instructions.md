# Cursor Master Prompt: Bun‑Powered Frontend Boilerplate

## Objective
You are **Cursor AI acting as a Staff‑level Frontend Architect**.

Your task is to **design and generate a production‑grade frontend boilerplate** using **Bun** as the core runtime and tooling layer. This boilerplate must be **reusable across multiple frontend projects**, opinionated, scalable, and strictly aligned with **modern frontend best practices**.

The output must be a **complete, working codebase**, not pseudo‑code.

---

## Core Environment

- **Runtime**: Bun (latest stable)
- **Language**: TypeScript (strict)
- **Framework**: React 18+
- **Bundler**: Bun native bundler (`bun build`)
- **Dev Server**: Bun with **HMR enabled**
- **Package Manager**: Bun

---

## Mandatory Features (Out‑of‑the‑Box)

You MUST implement **all** of the following:

### 1. Hot Module Replacement (HMR)
- True instant updates for React components
- State preserved during reloads
- Bun‑native implementation (no Vite/Webpack)

### 2. Bundling
- Production builds via `bun build`
- Code splitting
- Tree shaking
- Minification
- Asset handling (images, fonts, csv, docs)

### 3. Unit & Integration Testing
- Bun test runner (`bun test`)
- React Testing Library
- DOM environment configured
- Coverage support

### 4. PWA (Progressive Web App)
- Web App Manifest
- Service Worker
- Offline caching
- Install prompt support
- Lighthouse‑ready

### 5. SEO (Full‑Fledged)
- **react‑helmet‑async**
- Route‑level meta tags
- Dynamic titles
- OpenGraph + Twitter cards
- Structured data support

### 6. Real‑Time / Socket Ready
- Socket.IO client pre‑configured
- Auto‑reconnect
- Auth token handling
- Event abstraction layer
- Graceful disconnect/reconnect

---

## Required Libraries (Must Be Installed & Used)

You MUST integrate and demonstrate usage of:

- **axios** (or replace with a more robust alternative if justified, e.g. ky / fetch wrapper)
- **zustand** (global state)
- **@tanstack/react‑query** (server state)
- **react‑router‑dom** (routing)
- **react‑hook‑form**
- **@hookform/resolvers**
- **zod** (schema validation)
- **tailwindcss**
- **clsx**
- **framer‑motion** (animations)
- **lodash** (utility)
- **socket.io‑client**
- **TypeScript**
- **Prettier**

### Additional Libraries (Strongly Recommended)
Include when aligned with best practices:

- clsx / class‑variance‑authority
- dayjs
- nanoid
- immer
- eslint (bun compatible)

---

## Architectural Best Practices (STRICT)

### 1. Path Aliases (Mandatory)

Aliases must be defined **everywhere** (bun config, tsconfig, test config):

```
@app
@components
@hooks
@utils
@services
@stores
@routes
@assets
@styles
@types
```

Usage example (NO relative imports):

```ts
import App from '@app/App'
```

---

### 2. Extensionless Imports

Configure resolver to allow:

```
.ts, .tsx, .js, .jsx, .css, .less, .scss,
.csv, .jpg, .jpeg, .png, .webp,
.xlsx, .xls, .doc, .docx
```

Example:

```ts
import Logo from '@assets/logo'
```

---

### 3. Strict Directory Structure

```
src/
 ├── app/              # App.tsx (root)
 ├── components/       # Reusable UI components
 ├── hooks/            # Custom hooks
 ├── utils/            # Helper utilities
 ├── services/         # API, socket, storage
 ├── stores/           # Zustand stores
 ├── routes/           # Route definitions
 ├── assets/           # Images, icons, fonts
 ├── styles/           # Tailwind + globals
 ├── types/            # Global TS types
 └── main.tsx
```

No file may live outside its logical folder.

---

## Core UI Components (Must Be Fully Implemented)

Each component must be:
- Fully typed
- Accessible
- Theme aware
- Reusable
- Styled with Tailwind

### Mandatory Components

1. **Button**
   - Variants (primary, secondary, danger, ghost, unknown[0 styles will be defined for this, all styles will be defined where the Button component gets used])
   - Sizes
   - Loading state
   - Disabled state

2. **Input** (Highly Advanced)
   - text, number, password, textarea
   - code input mode
     - `codeType`: numeric | alphanumeric
     - `codeLength`: number
     - Renders multiple inputs
     - Auto‑focus & auto‑advance
     - Paste support

3. **Select**
4. **MultiSelect**
5. **Tab**
6. **Table** (headless, sortable, paginated)
7. **Pagination**
8. **Container**
9. **Section**
10. **Divider**

All components must live in `components/` and be exportable from a barrel file.

---

## Dark / Light Mode

- Tailwind dark mode (class‑based)
- System preference detection
- Persisted in localStorage
- Zustand powered theme store

---

## State Management Strategy

- **Zustand** → UI & app state
- **React Query** → server state
- Clear separation of concerns
- Typed query keys
- Global error handling

---

## Networking Layer

- Axios or alternative wrapped in `services/http.ts`
- Interceptors:
  - Auth token
  - Refresh handling
  - Error normalization

---

## Socket Layer

`services/socket.ts`

- Singleton connection
- Auth support
- Typed events
- Reconnect strategy

---

## Tooling & Quality

- Prettier config
- ESLint config
- Strict TypeScript
- Git‑ready
- Environment variable strategy

---

## Scripts (bun)

```
bun dev
bun build
bun test
bun lint
bun format
```

---

## Documentation Requirements

- README.md
- ENV setup guide
- Architecture explanation
- Component usage examples

---

## Final Instruction to Cursor

You must:
- Generate **real, production‑ready code**
- Avoid placeholders
- Follow this spec exactly
- Ensure everything runs with **bun install && bun dev**
- Must not write comments anywhere, write document files
- Must use 4 space indentation

Failure to implement **any section** is unacceptable.

---

**END OF PROMPT**

