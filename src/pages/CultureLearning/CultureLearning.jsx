import { LuMapPin, LuMessageCircle, LuSparkles } from 'react-icons/lu'
import { useOutletContext } from 'react-router'
import LearningTypeCard from '@/components/learning/LearningTypeCard.jsx'
import { DEFAULT_LANGUAGE } from '@/localization/authTranslations.js'
import { learningTranslations } from '@/localization/learningTranslations.js'

const CULTURE_CATEGORIES = [
  { id: 'travel', Icon: LuMapPin, path: '/learning/culture/travel', variant: 'green' },
  { id: 'kCulture', Icon: LuSparkles, path: '/learning/culture/k-culture', variant: 'purple' },
  { id: 'slang', Icon: LuMessageCircle, path: '/learning/culture/slang', variant: 'orange' },
]

function CultureLearning() {
  const outletContext = useOutletContext()
  const language = outletContext?.language ?? DEFAULT_LANGUAGE
  const copy = learningTranslations[language] ?? learningTranslations[DEFAULT_LANGUAGE]
  const cultureCopy = copy.cultureLearning

  return (
    <section aria-labelledby="culture-learning-title" className="w-full pt-3 sm:pt-4">
      <header>
        <h1
          className="text-2xl font-bold tracking-[-0.02em] text-slate-950 sm:text-[28px]"
          id="culture-learning-title"
        >
          {cultureCopy.title}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
          {cultureCopy.description}
        </p>
      </header>

      <div className="mx-auto mt-12 grid w-full max-w-[1120px] grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {CULTURE_CATEGORIES.map(({ Icon, id, path, variant }) => {
          const category = cultureCopy.categories[id]

          return (
            <LearningTypeCard
              description={category.description}
              Icon={Icon}
              key={id}
              layout="culture"
              title={category.title}
              to={path}
              variant={variant}
            />
          )
        })}
      </div>
    </section>
  )
}

export default CultureLearning
