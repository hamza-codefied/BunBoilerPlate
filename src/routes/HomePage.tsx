import { Helmet } from 'react-helmet-async';
import { Container } from '@components/Container';
import { Section } from '@components/Section';
import { Button } from '@components/Button';
import { useThemeStore } from '@stores/themeStore';

export function HomePage() {
  const { theme, setTheme } = useThemeStore();

  return (
    <>
      <Helmet>
        <title>Home - Bun Frontend Boilerplate</title>
        <meta name="description" content="Welcome to the Bun-powered frontend boilerplate" />
        <meta property="og:title" content="Home - Bun Frontend Boilerplate" />
        <meta property="og:description" content="Welcome to the Bun-powered frontend boilerplate" />
        <meta name="twitter:card" content="summary" />
      </Helmet>

      <Container>
        <Section title="Welcome" description="Bun-powered frontend boilerplate">
          <div className="space-y-4">
            <p className="text-gray-600 dark:text-gray-400">
              This is a production-ready frontend boilerplate built with Bun, React, and TypeScript.
            </p>
            <div className="flex gap-2">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="danger">Danger Button</Button>
              <Button variant="ghost">Ghost Button</Button>
            </div>
            <div className="mt-4">
              <p className="mb-2">Current theme: {theme}</p>
              <div className="flex gap-2">
                <Button variant="primary" size="sm" onClick={() => setTheme('light')}>
                  Light
                </Button>
                <Button variant="primary" size="sm" onClick={() => setTheme('dark')}>
                  Dark
                </Button>
                <Button variant="primary" size="sm" onClick={() => setTheme('system')}>
                  System
                </Button>
              </div>
            </div>
          </div>
        </Section>
      </Container>
    </>
  );
}

