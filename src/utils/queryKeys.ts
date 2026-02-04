export const queryKeys = {
  all: ['all'] as const,
  users: {
    all: ['users'] as const,
    detail: (id: string) => ['users', id] as const,
    list: (filters?: Record<string, unknown>) => ['users', 'list', filters] as const,
  },
} as const;

