import { NavLink } from 'react-router'
import './Sidebar.css'

const navigation = [
  { to: '/home', label: '홈', end: true },
  { to: '/learning', label: '학습 선택', end: true },
  { to: '/learning/words', label: '단어 학습' },
  { to: '/learning/sentences', label: '문장 학습' },
  { to: '/learning/culture', label: '문화 학습' },
  { to: '/game', label: '게임' },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <nav className="sidebar__nav" aria-label="주요 메뉴">
        {navigation.map(({ to, label, end }) => (
          <NavLink
            className={({ isActive }) =>
              `sidebar__link${isActive ? ' sidebar__link--active' : ''}`
            }
            end={end}
            key={to}
            to={to}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
