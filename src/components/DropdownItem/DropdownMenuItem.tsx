import styles from './DropdownMenuItem.module.css';
import type { Item } from '../../utils/types';

type DropdownMenuItemProps = {
  item: Item;
  onClickItem: (label: string) => void;
};

export const DropdownMenuItem = ({
  item,
  onClickItem,
}: DropdownMenuItemProps) => {
  return (
    <li onClick={() => onClickItem(item.label)}>
      <button className={styles.item}>
        <p className={styles.item__label}>{item.label}</p>
        <div className={styles.item__icon}>{item.icon}</div>
      </button>
    </li>
  );
};
