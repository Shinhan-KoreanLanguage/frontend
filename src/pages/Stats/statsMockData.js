export const MOCK_STATS = {
  learnedWordCount: 678,
  practicedSentenceCount: 256,
  accuracyHistory: [
    { label: '1주', rate: 52 },
    { label: '2주', rate: 58 },
    { label: '3주', rate: 63 },
    { label: '4주', rate: 61 },
    { label: '5주', rate: 68 },
    { label: '6주', rate: 72 },
    { label: '7주', rate: 80 },
  ],
  learningProgress: {
    completed: 672,
    incomplete: 96,
    needsReview: 168,
    overallRate: 72,
  },
  mostIncorrect: [
    { contentId: 1, text: '안녕하세요', wrongCount: 12 },
    { contentId: 2, text: '감사합니다', wrongCount: 12 },
    { contentId: 3, text: '저는 학생입니다', wrongCount: 12 },
    { contentId: 4, text: '어디에 있어요?', wrongCount: 12 },
    { contentId: 5, text: '괜찮아요', wrongCount: 12 },
    { contentId: 6, text: '전화 주세요', wrongCount: 12 },
  ],
}
