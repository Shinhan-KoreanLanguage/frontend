import {
  LuBookOpen,
  LuChartNoAxesColumnIncreasing,
  LuClipboardList,
  LuGamepad2,
  LuGlobe,
  LuHouse,
} from 'react-icons/lu'
import { NavLink } from 'react-router'
import './Sidebar.css'

const MENU_ITEMS = [
  { id: 'home', Icon: LuHouse, path: '/home' },
  { id: 'study', Icon: LuBookOpen, path: '/learning' },
  { id: 'culture', Icon: LuGlobe, path: '/learning/culture' },
  { id: 'game', Icon: LuGamepad2, path: '/game' },
  { id: 'wrongNotes', Icon: LuClipboardList, path: '/wrong-answers' },
  { id: 'statistics', Icon: LuChartNoAxesColumnIncreasing, path: '/stats' },
]

function MenuItemContent({ copy, item }) {
  const { Icon } = item

  return (
    <>
      <Icon aria-hidden="true" className="sidebar-icon" />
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
