import { Outlet, useOutletContext } from 'react-router'
import Header from '@/components/Header.jsx'
import Sidebar from '@/components/Sidebar.jsx'
import './MainLayout.css'

function MainLayout({ homePath, userNickname }) {
  const appContext = useOutletContext()
  const { copy } = appContext

  return (
    <div className="main-layout">
      <Header
        copy={copy.layout}
        homePath={homePath}
        userNickname={userNickname}
      />

      <div className="layout-body">
        <Sidebar copy={copy.layout} />

        <main className="layout-content">
          <Outlet context={appContext} />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
