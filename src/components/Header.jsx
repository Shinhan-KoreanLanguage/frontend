import { Link } from 'react-router'
import './Header.css'

function Header({ copy, homePath = '/home', userNickname: nickname }) {
  const userNickname = nickname ?? localStorage.getItem('nickname') ?? copy.userFallback

  const handleGuideClick = () => {
    alert(copy.guideReady)
  }

  return (
    <header className="app-header">
      <Link className="header-brand" to={homePath}>
        <span aria-hidden="true" className="brand-logo-icon">💬</span>
        <span className="brand-title">SpeakKorean</span>
      </Link>

      <div className="header-right">
        <button
          className="guide-btn"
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
  )
}

export default Header
