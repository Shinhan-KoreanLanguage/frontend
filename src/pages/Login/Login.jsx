import { useOutletContext } from 'react-router'
import LanguageSelector from '@/components/LanguageSelector.jsx'
import LoginForm from '@/pages/Login/components/LoginForm.jsx'
import SignupVisual from '@/pages/Signup/components/SignupVisual.jsx'

function Login() {
  const { copy } = useOutletContext()

  return (
    <main className="relative min-h-screen bg-white text-slate-950">
      <LanguageSelector />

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
              {copy.common.welcome}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {copy.login.subtitle}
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
