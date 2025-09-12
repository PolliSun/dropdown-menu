import { useEffect, useState, type ReactNode } from 'react';
import { useClickOutside } from '../../hooks/useClickOutside';
import styles from './DropdownMenu.module.css';
import { DropdownMenuItem } from '../DropdownItem/DropdownMenuItem';
import { useDropdownPosition } from '../../hooks/useDropdownPosition';
import type { Item } from '../../utils/types';

type DropdownMenuProps = {
  items: Item[];
  trigger: ReactNode;
};

export const DropdownMenu = ({ items, trigger }: DropdownMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { position, visible, dropdownRef, triggerRef, calculatePosition } =
    useDropdownPosition();

  useClickOutside(() => {
    if (isOpen) {
      setIsOpen(false);
    }
  }, dropdownRef);

  useEffect(() => {
    if (isOpen && dropdownRef.current) {
      calculatePosition();
    }
  }, [isOpen, calculatePosition, dropdownRef]);

  const handleClickItem = (label: string) => {
    setIsOpen(false);
    console.log(label);
  };

  const handleToggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={styles.dropdown}>
      <div ref={triggerRef} onClick={handleToggleDropdown}>
        {trigger}
      </div>
      {isOpen && (
        <ul
          className={`${styles.dropdown__list} ${styles[position]} ${!visible ? styles.hidden : ''}`}
          ref={dropdownRef}
        >
          {items.map(item => (
            <DropdownMenuItem
              key={item.label}
              item={item}
              onClickItem={handleClickItem}
            />
          ))}
        </ul>
      )}
    </div>
  );
};
