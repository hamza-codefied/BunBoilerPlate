# Bun Frontend Boilerplate

A production-ready frontend boilerplate powered by Bun, React, TypeScript, and modern web technologies.

## Features

- **Bun Runtime**: Fast JavaScript runtime and bundler
- **React 18+**: Latest React with TypeScript
- **Hot Module Replacement (HMR)**: Instant updates during development
- **Tailwind CSS**: Utility-first CSS with dark mode support
- **State Management**: Zustand for UI state, React Query for server state
- **Routing**: React Router with SEO optimization
- **PWA Ready**: Service worker, manifest, offline support
- **Socket.IO**: Pre-configured real-time communication
- **Comprehensive UI Components**: Button, Input, Select, Table, and more
- **Testing**: Bun test runner with React Testing Library
- **Type Safety**: Strict TypeScript configuration

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) (latest stable version)

### Installation

```bash
bun install
```

### Development

```bash
bun dev
```

The application will be available at `http://localhost:3000` (or the port Bun assigns).

**Note**: If you encounter path alias resolution errors, ensure you're using a recent version of Bun that supports TypeScript path aliases. You may need to use `bun build --watch` for development if path aliases aren't working with `bun run`.

### Build

```bash
bun build
```

### Test

```bash
bun test
```

### Lint

```bash
bun lint
```

### Format

```bash
bun format
```

## Project Structure

```
src/
 ├── app/              # App.tsx (root component)
 ├── components/       # Reusable UI components
 ├── hooks/            # Custom React hooks
 ├── utils/            # Helper utilities
 ├── services/         # API, socket, storage services
 ├── stores/           # Zustand stores
 ├── routes/           # Route definitions and pages
 ├── providers/        # React context providers
 ├── assets/           # Images, icons, fonts
 ├── styles/           # Tailwind + global styles
 ├── types/            # Global TypeScript types
 ├── test/             # Test utilities and setup
 └── main.tsx          # Application entry point
```

## Path Aliases

The project uses path aliases for cleaner imports. These are configured in `tsconfig.json`:

- `@app/*` → `src/app/*`
- `@components/*` → `src/components/*`
- `@hooks/*` → `src/hooks/*`
- `@utils/*` → `src/utils/*`
- `@services/*` → `src/services/*`
- `@stores/*` → `src/stores/*`
- `@routes/*` → `src/routes/*`
- `@providers/*` → `src/providers/*`
- `@assets/*` → `src/assets/*`
- `@styles/*` → `src/styles/*`
- `@types/*` → `src/types/*`

**Important**: Bun's runtime (`bun run`) may not resolve TypeScript path aliases. The bundler (`bun build`) does support them. If you encounter module resolution errors during development, you may need to:

1. Update to the latest version of Bun
2. Use `bun build --watch` for development instead
3. Or use relative imports temporarily (though this goes against the project's architecture)

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_SOCKET_URL=http://localhost:3000
```

## Core Components

### Button

```tsx
import { Button } from '@components/Button';

<Button variant="primary" size="md" loading={false}>
  Click me
</Button>
```

### Input

```tsx
import { Input } from '@components/Input';

<Input type="text" placeholder="Enter text" />
<Input codeType="numeric" codeLength={6} />
```

### Select

```tsx
import { Select } from '@components/Select';

<Select
  options={[
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' },
  ]}
/>
```

### Table

```tsx
import { Table } from '@components/Table';

<Table
  data={users}
  columns={[
    { key: 'name', header: 'Name', sortable: true },
    { key: 'email', header: 'Email', sortable: true },
  ]}
/>
```

## State Management

### Zustand Store

```tsx
import { useThemeStore } from '@stores/themeStore';

const { theme, setTheme } = useThemeStore();
```

### React Query

```tsx
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@utils/queryKeys';
import { httpClient } from '@services/http';

const { data, isLoading } = useQuery({
  queryKey: queryKeys.users.list(),
  queryFn: () => httpClient.get('/users'),
});
```

## HTTP Client

```tsx
import { httpClient } from '@services/http';

const data = await httpClient.get('/users');
await httpClient.post('/users', { name: 'John' });
```

## Socket.IO

```tsx
import { socketService } from '@services/socket';

socketService.connect();
socketService.on('message', (data) => {
  console.log(data);
});
socketService.emit('event', payload);
```

## Dark Mode

The theme is managed by Zustand and persisted in localStorage:

```tsx
import { useThemeStore } from '@stores/themeStore';

const { theme, setTheme } = useThemeStore();
setTheme('dark'); // 'light' | 'dark' | 'system'
```

## Testing

Tests are written using Bun's test runner and React Testing Library:

```tsx
import { describe, it, expect } from 'bun:test';
import { renderWithProviders } from '@test/utils';
import { Button } from '@components/Button';

describe('Button', () => {
  it('renders correctly', () => {
    const { getByText } = renderWithProviders(<Button>Click me</Button>);
    expect(getByText('Click me')).toBeTruthy();
  });
});
```

## PWA

The boilerplate includes:
- Web App Manifest (`public/manifest.json`)
- Service Worker (`public/sw.js`)
- Offline caching support
- Install prompt ready

## SEO

SEO is handled via `react-helmet-async`:

```tsx
import { Helmet } from 'react-helmet-async';

<Helmet>
  <title>Page Title</title>
  <meta name="description" content="Page description" />
  <meta property="og:title" content="OG Title" />
</Helmet>
```

## Troubleshooting

### Path Alias Resolution Errors

If you see errors like `Cannot find module '@providers/QueryProvider'`, this is because Bun's runtime may not resolve TypeScript path aliases. Solutions:

1. **Update Bun**: Ensure you're using the latest version
2. **Use bundler for dev**: Try `bun build --watch src/main.tsx --outdir ./dist --target browser --serve`
3. **Check tsconfig.json**: Ensure path aliases are correctly configured

### Port Already in Use

Bun will automatically use the next available port if the default is in use.

### Build Errors

Ensure all dependencies are installed:
```bash
bun install
```

### Type Errors

Run TypeScript type checking:
```bash
bunx tsc --noEmit
```

## License

MIT
