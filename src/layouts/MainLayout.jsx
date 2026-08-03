import Header from '../components/Header.jsx'
import Sidebar from '../components/Sidebar.jsx'
import './MainLayout.css'

function MainLayout({ children }) {
  return (
    <div className="main-layout">
      <Header />
      <div className="main-layout__body">
        <Sidebar />
        {children}
      </div>
    </div>
  )
}

export default MainLayout
