import { Form, Link } from 'react-router'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <Link className="header__brand" to="/home">
        Home
      </Link>
      <Form action="/logout" method="post">
        <button className="header__logout" type="submit">
          로그아웃
        </button>
      </Form>
    </header>
  )
}

export default Header
