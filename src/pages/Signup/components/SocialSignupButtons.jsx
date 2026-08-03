import { FaFacebook } from 'react-icons/fa6'
import { FcGoogle } from 'react-icons/fc'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

const socialProviders = [
  {
    Icon: FcGoogle,
    name: 'Google',
    provider: 'google',
    label: 'Google로 계속하기',
    iconClassName: '',
  },
  {
    Icon: FaFacebook,
    name: 'Facebook',
    provider: 'facebook',
    label: 'Facebook으로 계속하기',
    iconClassName: 'text-[#1877f2]',
  },
]

function handleSocialLogin(provider) {
  if (!API_BASE_URL) {
    console.error('API 주소가 설정되지 않았습니다.')
    return
  }

  const loginUrl = new URL(
    `/api/v1/auth/social/${provider}/login-url`,
    API_BASE_URL,
  )

  window.location.assign(loginUrl.toString())
}

function SocialSignupButtons() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {socialProviders.map(({ Icon, iconClassName, label, name, provider }) => (
        <button
          className="
            flex h-11 min-w-0 cursor-pointer items-center justify-center gap-2 rounded-md px-3
            border border-slate-300 bg-white
            text-sm font-medium text-slate-800
            transition hover:bg-slate-50
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600
          "
          key={name}
          onClick={() => handleSocialLogin(provider)}
          type="button"
        >
          <Icon
            aria-hidden="true"
            className={`shrink-0 ${iconClassName}`}
            focusable="false"
            size={20}
          />
          <span className="truncate">{label}</span>
        </button>
      ))}
    </div>
  )
}

export default SocialSignupButtons
