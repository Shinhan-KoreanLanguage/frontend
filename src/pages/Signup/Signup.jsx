import { useOutletContext } from 'react-router'
import LanguageSelector from '@/components/LanguageSelector.jsx'
import SignupForm from '@/pages/Signup/components/SignupForm.jsx'
import SignupVisual from '@/pages/Signup/components/SignupVisual.jsx'

function Signup() {
  const { copy } = useOutletContext()

  return (
    <main className="relative min-h-screen bg-white text-slate-950">
      <LanguageSelector form="signup-form" name="nativeLanguage" />

      <div
        className="
          mx-auto grid min-h-screen w-full max-w-[1240px] items-center
          gap-12 px-6 py-12
          lg:grid-cols-[480px_minmax(0,1fr)] lg:gap-20 lg:px-10
        "
      >
        <section aria-labelledby="signup-title" className="w-full">
          <header className="mb-10">
            <h1 className="text-3xl font-bold" id="signup-title">
              {copy.common.welcome}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {copy.signup.subtitle}
            </p>
          </header>

          <SignupForm />
        </section>

        <SignupVisual />
      </div>
    </main>
  )
}

export default Signup
