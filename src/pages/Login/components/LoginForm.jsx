import { useState } from 'react'
import { Form, Link, useActionData, useNavigation } from 'react-router'
import FormField from '@/pages/Signup/components/FormField.jsx'
import SocialSignupButtons from '@/pages/Signup/components/SocialSignupButtons.jsx'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const actionData = useActionData()
  const navigation = useNavigation()
  const isSubmitting = navigation.state === 'submitting'
  const isEmailValid = EMAIL_PATTERN.test(email)
  const isLoginDisabled = !isEmailValid || !password || isSubmitting

  return (
    <>
      <Form className="grid gap-6" method="post">
        <FormField
          autoComplete="email"
          id="login-email"
          label="이메일"
          name="email"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="이메일을 입력해주세요."
          required
          type="email"
          value={email}
        />
        <FormField
          autoComplete="current-password"
          id="login-password"
          label="비밀번호"
          name="password"
          onChange={(event) => setPassword(event.target.value)}
          placeholder="비밀번호를 입력해주세요."
          required
          type="password"
          value={password}
        />

        {actionData?.errorMessage && (
          <p className="text-sm text-red-600" role="alert">
            {actionData.errorMessage}
          </p>
        )}

        <button
          className="
            h-11 w-full rounded-md
            bg-[#3155f5] text-sm font-semibold text-white
            transition enabled:hover:bg-[#2849dc]
            disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600
          "
          aria-busy={isSubmitting}
          disabled={isLoginDisabled}
          type="submit"
        >
          {isSubmitting ? '로그인 중...' : '로그인'}
        </button>
      </Form>

      <div className="my-8 flex items-center gap-4" role="separator">
        <span className="h-px flex-1 bg-slate-200" />
        <span className="text-xs text-slate-500">또는</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <SocialSignupButtons />

      <p className="mt-6 text-center text-sm text-slate-700">
        계정이 없으신가요?{' '}
        <Link
          className="font-semibold text-blue-600 hover:underline"
          to="/signup"
        >
          회원가입하러 가기
        </Link>
      </p>
    </>
  )
}

export default LoginForm
