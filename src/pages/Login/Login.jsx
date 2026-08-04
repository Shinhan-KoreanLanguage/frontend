import LoginForm from '@/pages/Login/components/LoginForm.jsx'
import SignupVisual from '@/pages/Signup/components/SignupVisual.jsx'

function Login() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <div
        className="
          mx-auto grid min-h-screen w-full max-w-[1240px] items-center
          gap-12 px-6 py-12
          lg:grid-cols-[480px_minmax(0,1fr)] lg:gap-20 lg:px-10
        "
      >
        <section aria-labelledby="login-title" className="w-full">
          <header className="mb-10">
            <h1 className="text-3xl font-bold" id="login-title">
              환영합니다!
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              로그인하여 맞춤 학습을 시작하세요.
            </p>
          </header>

          <LoginForm />
        </section>

        <SignupVisual />
      </div>
    </main>
  )
}

export default Login
