import { LuBookOpen, LuMessageSquare } from 'react-icons/lu'
import { useOutletContext } from 'react-router'
import LearningTypeCard from '@/components/learning/LearningTypeCard.jsx'
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
} from '@/localization/authTranslations.js'
import { learningTranslations } from '@/localization/learningTranslations.js'

const LEARNING_TYPES = [
  {
    id: 'words',
    Icon: LuBookOpen,
    to: '/learning/words',
    variant: 'blue',
  },
  {
    id: 'sentences',
    Icon: LuMessageSquare,
    to: '/learning/sentences',
    variant: 'green',
  },
]

function getStoredLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_STORAGE_KEY)
  } catch {
    return null
  }
}

function Learning() {
  const outletContext = useOutletContext()
  const language = outletContext?.language ?? getStoredLanguage() ?? DEFAULT_LANGUAGE
  const copy = learningTranslations[language] ?? learningTranslations[DEFAULT_LANGUAGE]

  return (
    <section
      aria-labelledby="learning-title"
      className="w-full pt-3 sm:pt-4"
    >
      <header>
        <h1
          className="text-2xl font-bold tracking-[-0.02em] text-slate-950 sm:text-[28px]"
          id="learning-title"
        >
          {copy.title}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
          {copy.description}
        </p>
      </header>

      <div className="mx-auto mt-12 grid w-full max-w-[700px] grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 sm:gap-8">
        {LEARNING_TYPES.map(({ Icon, id, to, variant }) => (
          <LearningTypeCard
            description={copy.types[id].description}
            Icon={Icon}
            key={id}
            title={copy.types[id].title}
            to={to}
            variant={variant}
          />
        ))}
      </div>
    </section>
  )
}

export default Learning
