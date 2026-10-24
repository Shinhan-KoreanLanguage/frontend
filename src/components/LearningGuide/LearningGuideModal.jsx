import { useRef, useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { LuX } from 'react-icons/lu'
import feedbackImage from '@/assets/images/learning-guide/feedback.png'
import wordsImage from '@/assets/images/learning-guide/words.png'
import practiceImage from '@/assets/images/learning-guide/practice.png'
import wrongAnswersImage from '@/assets/images/learning-guide/wrong-answers.png'
import gameImage from '@/assets/images/learning-guide/game.png'

const GUIDE_IMAGES = {
  1: feedbackImage,
  2: wordsImage,
  3: practiceImage,
  4: wrongAnswersImage,
  5: gameImage,
}

function LearningGuideModal({ copy, onClose }) {
  const [stepIndex, setStepIndex] = useState(0)
  const steps = copy.guideModal.steps
  const currentStep = steps[stepIndex]
  const currentImage = GUIDE_IMAGES[currentStep.id]
  const modalRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') onClose()
    if (event.key !== 'Tab') return
    const buttons = modalRef.current.querySelectorAll('button:not(:disabled)')
    const first = buttons[0]
    const last = buttons[buttons.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/50 p-4">
      <section
        aria-labelledby="learning-guide-title"
        aria-modal="true"
        className="max-h-[90vh] w-full min-w-0 max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 text-slate-950 sm:p-6"
        onKeyDown={handleKeyDown}
        ref={modalRef}
        role="dialog"
      >
        <div className="flex items-center gap-3">
          <h2 className="min-w-0 flex-1 text-lg font-bold" id="learning-guide-title">{copy.guide}</h2>
          <span className="shrink-0 text-sm tabular-nums text-slate-500" aria-live="polite">{currentStep.id} / {steps.length}</span>
          <button aria-label={copy.guideModal.close} className="grid size-9 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-600" onClick={onClose} ref={closeRef} type="button">
            <LuX aria-hidden size={22} />
          </button>
        </div>
        <div className={`mt-4 grid aspect-video w-full place-items-center overflow-hidden rounded-xl border ${currentImage ? 'border-slate-200 bg-slate-50' : 'border-dashed border-blue-200 bg-blue-50 p-4 text-center text-sm text-slate-500'}`}>
          {currentImage ? (
            <img
              alt={currentStep.title}
              className="h-full min-h-0 w-full min-w-0 object-contain"
              src={currentImage}
            />
          ) : copy.guideModal.preview}
        </div>
        <div className="mt-5">
          <h3 className="text-base font-semibold">{currentStep.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-500">{currentStep.description}</p>
        </div>
        <div className="mt-6 flex justify-between gap-3">
          <button className="h-10 rounded-lg border border-slate-300 px-5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40" disabled={stepIndex === 0} onClick={() => setStepIndex((index) => index - 1)} type="button">{copy.guideModal.previous}</button>
          <button className="h-10 rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700" onClick={() => {
            if (stepIndex === steps.length - 1) onClose()
            else setStepIndex((index) => index + 1)
          }} type="button">{stepIndex === steps.length - 1 ? copy.guideModal.done : copy.guideModal.next}</button>
        </div>
      </section>
    </div>,
    document.body,
  )
}

export default LearningGuideModal
