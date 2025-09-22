import { useEffect, type RefObject } from 'react';

export function useClickOutside(
  onOutside: () => void,
  dropdownRef: RefObject<HTMLUListElement | null>,
  triggerRef: RefObject<HTMLDivElement | null>
) {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        dropdownRef.current &&
        triggerRef.current &&
        !dropdownRef.current.contains(target) &&
        !triggerRef.current.contains(target)
      ) {
        onOutside();
      }
    };

    document.addEventListener('mousedown', handleClick);

    return () => {
      document.removeEventListener('mousedown', handleClick);
    };
  }, [dropdownRef, triggerRef, onOutside]);
}
