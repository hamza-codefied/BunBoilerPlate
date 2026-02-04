# Architecture Documentation

## Overview

This boilerplate follows a modular, scalable architecture designed for production applications. It emphasizes type safety, separation of concerns, and developer experience.

## Core Principles

1. **Type Safety**: Strict TypeScript configuration ensures compile-time error detection
2. **Path Aliases**: All imports use path aliases for maintainability
3. **Separation of Concerns**: Clear boundaries between UI, state, and services
4. **Reusability**: Components and utilities are designed for reuse
5. **Performance**: Code splitting, tree shaking, and optimized builds

## Directory Structure

### `src/app/`

Root application component and layout. Contains the main `App.tsx` that sets up providers and global layout.

### `src/components/`

Reusable UI components. Each component:
- Is fully typed with TypeScript
- Supports dark mode
- Is accessible (ARIA attributes)
- Uses Tailwind CSS for styling
- Exports from `components/index.ts`

### `src/hooks/`

Custom React hooks for shared logic:
- `useMediaQuery` - Responsive design utilities
- Additional hooks can be added as needed

### `src/utils/`

Pure utility functions:
- `cn` - Class name utility (clsx wrapper)
- `queryKeys` - Typed React Query keys
- Additional utilities for common operations

### `src/services/`

External service integrations:
- `http.ts` - HTTP client with interceptors
- `socket.ts` - Socket.IO client service

### `src/stores/`

Zustand stores for global state:
- `themeStore.ts` - Theme management (light/dark/system)

### `src/routes/`

Route definitions and page components:
- `index.tsx` - Router configuration
- Individual page components

### `src/providers/`

React context providers:
- `QueryProvider.tsx` - React Query setup

### `src/types/`

Global TypeScript type definitions and interfaces.

### `src/styles/`

Global styles and Tailwind configuration:
- `globals.css` - Tailwind directives and base styles

### `src/test/`

Testing utilities and setup:
- `setup.ts` - Test environment configuration
- `utils.tsx` - Testing helpers

## State Management Strategy

### UI State (Zustand)

Zustand is used for:
- Theme preferences
- UI toggles and modals
- Client-side only state

### Server State (React Query)

React Query manages:
- API data fetching
- Caching and synchronization
- Background updates
- Optimistic updates

## Networking Layer

### HTTP Client

The HTTP client (`services/http.ts`) provides:
- Automatic token injection
- Refresh token handling
- Error normalization
- Request/response interceptors

### Socket.IO

The Socket service (`services/socket.ts`) provides:
- Singleton connection management
- Auto-reconnect logic
- Auth token handling
- Typed event system

## Component Architecture

### Component Design

All components follow these principles:
1. **Composition**: Components are composable and flexible
2. **Props Interface**: Clear, typed prop interfaces
3. **Accessibility**: ARIA attributes and keyboard navigation
4. **Theme Support**: Dark mode via Tailwind classes
5. **Performance**: Memoization where appropriate

### Component Examples

- **Button**: Variant-based styling, loading states
- **Input**: Multiple types including code input mode
- **Table**: Sortable, paginated data display
- **Select/MultiSelect**: Accessible dropdown components

## Routing

React Router handles:
- Client-side routing
- Nested routes
- Route-based code splitting (via Bun bundler)

## Build System

Bun's native bundler provides:
- Fast builds
- Code splitting
- Tree shaking
- Minification
- Asset handling

## Development Workflow

1. **HMR**: Instant updates via Bun's hot reload
2. **Type Checking**: TypeScript compiler in watch mode
3. **Linting**: ESLint for code quality
4. **Formatting**: Prettier for consistent style

## Testing Strategy

- **Unit Tests**: Component and utility testing
- **Integration Tests**: Feature-level testing
- **Test Utilities**: Custom render functions with providers

## Performance Optimizations

1. **Code Splitting**: Automatic via Bun bundler
2. **Tree Shaking**: Unused code elimination
3. **Lazy Loading**: Route-based code splitting
4. **Memoization**: React.memo and useMemo where beneficial
5. **PWA Caching**: Service worker for offline support

## Security Considerations

1. **XSS Prevention**: React's built-in escaping
2. **CSRF Protection**: Token-based authentication
3. **Environment Variables**: Client-safe variables only
4. **Dependency Management**: Regular updates

## Future Enhancements

Potential additions:
- Internationalization (i18n)
- Advanced error boundaries
- Performance monitoring
- Analytics integration
- E2E testing setup

