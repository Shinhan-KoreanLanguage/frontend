import { useEffect, useState } from 'react'
import { Outlet, useOutletContext } from 'react-router'
import { getCurrentUser } from '@/api/userApi.js'
import Header from '@/components/Header.jsx'
import Sidebar from '@/components/Sidebar.jsx'
import './MainLayout.css'

function MainLayout({ homePath, userNickname }) {
  const appContext = useOutletContext()
  const { copy } = appContext
  const [currentUser, setCurrentUser] = useState(null)
  const [currentUserError, setCurrentUserError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const loadCurrentUser = async () => {
      try {
        const user = await getCurrentUser({ signal: controller.signal })

        setCurrentUser(user)
        setCurrentUserError('')
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setCurrentUserError(error instanceof Error ? error.message : '')
      }
    }

    loadCurrentUser()
    return () => controller.abort()
  }, [])

  const layoutContext = {
    ...appContext,
    currentUser,
    currentUserError,
    setCurrentUser,
  }

  return (
    <div className="main-layout">
      <Header
        copy={copy.layout}
        homePath={homePath}
        userNickname={currentUser?.nickname ?? userNickname}
      />

      <div className="layout-body">
        <Sidebar copy={copy.layout} />

        <main className="layout-content">
          <Outlet context={layoutContext} />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
