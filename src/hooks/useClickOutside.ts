import { useEffect, type RefObject } from 'react';

export function useClickOutside(
  onOutside: () => void,
  dropdownRef: RefObject<HTMLUListElement | null>
) {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        onOutside();
      }
    };

    document.addEventListener('mousedown', handleClick);

    return () => {
      document.removeEventListener('mousedown', handleClick);
    };
  }, [dropdownRef, onOutside]);
}
