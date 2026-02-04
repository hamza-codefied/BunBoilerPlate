# Environment Variables Setup

This document describes the environment variables used in the Bun Frontend Boilerplate.

## Required Variables

Create a `.env` file in the root directory of the project.

### API Configuration

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

- **Description**: Base URL for API requests
- **Default**: Empty string (uses relative URLs)
- **Usage**: Used by the HTTP client service for all API calls

### Socket.IO Configuration

```env
VITE_SOCKET_URL=http://localhost:3000
```

- **Description**: WebSocket server URL for Socket.IO connections
- **Default**: `http://localhost:3000`
- **Usage**: Used by the Socket.IO service to establish real-time connections

## Example `.env` File

```env
VITE_API_BASE_URL=https://api.example.com
VITE_SOCKET_URL=https://socket.example.com
```

## Environment-Specific Files

You can create environment-specific files:

- `.env.local` - Local development overrides (gitignored)
- `.env.development` - Development environment
- `.env.production` - Production environment

## Accessing Variables

Environment variables prefixed with `VITE_` are exposed to the client-side code:

```tsx
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

## Security Notes

- Never commit sensitive data (API keys, secrets) to version control
- Only use `VITE_` prefix for client-safe variables
- Server-side secrets should be handled separately
- The `.env` file is gitignored by default

