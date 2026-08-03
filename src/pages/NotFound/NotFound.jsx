import { Link } from 'react-router'
import './NotFound.css'

function NotFound() {
  return (
    <main className="not-found">
      <p className="not-found__code">404</p>
      <h1>페이지를 찾을 수 없습니다</h1>
      <Link to="/login">로그인으로 돌아가기</Link>
    </main>
  )
}

export default NotFound
