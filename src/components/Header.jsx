import { Link } from 'react-router'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <Link className="header__brand" to="/home">
        Home
      </Link>
      <Link className="header__logout" to="/login">
        로그아웃
      </Link>
    </header>
  )
}

export default Header
