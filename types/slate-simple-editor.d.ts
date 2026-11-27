declare module 'slate-simple-editor' {
  import type { ComponentType } from 'react';
  import type { Blog } from './app';

  export const Editor: ComponentType<{
    header?: string;
    initialContent?: unknown;
    loading?: boolean;
    onSave: (data: Partial<Blog>) => void | Promise<void>;
  }>;

  export const SlateView: ComponentType<{
    initialContent: unknown;
  }>;
}
