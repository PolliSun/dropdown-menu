import './App.css';
import { DropdownMenu } from './components/DropdownMenu/DropdownMenu';
import {
  MoreVertical,
  Settings,
  User,
  Share2,
  Trash2,
  Edit,
} from 'react-feather';

const mockItems = [
  {
    label: 'Поделиться в социальных сетях',
    icon: <Share2 size={16} />,
  },
  {
    label: 'Редактировать страницу',
    icon: <Edit size={16} />,
  },
  {
    label: 'Удалить страницу',
    icon: <Trash2 size={16} />,
  },
];

function App() {
  return (
    <div className="app">
      <DropdownMenu
        items={mockItems}
        trigger={
          <button className="dropdown__button">
            <Settings size={16} />
          </button>
        }
      />
      <DropdownMenu
        items={mockItems}
        trigger={
          <div className="dropdown__button">
            <MoreVertical size={16} />
          </div>
        }
      />
      <DropdownMenu
        items={mockItems}
        trigger={
          <article className="dropdown__button">
            <User size={16} />
          </article>
        }
      />
    </div>
  );
}

export default App;
