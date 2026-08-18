import { Outlet, useOutletContext } from 'react-router'
import Header from '@/components/Header.jsx'
import Sidebar from '@/components/Sidebar.jsx'
import './MainLayout.css'

function MainLayout({ homePath, userNickname }) {
  const appContext = useOutletContext()

  return (
    <div className="main-layout">
      <Header homePath={homePath} userNickname={userNickname} />

      <div className="layout-body">
        <Sidebar />

        <main className="layout-content">
          <Outlet context={appContext} />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
