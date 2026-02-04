import { Helmet } from 'react-helmet-async';
import { Container } from '@components/Container';
import { Section } from '@components/Section';
import { Divider } from '@components/Divider';
import { Tabs, TabList, Tab, TabPanel } from '@components/Tab';

export function AboutPage() {
    return (
        <>
            <Helmet>
                <title>About - Bun Frontend Boilerplate</title>
                <meta name="description" content="Comprehensive documentation of the Bun-powered frontend boilerplate with React, TypeScript, and modern web technologies" />
                <meta property="og:title" content="About - Bun Frontend Boilerplate" />
                <meta property="og:description" content="Comprehensive documentation of the Bun-powered frontend boilerplate" />
                <meta name="twitter:card" content="summary" />
            </Helmet>

            <Container maxWidth="2xl">
                <Section
                    title="Bun Frontend Boilerplate"
                    description="A production-ready frontend boilerplate powered by Bun, React, TypeScript, and modern web technologies"
                >
                    <div className="space-y-8">
                        <div className="prose prose-lg dark:prose-invert max-w-none">
                            <p className="text-lg text-gray-700 dark:text-gray-300">
                                This boilerplate provides a complete, opinionated foundation for building modern web applications.
                                It combines the speed of Bun runtime with the power of React 18+, TypeScript, and a curated set
                                of production-ready libraries and tools.
                            </p>
                        </div>

                        <Tabs defaultValue="overview">
                            <TabList>
                                <Tab value="overview">Overview</Tab>
                                <Tab value="features">Features</Tab>
                                <Tab value="packages">Packages</Tab>
                                <Tab value="architecture">Architecture</Tab>
                                <Tab value="getting-started">Getting Started</Tab>
                            </TabList>

                            <TabPanel value="overview">
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">What is This Boilerplate?</h3>
                                        <p className="text-gray-700 dark:text-gray-300">
                                            This is a complete, production-ready frontend boilerplate designed to jumpstart your
                                            React application development. It includes everything you need to build modern,
                                            scalable web applications with best practices built-in.
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Why Bun?</h3>
                                        <p className="text-gray-700 dark:text-gray-300">
                                            Bun is an incredibly fast JavaScript runtime, bundler, and package manager written in Zig.
                                            It provides native TypeScript support, built-in bundling, and significantly faster
                                            performance compared to Node.js and traditional bundlers.
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Key Highlights</h3>
                                        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                                            <li>⚡ Lightning-fast development with Bun runtime</li>
                                            <li>🎨 Complete UI component library with Tailwind CSS</li>
                                            <li>🌙 Built-in dark mode support</li>
                                            <li>📱 PWA-ready with service worker</li>
                                            <li>🔍 SEO optimized with react-helmet-async</li>
                                            <li>🔌 Real-time communication with Socket.IO</li>
                                            <li>🧪 Testing setup with Bun test runner</li>
                                            <li>📦 Type-safe with strict TypeScript</li>
                                        </ul>
                                    </div>
                                </div>
                            </TabPanel>

                            <TabPanel value="features">
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Core Features</h3>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Hot Module Replacement</h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    Instant updates during development with state preservation
                                                </p>
                                            </div>
                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">TypeScript</h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    Strict TypeScript configuration for type safety
                                                </p>
                                            </div>
                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Tailwind CSS</h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    Utility-first CSS with dark mode and custom configuration
                                                </p>
                                            </div>
                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">State Management</h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    Zustand for UI state, React Query for server state
                                                </p>
                                            </div>
                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Routing</h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    React Router with nested routes and SEO optimization
                                                </p>
                                            </div>
                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">PWA Support</h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    Service worker, manifest, and offline caching
                                                </p>
                                            </div>
                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Socket.IO</h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    Pre-configured real-time communication client
                                                </p>
                                            </div>
                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">UI Components</h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    10+ production-ready, accessible components
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <Divider />

                                    <div>
                                        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">UI Components Included</h3>
                                        <div className="grid md:grid-cols-3 gap-3">
                                            {[
                                                'Button (variants, sizes, loading states)',
                                                'Input (text, number, password, textarea, code input)',
                                                'Select (with search)',
                                                'MultiSelect (with search)',
                                                'Tab (TabList, TabPanel)',
                                                'Table (sortable, paginated)',
                                                'Pagination',
                                                'Container',
                                                'Section',
                                                'Divider',
                                            ].map((component) => (
                                                <div key={component} className="text-sm text-gray-700 dark:text-gray-300">
                                                    • {component}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>

                            <TabPanel value="packages">
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Production Dependencies</h3>
                                        <div className="space-y-4">
                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">React Ecosystem</h4>
                                                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">react ^18.3.1</code> - React library</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">react-dom ^18.3.1</code> - React DOM renderer</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">react-router-dom ^6.26.1</code> - Client-side routing</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">react-helmet-async ^2.0.5</code> - SEO and meta tag management</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">react-hook-form ^7.53.0</code> - Performant form library</li>
                                                </ul>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">State Management</h4>
                                                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">zustand ^4.5.5</code> - Lightweight state management</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">@tanstack/react-query ^5.59.0</code> - Server state management and caching</li>
                                                </ul>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Networking & Real-time</h4>
                                                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">axios ^1.7.7</code> - HTTP client with interceptors</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">socket.io-client ^4.7.5</code> - Real-time bidirectional communication</li>
                                                </ul>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Form Validation</h4>
                                                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">@hookform/resolvers ^3.9.0</code> - Validation resolvers for react-hook-form</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">zod ^3.23.8</code> - TypeScript-first schema validation</li>
                                                </ul>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">UI & Styling</h4>
                                                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">framer-motion ^11.5.4</code> - Production-ready motion library</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">clsx ^2.1.1</code> - Utility for constructing className strings</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">class-variance-authority ^0.7.0</code> - Variant management for components</li>
                                                </ul>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Utilities</h4>
                                                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">lodash ^4.17.21</code> - JavaScript utility library</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">dayjs ^1.11.13</code> - Date manipulation library</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">nanoid ^5.0.7</code> - Tiny, URL-friendly unique ID generator</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">immer ^10.1.1</code> - Immutable state updates</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <Divider />

                                    <div>
                                        <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Development Dependencies</h3>
                                        <div className="space-y-4">
                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">TypeScript & Types</h4>
                                                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">typescript ^5.6.2</code> - TypeScript compiler</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">@types/react ^18.3.5</code> - React type definitions</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">@types/react-dom ^18.3.0</code> - React DOM type definitions</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">@types/lodash ^4.17.7</code> - Lodash type definitions</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">@types/node ^22.5.5</code> - Node.js type definitions</li>
                                                </ul>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Code Quality</h4>
                                                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">eslint ^9.12.0</code> - JavaScript linter</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">@typescript-eslint/eslint-plugin ^7.18.0</code> - TypeScript ESLint plugin</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">@typescript-eslint/parser ^7.18.0</code> - TypeScript ESLint parser</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">eslint-plugin-react ^7.35.2</code> - React ESLint plugin</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">eslint-plugin-react-hooks ^4.6.2</code> - React Hooks ESLint plugin</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">prettier ^3.3.3</code> - Code formatter</li>
                                                </ul>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Testing</h4>
                                                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">@testing-library/react ^16.0.1</code> - React testing utilities</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">@testing-library/jest-dom ^6.5.0</code> - Custom Jest matchers</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">@testing-library/user-event ^14.5.2</code> - User interaction simulation</li>
                                                </ul>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Styling</h4>
                                                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">tailwindcss ^3.4.11</code> - Utility-first CSS framework</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">autoprefixer ^10.4.20</code> - CSS vendor prefixer</li>
                                                    <li><code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">postcss ^8.4.47</code> - CSS post-processor</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>

                            <TabPanel value="architecture">
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Project Structure</h3>
                                        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg font-mono text-sm">
                                            <pre className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
{`src/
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
 └── main.tsx          # Application entry point`}
                                            </pre>
                                        </div>
                                    </div>

                                    <Divider />

                                    <div>
                                        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Path Aliases</h3>
                                        <p className="text-gray-700 dark:text-gray-300 mb-3">
                                            The project uses path aliases for cleaner imports. Configured in <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">tsconfig.json</code>:
                                        </p>
                                        <div className="grid md:grid-cols-2 gap-2 text-sm">
                                            {[
                                                { alias: '@app/*', path: 'src/app/*' },
                                                { alias: '@components/*', path: 'src/components/*' },
                                                { alias: '@hooks/*', path: 'src/hooks/*' },
                                                { alias: '@utils/*', path: 'src/utils/*' },
                                                { alias: '@services/*', path: 'src/services/*' },
                                                { alias: '@stores/*', path: 'src/stores/*' },
                                                { alias: '@routes/*', path: 'src/routes/*' },
                                                { alias: '@providers/*', path: 'src/providers/*' },
                                                { alias: '@assets/*', path: 'src/assets/*' },
                                                { alias: '@styles/*', path: 'src/styles/*' },
                                                { alias: '@types/*', path: 'src/types/*' },
                                            ].map(({ alias, path }) => (
                                                <div key={alias} className="flex items-center gap-2">
                                                    <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono">
                                                        {alias}
                                                    </code>
                                                    <span className="text-gray-500 dark:text-gray-400">→</span>
                                                    <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono">
                                                        {path}
                                                    </code>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <Divider />

                                    <div>
                                        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Architecture Patterns</h3>
                                        <div className="space-y-4">
                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">State Management Strategy</h4>
                                                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                    <li>• <strong>Zustand</strong> for UI state (theme, modals, client-side state)</li>
                                                    <li>• <strong>React Query</strong> for server state (API data, caching, synchronization)</li>
                                                    <li>• Clear separation of concerns between UI and server state</li>
                                                </ul>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Networking Layer</h4>
                                                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                    <li>• Axios-based HTTP client with interceptors</li>
                                                    <li>• Automatic token injection and refresh handling</li>
                                                    <li>• Error normalization and global error handling</li>
                                                    <li>• Socket.IO singleton for real-time communication</li>
                                                </ul>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Component Architecture</h4>
                                                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                                    <li>• Fully typed with TypeScript</li>
                                                    <li>• Accessible (ARIA attributes, keyboard navigation)</li>
                                                    <li>• Theme-aware (dark mode support)</li>
                                                    <li>• Composable and reusable</li>
                                                    <li>• Styled with Tailwind CSS</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>

                            <TabPanel value="getting-started">
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Quick Start Guide</h3>
                                        <div className="space-y-4">
                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">1. Prerequisites</h4>
                                                <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                                                    Install <a href="https://bun.sh" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Bun</a> (latest stable version)
                                                </p>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">2. Installation</h4>
                                                <pre className="bg-gray-900 text-gray-100 p-3 rounded text-sm overflow-x-auto">
                                                    <code>bun install</code>
                                                </pre>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">3. Development</h4>
                                                <pre className="bg-gray-900 text-gray-100 p-3 rounded text-sm overflow-x-auto">
                                                    <code>bun dev</code>
                                                </pre>
                                                <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                                                    The application will be available at <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">http://localhost:3000</code>
                                                </p>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">4. Available Scripts</h4>
                                                <div className="space-y-2 text-sm">
                                                    <div>
                                                        <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">bun dev</code>
                                                        <span className="ml-2 text-gray-700 dark:text-gray-300">Start development server</span>
                                                    </div>
                                                    <div>
                                                        <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">bun build</code>
                                                        <span className="ml-2 text-gray-700 dark:text-gray-300">Build for production</span>
                                                    </div>
                                                    <div>
                                                        <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">bun test</code>
                                                        <span className="ml-2 text-gray-700 dark:text-gray-300">Run tests</span>
                                                    </div>
                                                    <div>
                                                        <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">bun lint</code>
                                                        <span className="ml-2 text-gray-700 dark:text-gray-300">Lint code</span>
                                                    </div>
                                                    <div>
                                                        <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">bun format</code>
                                                        <span className="ml-2 text-gray-700 dark:text-gray-300">Format code</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">5. Environment Variables</h4>
                                                <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                                                    Create a <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">.env</code> file in the root directory:
                                                </p>
                                                <pre className="bg-gray-900 text-gray-100 p-3 rounded text-sm overflow-x-auto">
                                                    <code>{`VITE_API_BASE_URL=http://localhost:3000/api
VITE_SOCKET_URL=http://localhost:3000`}</code>
                                                </pre>
                                            </div>
                                        </div>
                                    </div>

                                    <Divider />

                                    <div>
                                        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Next Steps</h3>
                                        <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                                            <li>• Explore the component library in <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">src/components/</code></li>
                                            <li>• Check out example routes in <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">src/routes/</code></li>
                                            <li>• Review the HTTP client setup in <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">src/services/http.ts</code></li>
                                            <li>• Customize the theme store in <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">src/stores/themeStore.ts</code></li>
                                            <li>• Read the full documentation in the <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">docs/</code> directory</li>
                                        </ul>
                                    </div>
                                </div>
                            </TabPanel>
                        </Tabs>
                    </div>
                </Section>
            </Container>
        </>
    );
}
