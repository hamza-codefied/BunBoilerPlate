export type Theme = 'light' | 'dark' | 'system';

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

export interface SocketEventMap {
  [key: string]: (...args: unknown[]) => void;
}

export interface QueryKeys {
  [key: string]: readonly unknown[];
}

