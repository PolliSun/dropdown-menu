import type { ReactNode } from 'react';

export type Item = {
  label: string;
  icon: ReactNode;
};

export type DropdownPosition =
  | 'bottom-right'
  | 'top-right'
  | 'bottom-left'
  | 'top-left';
