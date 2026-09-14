import { Link } from 'react-router'
import { useRef, useState } from 'react'
import LearningGuideModal from './LearningGuide/LearningGuideModal.jsx'
import './Header.css'

function Header({ copy, homePath = '/home', userNickname: nickname }) {
  const [isGuideOpen, setIsGuideOpen] = useState(false)
  const guideButtonRef = useRef(null)
  const userNickname = nickname ?? localStorage.getItem('nickname') ?? copy.userFallback

  const handleGuideClick = () => {
    setIsGuideOpen(true)
  }

  return (
    <>
    <header className="app-header">
      <Link className="header-brand" to={homePath}>
        <span aria-hidden="true" className="brand-logo-icon">💬</span>
        <span className="brand-title">SpeakKorean</span>
      </Link>

      <div className="header-right">
        <button
          className="guide-btn"
          ref={guideButtonRef}
          aria-haspopup="dialog"
          onClick={handleGuideClick}
          type="button"
        >
          {copy.guide}
        </button>

        <Link className="user-profile" to="/mypage">
          <span aria-hidden="true" className="profile-avatar">👤</span>
          <span className="user-name">{userNickname}{copy.userSuffix}</span>
        </Link>
      </div>
    </header>
    {isGuideOpen && (
      <LearningGuideModal copy={copy} onClose={() => {
        setIsGuideOpen(false)
        guideButtonRef.current?.focus()
      }} />
    )}
    </>
  )
}

export default Header
