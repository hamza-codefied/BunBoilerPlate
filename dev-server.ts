/// <reference path="./bun.d.ts" />
import { build } from 'bun';
import { serve } from 'bun';
import { readFileSync, existsSync, readdirSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const PORT = 3000;

console.log('Building initial bundle...');
try {
    await build({
        entrypoints: ['src/main.tsx'],
        outdir: './dist',
        target: 'browser',
        minify: false,
        sourcemap: 'inline',
        splitting: false,
    });
    console.log('Initial build completed!');
    
    const distDir = join(process.cwd(), 'dist');
    if (existsSync(distDir)) {
        const files = readdirSync(distDir);
        console.log('Built files:', files.join(', '));
    }
} catch (error) {
    console.error('Initial build failed!', error);
    process.exit(1);
}

console.log('🔄 Starting watch mode...');
const buildProcess = Bun.spawn(
    ['bun', 'build', '--watch', 'src/main.tsx', '--outdir', './dist', '--target', 'browser', '--minify=false', '--sourcemap=inline'],
    {
        stdout: 'inherit',
        stderr: 'inherit',
    }
);

const mimeTypes: Record<string, string> = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.mjs': 'application/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
};

function getMimeType(path: string): string {
    const ext = path.substring(path.lastIndexOf('.'));
    return mimeTypes[ext] || 'application/octet-stream';
}

function processTailwindCSS(filePath: string): string {
    try {
        const processed = execSync(`npx tailwindcss -i "${filePath}" --minify`, { encoding: 'utf-8' });
        return processed;
    } catch (error) {
        console.warn('Failed to process Tailwind CSS, serving raw file');
        return readFileSync(filePath, 'utf-8');
    }
}

serve({
    port: PORT,
    fetch(req) {
        const url = new URL(req.url);
        let pathname = url.pathname;

        if (pathname === '/') {
            pathname = '/index.html';
        }

        if (pathname === '/manifest.json') {
            const filePath = join(process.cwd(), 'public', 'manifest.json');
            if (existsSync(filePath)) {
                const content = readFileSync(filePath);
                return new Response(content, {
                    headers: { 'Content-Type': 'application/json' },
                });
            }
        }

        if (pathname === '/sw.js') {
            const filePath = join(process.cwd(), 'public', 'sw.js');
            if (existsSync(filePath)) {
                const content = readFileSync(filePath);
                return new Response(content, {
                    headers: { 'Content-Type': 'application/javascript' },
                });
            }
        }

        if (pathname === '/favicon.ico') {
            const filePath = join(process.cwd(), 'public', 'favicon.ico');
            if (existsSync(filePath)) {
                const content = readFileSync(filePath);
                return new Response(content, {
                    headers: { 'Content-Type': 'image/x-icon' },
                });
            }
            return new Response('', { status: 204 });
        }

        if (pathname === '/styles/globals.css' || (pathname.endsWith('.css') && !pathname.startsWith('/dist/'))) {
            const filePath = pathname.startsWith('/styles/')
                ? join(process.cwd(), 'src', pathname)
                : join(process.cwd(), pathname);
            if (existsSync(filePath)) {
                const processed = processTailwindCSS(filePath);
                return new Response(processed, {
                    headers: { 'Content-Type': 'text/css' },
                });
            }
        }

        if (pathname.startsWith('/dist/')) {
            const filePath = join(process.cwd(), pathname);
            if (existsSync(filePath)) {
                const content = readFileSync(filePath);
                return new Response(content, {
                    headers: { 'Content-Type': getMimeType(filePath) },
                });
            }
        }

        if (pathname.startsWith('/public/')) {
            const filePath = join(process.cwd(), 'public', pathname.slice(8));
            if (existsSync(filePath)) {
                const content = readFileSync(filePath);
                return new Response(content, {
                    headers: { 'Content-Type': getMimeType(filePath) },
                });
            }
        }

        if (pathname === '/index.html' || pathname.endsWith('.html')) {
            const filePath = join(process.cwd(), 'index.html');
            if (existsSync(filePath)) {
                const content = readFileSync(filePath);
                return new Response(content, {
                    headers: { 'Content-Type': 'text/html' },
                });
            }
        }

        const indexPath = join(process.cwd(), 'index.html');
        if (existsSync(indexPath)) {
            const content = readFileSync(indexPath);
            return new Response(content, {
                headers: { 'Content-Type': 'text/html' },
            });
        }

        return new Response('Not Found', { status: 404 });
    },
});

console.log(`Dev server running at http://localhost:${PORT}`);
