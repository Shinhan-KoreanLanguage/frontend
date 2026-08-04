import dummyImage from '@/assets/images/Dummy.png'
import { useOutletContext } from 'react-router'

function SignupVisual() {
  const { copy } = useOutletContext()

  return (
    <aside
      aria-label={copy.signup.visualLabel}
      className="hidden min-h-[560px] items-center justify-center lg:flex"
    >
      <img
        alt={copy.signup.visualAlt}
        className="h-auto w-full max-w-[520px] object-contain"
        src={dummyImage}
      />
    </aside>
  )
}

export default SignupVisual
