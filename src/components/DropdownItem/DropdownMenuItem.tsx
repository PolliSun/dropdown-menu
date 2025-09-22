import styles from './DropdownMenuItem.module.css';
import type { Item } from '../../utils/types';

type DropdownMenuItemProps = {
  item: Item;
  onClickItem: (label: string) => void;
  selected: boolean;
};

export const DropdownMenuItem = ({
  item,
  onClickItem,
  selected,
}: DropdownMenuItemProps) => {
  return (
    <li onClick={() => onClickItem(item.label)}>
      <button className={`${styles.item} ${selected ? styles.item__selected : ''}`}>
        <p className={styles.item__label}>{item.label}</p>
        <div className={styles.item__icon}>{item.icon}</div>
      </button>
    </li>
  );
};
