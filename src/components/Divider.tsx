import { cn } from '@utils/cn';

export interface DividerProps {
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export function Divider({ className, orientation = 'horizontal' }: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <div
        className={cn('w-px h-full bg-gray-200 dark:bg-gray-700', className)}
        role="separator"
        aria-orientation="vertical"
      />
    );
  }

  return (
    <hr
      className={cn('border-0 border-t border-gray-200 dark:border-gray-700', className)}
      role="separator"
      aria-orientation="horizontal"
    />
  );
}

