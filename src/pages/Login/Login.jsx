import { Form, Link } from 'react-router'
import './Login.css'

function Login() {
  return (
    <section className="auth-panel login" aria-labelledby="login-title">
      <header className="auth-panel__header">
        <h1 id="login-title">로그인</h1>
        <p>학습을 계속하려면 계정으로 로그인하세요.</p>
      </header>

      <Form className="auth-form" method="post">
        <label className="auth-form__field">
          이메일
          <input autoComplete="email" name="email" required type="email" />
        </label>
        <label className="auth-form__field">
          비밀번호
          <input
            autoComplete="current-password"
            name="password"
            required
            type="password"
          />
        </label>
        <button className="auth-form__submit" type="submit">
          로그인
        </button>
      </Form>

      <p className="auth-panel__footer">
        계정이 없나요? <Link to="/signup">회원가입</Link>
      </p>
    </section>
  )
}

export default Login
