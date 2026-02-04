# Quick Start Guide

## Installation

1. Install dependencies:
```bash
bun install
```

2. Create a `.env` file (optional):
```bash
cp .env.example .env
```

Edit `.env` with your API and Socket.IO URLs if needed.

## Development

Start the development server with Hot Module Replacement:

```bash
bun dev
```

The application will be available at the URL shown in the terminal (typically `http://localhost:3000`).

## Building for Production

```bash
bun build
```

The built files will be in the `dist/` directory.

## Testing

Run tests:

```bash
bun test
```

## Code Quality

Lint your code:

```bash
bun lint
```

Format your code:

```bash
bun format
```

## Project Structure

- `src/app/` - Main application component
- `src/components/` - Reusable UI components
- `src/routes/` - Route definitions and pages
- `src/services/` - HTTP client and Socket.IO service
- `src/stores/` - Zustand state stores
- `src/styles/` - Global styles and Tailwind CSS
- `src/types/` - TypeScript type definitions
- `src/utils/` - Utility functions
- `src/hooks/` - Custom React hooks
- `src/test/` - Test utilities and setup

## Next Steps

1. Read the [README.md](./README.md) for detailed documentation
2. Check [docs/COMPONENT_USAGE.md](./docs/COMPONENT_USAGE.md) for component examples
3. Review [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for architecture details
4. See [docs/ENV_SETUP.md](./docs/ENV_SETUP.md) for environment variable configuration

## Troubleshooting

### Port Already in Use

If the default port is in use, Bun will automatically use the next available port.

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

