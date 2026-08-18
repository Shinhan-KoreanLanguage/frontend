import { Link } from 'react-router'
import './Header.css'

function Header({ homePath = '/home', userNickname: nickname }) {
  const userNickname = nickname ?? localStorage.getItem('nickname') ?? '사용자'

  const handleGuideClick = () => {
    alert('학습 가이드 페이지 준비 중입니다.')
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
          학습 가이드
        </button>

        <Link
          className="user-profile"
          to="/mypage"
        >
          <span aria-hidden="true" className="profile-avatar">👤</span>
          <span className="user-name">{userNickname} 님</span>
        </Link>
      </div>
    </header>
  )
}

export default Header
