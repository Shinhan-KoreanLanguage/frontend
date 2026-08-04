import { useState } from 'react'
import {
  Form,
  Link,
  useActionData,
  useNavigation,
  useOutletContext,
} from 'react-router'
import FormField from './FormField.jsx'
import SocialSignupButtons from './SocialSignupButtons.jsx'

function SignupForm() {
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false)
  const { copy } = useOutletContext()
  const actionData = useActionData()
  const navigation = useNavigation()
  const isSubmitting = navigation.state === 'submitting'

  return (
    <>
      <Form className="grid gap-6" id="signup-form" method="post">
        <FormField
          autoComplete="nickname"
          id="signup-nickname"
          label={copy.signup.name}
          name="nickname"
          placeholder={copy.signup.namePlaceholder}
          required
          type="text"
        />
        <FormField
          autoComplete="email"
          id="signup-email"
          label={copy.common.email}
          name="email"
          placeholder={copy.common.emailPlaceholder}
          required
          type="email"
        />
        <FormField
          autoComplete="new-password"
          id="signup-password"
          label={copy.common.password}
          maxLength={20}
          minLength={8}
          name="password"
          placeholder={copy.signup.passwordPlaceholder}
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
            {copy.signup.agreementPrefix}
            <Link className="font-medium text-blue-600 hover:underline" to="/terms">
              {copy.signup.terms}
            </Link>
            {copy.signup.agreementConnector}
            <Link className="font-medium text-blue-600 hover:underline" to="/privacy">
              {copy.signup.privacy}
            </Link>
            {copy.signup.agreementSuffix}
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
          {isSubmitting ? copy.signup.submitting : copy.signup.submit}
        </button>
      </Form>

      <div className="my-8 flex items-center gap-4" role="separator">
        <span className="h-px flex-1 bg-slate-200" />
        <span className="text-xs text-slate-500">{copy.common.or}</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <SocialSignupButtons />

      <p className="mt-6 text-center text-sm text-slate-700">
        {copy.signup.hasAccount}{' '}
        <Link className="font-semibold text-blue-600 hover:underline" to="/login">
          {copy.signup.loginLink}
        </Link>
      </p>
    </>
  )
}

export default SignupForm
