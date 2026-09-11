import { NavLink } from 'react-router'
import './Sidebar.css'

const MENU_ITEMS = [
  { id: 'home', icon: '🏠', path: '/home' },
  { id: 'study', icon: '📖', path: '/learning' },
  { id: 'culture', icon: '🌐', path: '/learning/culture' },
  { id: 'game', icon: '🎮', path: '/game' },
  { id: 'wrongNotes', icon: '📝', path: '/wrong-notes', isReady: false },
  { id: 'statistics', icon: '📊', path: '/stats', isReady: false },
]

function MenuItemContent({ copy, item }) {
  return (
    <>
      <span aria-hidden="true" className="sidebar-icon">{item.icon}</span>
      <span>{copy.menu[item.id]}</span>
      {item.isReady === false && <span className="sidebar-status">{copy.ready}</span>}
    </>
  )
}

function Sidebar({ copy }) {
  return (
    <aside className="app-sidebar">
      <nav aria-label={copy.navigationAria} className="sidebar-nav">
        {MENU_ITEMS.map((item) =>
          item.isReady === false ? (
            <button
              aria-label={`${copy.menu[item.id]} (${copy.ready})`}
              className="sidebar-nav-item sidebar-nav-item--disabled"
              disabled
              key={item.path}
              type="button"
            >
              <MenuItemContent copy={copy} item={item} />
            </button>
          ) : (
            <NavLink
              className={({ isActive }) =>
                `sidebar-nav-item${isActive ? ' active' : ''}`
              }
              end={item.path === '/learning'}
              key={item.path}
              to={item.path}
            >
              <MenuItemContent copy={copy} item={item} />
            </NavLink>
          ),
        )}
      </nav>
    </aside>
  )
}

export default Sidebar
