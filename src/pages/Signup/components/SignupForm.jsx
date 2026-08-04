import { useState } from 'react'
import { Form, Link, useActionData, useNavigation } from 'react-router'
import FormField from './FormField.jsx'
import SocialSignupButtons from './SocialSignupButtons.jsx'

function SignupForm() {
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false)
  const actionData = useActionData()
  const navigation = useNavigation()
  const isSubmitting = navigation.state === 'submitting'

  return (
    <>
      <Form className="grid gap-6" id="signup-form" method="post">
        <FormField
          autoComplete="nickname"
          id="signup-nickname"
          label="이름"
          name="nickname"
          placeholder="이름을 입력해주세요."
          required
          type="text"
        />
        <FormField
          autoComplete="email"
          id="signup-email"
          label="이메일"
          name="email"
          placeholder="이메일을 입력해주세요."
          required
          type="email"
        />
        <FormField
          autoComplete="new-password"
          id="signup-password"
          label="비밀번호"
          maxLength={20}
          minLength={8}
          name="password"
          placeholder="8~20자로 입력해주세요."
          required
          type="password"
        />

        <div className="flex items-start gap-2 text-xs text-slate-600">
          <input
            className="mt-0.5 size-4 shrink-0 accent-blue-600"
            id="signup-terms"
            name="terms"
            onChange={(event) => setHasAcceptedTerms(event.target.checked)}
            required
            type="checkbox"
            checked={hasAcceptedTerms}
          />
          <p>
            <Link className="font-medium text-blue-600 hover:underline" to="/terms">
              이용약관
            </Link>{' '}
            및{' '}
            <Link className="font-medium text-blue-600 hover:underline" to="/privacy">
              개인정보처리방침
            </Link>
            에 동의합니다.
          </p>
        </div>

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
          disabled={!hasAcceptedTerms || isSubmitting}
          type="submit"
        >
          {isSubmitting ? '회원가입 중...' : '회원가입'}
        </button>
      </Form>

      <div className="my-8 flex items-center gap-4" role="separator">
        <span className="h-px flex-1 bg-slate-200" />
        <span className="text-xs text-slate-500">또는</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <SocialSignupButtons />

      <p className="mt-6 text-center text-sm text-slate-700">
        계정이 있으신가요?{' '}
        <Link className="font-semibold text-blue-600 hover:underline" to="/login">
          로그인하러 가기
        </Link>
      </p>
    </>
  )
}

export default SignupForm
