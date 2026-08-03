import { Form, Link } from 'react-router'
import './Signup.css'

function Signup() {
  return (
    <section className="auth-panel signup" aria-labelledby="signup-title">
      <header className="auth-panel__header">
        <h1 id="signup-title">회원가입</h1>
        <p>학습 기록을 저장할 계정을 만드세요.</p>
      </header>

      <Form className="auth-form" method="post">
        <label className="auth-form__field">
          이름
          <input autoComplete="name" name="name" required type="text" />
        </label>
        <label className="auth-form__field">
          이메일
          <input autoComplete="email" name="email" required type="email" />
        </label>
        <label className="auth-form__field">
          비밀번호
          <input
            autoComplete="new-password"
            minLength="8"
            name="password"
            required
            type="password"
          />
        </label>
        <button className="auth-form__submit" type="submit">
          회원가입
        </button>
      </Form>

      <p className="auth-panel__footer">
        이미 계정이 있나요? <Link to="/login">로그인</Link>
      </p>
    </section>
  )
}

export default Signup
