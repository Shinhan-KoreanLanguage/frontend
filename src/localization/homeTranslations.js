export const homeTranslations = {
  KR: {
    previewNickname: '미리보기 사용자',
    apiPending: {
      title: 'Home API 준비 중입니다.',
      description: '현재 Home UI는 개발용 /home-preview 경로에서 확인할 수 있습니다.',
    },
    startBanner: {
      titleLine1: '오늘도 한국어 발음',
      titleLine2: '학습을 시작해 볼까요?',
      description: '꾸준한 연습이 정확한 발음의 시작입니다.',
      action: '학습 시작하기',
    },
    learningStats: {
      title: '나의 학습 현황',
      wordCount: '학습한 단어',
      sentenceCount: '학습한 문장',
      completionRate: '완료한 학습',
    },
    attendance: {
      title: '학습 출석부',
      summary: (attendanceCount, totalDays) => `${attendanceCount} / ${totalDays}일 출석`,
      dayAria: (day, isAttended) => `${day}일차 ${isAttended ? '출석 완료' : '미출석'}`,
      dayTitle: (day, isAttended) => `${day}일차 ${isAttended ? '(출석 완료)' : '(미출석)'}`,
    },
    categories: {
      description: '단계별 발음과 단어를 연습해보세요',
      ready: '준비 중',
      readyAria: (title) => `${title} (준비 중)`,
      titles: {
        words: '단어 학습',
        sentences: '문장 학습',
        drama: '드라마 대사',
        travel: '여행 회화',
        culture: 'K-문화 표현',
        newWord: '신조어 학습',
      },
    },
  },
  EN: {
    previewNickname: 'Preview user',
    apiPending: {
      title: 'The Home API is being prepared.',
      description: 'You can view the Home UI at the development-only /home-preview route.',
    },
    startBanner: {
      titleLine1: 'Ready to practice',
      titleLine2: 'Korean pronunciation today?',
      description: 'Consistent practice is the first step toward accurate pronunciation.',
      action: 'Start learning',
    },
    learningStats: {
      title: 'My learning progress',
      wordCount: 'Words learned',
      sentenceCount: 'Sentences learned',
      completionRate: 'Completed',
    },
    attendance: {
      title: 'Learning attendance',
      summary: (attendanceCount, totalDays) => `${attendanceCount} / ${totalDays} days attended`,
      dayAria: (day, isAttended) => `Day ${day}: ${isAttended ? 'attended' : 'not attended'}`,
      dayTitle: (day, isAttended) => `Day ${day} (${isAttended ? 'attended' : 'not attended'})`,
    },
    categories: {
      description: 'Practice pronunciation and vocabulary step by step.',
      ready: 'Coming soon',
      readyAria: (title) => `${title} (coming soon)`,
      titles: {
        words: 'Word learning',
        sentences: 'Sentence learning',
        drama: 'Drama dialogue',
        travel: 'Travel conversation',
        culture: 'K-culture expressions',
        newWord: 'Slang learning',
      },
    },
  },
}
