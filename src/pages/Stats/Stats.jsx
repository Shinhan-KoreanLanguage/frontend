import {
  FiBookOpen,
  FiCheckCircle,
  FiClock,
  FiMessageSquare,
  FiRefreshCw,
} from 'react-icons/fi'
import {
  Link,
  useLoaderData,
  useOutletContext,
  useRevalidator,
} from 'react-router'
import { DEFAULT_LANGUAGE } from '@/localization/authTranslations.js'
import { statsTranslations } from '@/localization/statsTranslations.js'
import './Stats.css'
import AccuracyChart from './components/AccuracyChart.jsx'

function getErrorMessage(error, fallbackMessage) {
  return error?.message || fallbackMessage
}

function SummaryCard({ copy, count, error, icon: Icon, title, to, variant }) {
  return (
    <Link className="stats__summary-card" to={to}>
      <span
        aria-hidden="true"
        className={`stats__summary-icon stats__summary-icon--${variant}`}
      >
        <Icon />
      </span>

      <div>
        <h2>{title}</h2>

        {error ? (
          <p className="stats__summary-error" role="alert">
            {getErrorMessage(error, copy.errorMessage)}
          </p>
        ) : (
          <strong
            className={`stats__summary-count stats__summary-count--${variant}`}
          >
            {copy.count(count)}
          </strong>
        )}
      </div>
    </Link>
  )
}

function ProgressChart({ copy, error, progress }) {
  if (error) {
    return (
      <article className="stats__panel stats__progress">
        <h2>{copy.title}</h2>
        <p className="stats__state stats__state--error" role="alert">
          {getErrorMessage(error, copy.errorMessage)}
        </p>
      </article>
    )
  }

  const total = progress.completed + progress.incomplete + progress.needsReview
  const completedAngle = total ? (progress.completed / total) * 360 : 0
  const needsReviewAngle = total
    ? completedAngle + (progress.needsReview / total) * 360
    : 0
  const progressItems = [
    {
      count: progress.completed,
      description: copy.items.completed.description,
      icon: FiCheckCircle,
      label: copy.items.completed.label,
      variant: 'completed',
    },
    {
      count: progress.needsReview,
      description: copy.items.review.description,
      icon: FiRefreshCw,
      label: copy.items.review.label,
      variant: 'review',
    },
    {
      count: progress.incomplete,
      description: copy.items.incomplete.description,
      icon: FiClock,
      label: copy.items.incomplete.label,
      variant: 'incomplete',
    },
  ]

  return (
    <article className="stats__panel stats__progress">
      <h2>{copy.title}</h2>

      <div className="stats__progress-content">
        <div
          aria-label={copy.chartAriaLabel(progress.overallRate)}
          className="stats__donut"
          role="img"
          style={{
            '--completed-angle': `${completedAngle}deg`,
            '--needs-review-angle': `${needsReviewAngle}deg`,
          }}
        >
          <div className="stats__donut-center">
            <strong>{progress.overallRate}%</strong>
            <span>{copy.overallRateLabel}</span>
          </div>
        </div>

        <div className="stats__progress-summary">
          {progressItems.map((item) => {
            const Icon = item.icon
            const percentage = total
              ? Math.round((item.count / total) * 100)
              : 0

            return (
              <div className="stats__progress-row" key={item.variant}>
                <Icon
                  aria-hidden="true"
                  className={`stats__progress-icon stats__progress-icon--${item.variant}`}
                />

                <div>
                  <div className="stats__progress-title">
                    <strong>{item.label}</strong>
                    <span>
                      {copy.count(item.count, percentage)}
                    </span>
                  </div>
                  <p>{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </article>
  )
}

function WrongAnswerList({ copy, error, items }) {
  const hasItems = items.length > 0

  return (
    <aside className="stats__panel stats__wrong-answers">
      <h2>{copy.title}</h2>

      {error ? (
        <p className="stats__state stats__state--error" role="alert">
          {getErrorMessage(error, copy.errorMessage)}
        </p>
      ) : hasItems ? (
        <ol>
          {items.map((item, index) => (
            <li key={item.contentId}>
              <span className="stats__wrong-rank">{index + 1}</span>
              <span className="stats__wrong-text">{item.text}</span>
              <strong>{copy.count(item.wrongCount)}</strong>
            </li>
          ))}
        </ol>
      ) : (
        <p className="stats__state">{copy.emptyMessage}</p>
      )}

      <Link
        aria-label={copy.moreAriaLabel}
        className="stats__wrong-more"
        to="/wrong-answers"
      >
        {copy.moreAction}
      </Link>
    </aside>
  )
}

function Stats() {
  const { errors, stats } = useLoaderData()
  const outletContext = useOutletContext()
  const revalidator = useRevalidator()
  const language = outletContext?.language ?? DEFAULT_LANGUAGE
  const copy =
    statsTranslations[language] ?? statsTranslations[DEFAULT_LANGUAGE]
  const hasError = Object.values(errors).some(Boolean)
  const isRetrying = revalidator.state === 'loading'
  const accuracyHistory = stats.accuracyHistory.map((item) => ({
    ...item,
    label: copy.accuracy.weekLabel(item.weekNumber),
  }))

  return (
    <section className="stats-page">
      <header className="stats__heading">
        <h1>{copy.heading.title}</h1>
        <p>{copy.heading.description}</p>
      </header>

      {hasError && (
        <div className="stats__retry-notice" role="alert">
          <span>{copy.error.partialFailureMessage}</span>
          <button
            disabled={isRetrying}
            onClick={() => revalidator.revalidate()}
            type="button"
          >
            {isRetrying
              ? copy.error.retryingAction
              : copy.error.retryAction}
          </button>
        </div>
      )}

      <div className="stats__layout">
        <div className="stats__main">
          <div className="stats__summary">
            <SummaryCard
              copy={copy.summary}
              count={stats.learnedWordCount}
              error={errors.summary}
              icon={FiBookOpen}
              title={copy.summary.wordTitle}
              to="/learning/words?difficulty=BEGINNER&status=COMPLETED"
              variant="word"
            />
            <SummaryCard
              copy={copy.summary}
              count={stats.practicedSentenceCount}
              error={errors.summary}
              icon={FiMessageSquare}
              title={copy.summary.sentenceTitle}
              to="/learning/sentences?difficulty=BEGINNER&status=COMPLETED"
              variant="sentence"
            />
          </div>

          <AccuracyChart
            copy={copy.accuracy}
            data={accuracyHistory}
            error={errors.accuracy}
          />
          <ProgressChart
            copy={copy.progress}
            error={errors.progress}
            progress={stats.learningProgress}
          />
        </div>

        <WrongAnswerList
          copy={copy.wrongAnswers}
          error={errors.wrongAnswers}
          items={stats.mostIncorrect}
        />
      </div>
    </section>
  )
}

export default Stats
