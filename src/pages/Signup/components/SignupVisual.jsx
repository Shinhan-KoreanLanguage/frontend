import dummyImage from '@/assets/images/Dummy.png'

function SignupVisual() {
  return (
    <aside
      aria-label="한국어 학습 캐릭터"
      className="hidden min-h-[560px] items-center justify-center lg:flex"
    >
      <img
        alt="한국어 학습을 안내하는 캐릭터"
        className="h-auto w-full max-w-[520px] object-contain"
        src={dummyImage}
      />
    </aside>
  )
}

export default SignupVisual
