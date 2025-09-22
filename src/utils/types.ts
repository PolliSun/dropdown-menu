import type { ReactNode } from 'react';

export type Item = {
  label: string;
  icon: ReactNode;
};

export enum DropdownPosition {
  BOTTOM_RIGHT = 'bottom-right',
  BOTTOM_LEFT = 'bottom-left',
  TOP_RIGHT = 'top-right',
  TOP_LEFT = 'top-left',
}
