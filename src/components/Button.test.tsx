import { describe, it, expect } from 'bun:test';
import { renderWithProviders } from '@test/utils';
import { Button } from './Button';

describe('Button', () => {
  it('renders correctly', () => {
    const { getByText } = renderWithProviders(<Button>Click me</Button>);
    expect(getByText('Click me')).toBeTruthy();
  });

  it('renders with loading state', () => {
    const { container } = renderWithProviders(<Button loading>Loading</Button>);
    const spinner = container.querySelector('svg.animate-spin');
    expect(spinner).toBeTruthy();
  });

  it('is disabled when disabled prop is true', () => {
    const { getByRole } = renderWithProviders(<Button disabled>Disabled</Button>);
    const button = getByRole('button');
    expect(button.hasAttribute('disabled')).toBe(true);
  });
});

