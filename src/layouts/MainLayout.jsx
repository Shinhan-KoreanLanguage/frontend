import { Outlet } from 'react-router'
import Header from '@/components/Header.jsx'
import Sidebar from '@/components/Sidebar.jsx'
import './MainLayout.css'

function MainLayout() {
  return (
    <div className="main-layout">
      <Header />
      <div className="main-layout__body">
        <Sidebar />
        <Outlet />
      </div>
    </div>
  )
}

export default MainLayout
