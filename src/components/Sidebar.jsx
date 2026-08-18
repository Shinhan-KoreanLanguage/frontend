import { NavLink } from 'react-router'
import './Sidebar.css'

const MENU_ITEMS = [
  { title: '홈', icon: '🏠', path: '/home' },
  { title: '공부용 학습', icon: '📖', path: '/learning/words' },
  { title: '문화 학습', icon: '🌐', path: '/learning/culture' },
  { title: '게임', icon: '🎮', path: '/game' },
  { title: '오답 정리', icon: '📝', path: '/wrong-notes', isReady: false },
  { title: '통계', icon: '📊', path: '/stats', isReady: false },
]

function MenuItemContent({ item }) {
  return (
    <>
      <span aria-hidden="true" className="sidebar-icon">{item.icon}</span>
      <span>{item.title}</span>
      {item.isReady === false && <span className="sidebar-status">준비 중</span>}
    </>
  )
}

function Sidebar() {
  return (
    <aside className="app-sidebar">
      <nav aria-label="주요 메뉴" className="sidebar-nav">
        {MENU_ITEMS.map((item) =>
          item.isReady === false ? (
            <button
              aria-label={`${item.title} (준비 중)`}
              className="sidebar-nav-item sidebar-nav-item--disabled"
              disabled
              key={item.path}
              type="button"
            >
              <MenuItemContent item={item} />
            </button>
          ) : (
            <NavLink
              className={({ isActive }) =>
                `sidebar-nav-item${isActive ? ' active' : ''}`
              }
              key={item.path}
              to={item.path}
            >
              <MenuItemContent item={item} />
            </NavLink>
          ),
        )}
      </nav>
    </aside>
  )
}

export default Sidebar
