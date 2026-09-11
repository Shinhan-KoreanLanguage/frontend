import WrongAnswerCard from './components/WrongAnswerCard.jsx'

const DIFFICULTY_LABELS = {
  BEGINNER: '초급',
  INTERMEDIATE: '중급',
  ADVANCED: '고급',
}

const MOCK_WRONG_ANSWERS = [
  {
    wrongId: 1,
    contentId: 10,
    categoryName: '단어 학습',
    contentType: 'WORD',
    difficulty: 'BEGINNER',
    text: '안녕하세요',
    standardPronunciationText: '[안녕하세요]',
    meaning: 'Hello',
    wrongCount: 3,
    lastAccuracy: 58,
    solved: false,
    lastAttemptedAt: '2026-09-10T14:20:00',
  },
  {
    wrongId: 2,
    contentId: 11,
    categoryName: '단어 학습',
    contentType: 'WORD',
    difficulty: 'BEGINNER',
    text: '감사합니다',
    standardPronunciationText: '[감사함니다]',
    meaning: 'Thank you',
    wrongCount: 2,
    lastAccuracy: 65,
    solved: false,
    lastAttemptedAt: '2026-09-10T13:10:00',
  },
  {
    wrongId: 3,
    contentId: 12,
    categoryName: '문장 학습',
    contentType: 'SENTENCE',
    difficulty: 'INTERMEDIATE',
    text: '지하철역이 어디예요?',
    standardPronunciationText: '[지하철려기 어디예요]',
    meaning: 'Where is the subway station?',
    wrongCount: 5,
    lastAccuracy: 42,
    solved: false,
    lastAttemptedAt: '2026-09-09T16:40:00',
  },
  {
    wrongId: 4,
    contentId: 13,
    categoryName: '문장 학습',
    contentType: 'SENTENCE',
    difficulty: 'BEGINNER',
    text: '만나서 반갑습니다',
    standardPronunciationText: '[만나서 반갑씀니다]',
    meaning: 'Nice to meet you',
    wrongCount: 2,
    lastAccuracy: 70,
    solved: false,
    lastAttemptedAt: '2026-09-09T11:30:00',
  },
  {
    wrongId: 5,
    contentId: 14,
    categoryName: '일상 회화',
    contentType: 'SENTENCE',
    difficulty: 'ADVANCED',
    text: '다시 한번 말씀해 주시겠어요?',
    standardPronunciationText: '[다시 한번 말씀해 주시게써요]',
    meaning: 'Could you say that again?',
    wrongCount: 6,
    lastAccuracy: 38,
    solved: false,
    lastAttemptedAt: '2026-09-08T15:25:00',
  },
  {
    wrongId: 6,
    contentId: 15,
    categoryName: '문장 학습',
    contentType: 'SENTENCE',
    difficulty: 'INTERMEDIATE',
    text: '이거 얼마예요?',
    standardPronunciationText: '[이거 얼마예요]',
    meaning: 'How much is this?',
    wrongCount: 4,
    lastAccuracy: 51,
    solved: false,
    lastAttemptedAt: '2026-09-08T10:15:00',
  },
]

function getWrongAnswerDescription(item) {
  return item.meaning || item.standardPronunciationText
}

function WrongAnswers() {
  const contentItems = MOCK_WRONG_ANSWERS
  const isLoading = false
  const errorMessage = ''

  const handleStartLearning = (contentId) => {
    // TODO: 발음 학습 화면이 준비되면 contentId를 전달합니다.
    console.log('학습 시작:', contentId)
  }

  return (
    <section
      aria-labelledby="wrong-answers-title"
      className="flex h-full min-h-0 w-full flex-col pt-3 sm:pt-4"
    >
      <header className="shrink-0">
        <h1
          className="text-2xl font-bold tracking-[-0.02em] text-slate-950 sm:text-[28px]"
          id="wrong-answers-title"
        >
          오답 정리
        </h1>

        <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
          틀렸던 표현을 다시 학습하고 정확한 발음을 연습해 보세요.
        </p>
      </header>

      <div className="mt-5 min-h-0 flex-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
        {isLoading ? (
          <p
            className="py-16 text-center text-sm text-slate-500"
            role="status"
          >
            오답 목록을 불러오는 중입니다.
          </p>
        ) : errorMessage ? (
          <p
            className="py-16 text-center text-sm text-red-600"
            role="alert"
          >
            {errorMessage}
          </p>
        ) : contentItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {contentItems.map((item) => (
              <WrongAnswerCard
                actionLabel="학습하기"
                badgeLabel={
                  DIFFICULTY_LABELS[item.difficulty] ?? item.difficulty
                }
                categoryLabel={item.categoryName}
                description={getWrongAnswerDescription(item)}
                key={item.wrongId}
                onAction={() => handleStartLearning(item.contentId)}
                title={item.text}
                variant={
                  item.contentType === 'SENTENCE'
                    ? 'sentence'
                    : 'word'
                }
              />
            ))}
          </div>
        ) : (
          <p
            className="py-16 text-center text-sm text-slate-500"
            role="status"
          >
            아직 등록된 오답이 없습니다.
          </p>
        )}
      </div>
    </section>
  )
}

export default WrongAnswers
