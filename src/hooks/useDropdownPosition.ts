import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { DropdownPosition } from '../utils/types';

export function useDropdownPosition() {
  const [position, setPosition] = useState<DropdownPosition>(
    DropdownPosition.BOTTOM_RIGHT
  );
  const [visible, setVisible] = useState(true);

  const dropdownRef = useRef<HTMLUListElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const calculatePosition = useCallback(() => {
    if (!dropdownRef.current || !triggerRef.current) return;
    const dropdownRect = dropdownRef.current.getBoundingClientRect();
    const triggerRect = triggerRef.current.getBoundingClientRect();

    if (dropdownRect.width === 0 || dropdownRect.height === 0) return;

    const placeRight = window.innerWidth - triggerRect.right;
    const placeLeft = triggerRect.left;
    const placeBottom = window.innerHeight - triggerRect.bottom;
    const placeTop = triggerRect.top;

    const fitsRight = placeRight >= dropdownRect.width;
    const fitsLeft = placeLeft >= dropdownRect.width;
    const fitsBottom = placeBottom >= dropdownRect.height;
    const fitsTop = placeTop >= dropdownRect.height;

    let newPosition: DropdownPosition = DropdownPosition.BOTTOM_RIGHT;

    if (fitsBottom && fitsRight) {
      newPosition = DropdownPosition.BOTTOM_RIGHT;
    } else if (fitsBottom && fitsLeft) {
      newPosition = DropdownPosition.BOTTOM_LEFT;
    } else if (fitsTop && fitsRight) {
      newPosition = DropdownPosition.TOP_RIGHT;
    } else if (fitsTop && fitsLeft) {
      newPosition = DropdownPosition.TOP_LEFT;
    }

    setPosition(newPosition);
  }, []);

  useLayoutEffect(() => {
    calculatePosition();
  });

  useEffect(() => {
    if (!triggerRef.current) return;

    const observer = new IntersectionObserver(
      entries => {
        setVisible(entries[0].isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(triggerRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    window.addEventListener('resize', calculatePosition);
    window.addEventListener('scroll', calculatePosition);

    return () => {
      window.removeEventListener('resize', calculatePosition);
      window.removeEventListener('scroll', calculatePosition);
    };
  }, [calculatePosition]);

  return { position, visible, dropdownRef, triggerRef };
}
