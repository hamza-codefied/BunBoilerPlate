declare module 'bun' {
    export interface BuildOptions {
        entrypoints: string[];
        outdir: string;
        target?: 'browser' | 'bun' | 'node';
        minify?: boolean;
        sourcemap?: 'inline' | 'external' | 'none';
        splitting?: boolean;
    }

    export function build(options: BuildOptions): Promise<void>;

    export interface ServeOptions {
        port?: number;
        fetch: (req: Request) => Response | Promise<Response>;
    }

    export function serve(options: ServeOptions): void;
}

declare module 'bun:test' {
    export function describe(name: string, fn: () => void): void;
    export function it(name: string, fn: () => void | Promise<void>): void;
    export function expect<T>(actual: T): {
        toBe(expected: T): void;
        toBeTruthy(): void;
        toBeFalsy(): void;
        toEqual(expected: T): void;
        toBeDefined(): void;
        toBeUndefined(): void;
        toBeNull(): void;
        toBeGreaterThan(expected: number): void;
        toBeLessThan(expected: number): void;
        toContain(item: unknown): void;
        toHaveLength(length: number): void;
        toThrow(error?: string | RegExp | Error): void;
        not: {
            toBe(expected: T): void;
            toBeTruthy(): void;
            toBeFalsy(): void;
            toEqual(expected: T): void;
            toBeDefined(): void;
            toBeUndefined(): void;
            toBeNull(): void;
            toContain(item: unknown): void;
            toHaveLength(length: number): void;
        };
    };
    export function beforeEach(fn: () => void | Promise<void>): void;
    export function afterEach(fn: () => void | Promise<void>): void;
    export function beforeAll(fn: () => void | Promise<void>): void;
    export function afterAll(fn: () => void | Promise<void>): void;
}

declare global {
    var Bun: {
        spawn(
            command: string[],
            options?: {
                stdout?: 'inherit' | 'pipe' | 'ignore';
                stderr?: 'inherit' | 'pipe' | 'ignore';
            }
        ): {
            exited: Promise<{ exitCode: number | null }>;
        };
    };
}

export {};
