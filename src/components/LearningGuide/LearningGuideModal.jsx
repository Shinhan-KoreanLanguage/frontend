import { useRef, useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { LuX } from 'react-icons/lu'

const GUIDE_STEPS = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }]

function LearningGuideModal({ copy, onClose }) {
  const [stepIndex, setStepIndex] = useState(0)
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
          <span className="shrink-0 text-sm tabular-nums text-slate-500" aria-live="polite">{GUIDE_STEPS[stepIndex].id} / {GUIDE_STEPS.length}</span>
          <button aria-label={copy.guideModal.close} className="grid size-9 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-600" onClick={onClose} ref={closeRef} type="button">
            <LuX aria-hidden size={22} />
          </button>
        </div>
        <div className="mt-4 grid aspect-video w-full place-items-center rounded-xl border border-dashed border-blue-200 bg-blue-50 p-4 text-center text-sm text-slate-500">
          {copy.guideModal.preview}
        </div>
        <div className="mt-5">
          <h3 className="text-base font-semibold">{copy.guideModal.heading}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-500">{copy.guideModal.description}</p>
        </div>
        <div className="mt-6 flex justify-between gap-3">
          <button className="h-10 rounded-lg border border-slate-300 px-5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40" disabled={stepIndex === 0} onClick={() => setStepIndex((index) => index - 1)} type="button">{copy.guideModal.previous}</button>
          <button className="h-10 rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700" onClick={() => {
            if (stepIndex === GUIDE_STEPS.length - 1) onClose()
            else setStepIndex((index) => index + 1)
          }} type="button">{stepIndex === GUIDE_STEPS.length - 1 ? copy.guideModal.done : copy.guideModal.next}</button>
        </div>
      </section>
    </div>,
    document.body,
  )
}

export default LearningGuideModal
