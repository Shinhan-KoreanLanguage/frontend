import {
  FiBookOpen,
  FiCheckCircle,
  FiClock,
  FiMessageSquare,
  FiRefreshCw,
} from 'react-icons/fi'
import { useLoaderData } from 'react-router'
import './Stats.css'
import AccuracyChart from './components/AccuracyChart.jsx'

function SummaryCard({ count, error, icon: Icon, title, variant }) {
  return (
    <article className="stats__summary-card">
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
            불러오기 실패
          </p>
        ) : (
          <strong
            className={`stats__summary-count stats__summary-count--${variant}`}
          >
            {count.toLocaleString()}개
          </strong>
        )}
      </div>
    </article>
  )
}

function ProgressChart({ error, progress }) {
  if (error) {
    return (
      <article className="stats__panel stats__progress">
        <h2>전체 학습률</h2>
        <p className="stats__state stats__state--error" role="alert">
          {error}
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
      description: '정확도 85% 이상으로 완료한 항목입니다.',
      icon: FiCheckCircle,
      label: '완료한 학습',
      variant: 'completed',
    },
    {
      count: progress.needsReview,
      description: '정확도 85% 미만으로 아직 완료하지 않은 항목입니다.',
      icon: FiRefreshCw,
      label: '재학습 필요',
      variant: 'review',
    },
    {
      count: progress.incomplete,
      description: '아직 한 번도 학습하지 않은 항목입니다.',
      icon: FiClock,
      label: '미완료',
      variant: 'incomplete',
    },
  ]

  return (
    <article className="stats__panel stats__progress">
      <h2>전체 학습률</h2>

      <div className="stats__progress-content">
        <div
          aria-label={`전체 학습률 ${progress.overallRate}%`}
          className="stats__donut"
          role="img"
          style={{
            '--completed-angle': `${completedAngle}deg`,
            '--needs-review-angle': `${needsReviewAngle}deg`,
          }}
        >
          <div className="stats__donut-center">
            <strong>{progress.overallRate}%</strong>
            <span>전체 완료율</span>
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
                      {item.count.toLocaleString()}개 ({percentage}%)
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

function WrongAnswerList({ error, items }) {
  const hasItems = items.length > 0

  return (
    <aside className="stats__panel stats__wrong-answers">
      <h2>최다 오답 리스트</h2>

      {error ? (
        <p className="stats__state stats__state--error" role="alert">
          {error}
        </p>
      ) : hasItems ? (
        <ol>
          {items.map((item, index) => (
            <li key={item.contentId}>
              <span className="stats__wrong-rank">{index + 1}</span>
              <span className="stats__wrong-text">{item.text}</span>
              <strong>{item.wrongCount}회</strong>
            </li>
          ))}
        </ol>
      ) : (
        <p className="stats__state">아직 오답 기록이 없습니다.</p>
      )}

      <button
        aria-label="전체 오답 리스트 보기 (준비 중)"
        className="stats__wrong-more"
        disabled
        type="button"
      >
        <span>전체 오답 리스트 보기</span>
        <span className="stats__wrong-ready">준비 중</span>
      </button>
    </aside>
  )
}

function Stats() {
  const { errors, stats } = useLoaderData()

  return (
    <section className="stats-page">
      <header className="stats__heading">
        <h1>나의 학습 통계</h1>
        <p>학습 데이터를 분석하여 실력을 확인해 보세요.</p>
      </header>

      <div className="stats__layout">
        <div className="stats__main">
          <div className="stats__summary">
            <SummaryCard
              count={stats.learnedWordCount}
              error={errors.summary}
              icon={FiBookOpen}
              title="학습한 단어 수"
              variant="word"
            />
            <SummaryCard
              count={stats.practicedSentenceCount}
              error={errors.summary}
              icon={FiMessageSquare}
              title="학습한 문장 수"
              variant="sentence"
            />
          </div>

          <AccuracyChart
            data={stats.accuracyHistory}
            error={errors.accuracy}
          />
          <ProgressChart
            error={errors.progress}
            progress={stats.learningProgress}
          />
        </div>

        <WrongAnswerList
          error={errors.wrongAnswers}
          items={stats.mostIncorrect}
        />
      </div>
    </section>
  )
}

export default Stats
