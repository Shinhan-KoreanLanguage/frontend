export const wrongAnswerTranslations = {
  KR: {
    title: '오답 정리',
    description:
      '틀렸던 표현을 다시 학습하고 정확한 발음을 연습해 보세요.',
    startAction: '학습하기',
    loadingMessage: '오답 목록을 불러오는 중입니다.',
    errorMessage: '오답 목록을 불러오지 못했습니다.',
    emptyMessage: '아직 등록된 오답이 없습니다.',
    loadMore: {
      action: '더 보기',
      loading: '불러오는 중...',
      errorMessage: '추가 오답을 불러오지 못했습니다.',
      retryAction: '다시 시도',
      ariaLabel: (loaded, total) =>
        `전체 ${total}개 중 ${loaded}개 표시됨. 오답 더 보기`,
    },
    difficulties: {
      BEGINNER: '초급',
      INTERMEDIATE: '중급',
      ADVANCED: '고급',
    },
    categories: {
      syllable: '음절 학습',
      word: '단어 학습',
      sentence: '문장 학습',
      dailyConversation: '일상 회화',
      travelConversation: '여행 회화',
      kCulture: 'K-문화 표현',
      slang: '신조어/밈',
    },
  },

  EN: {
    title: 'Review Mistakes',
    description:
      'Review expressions you got wrong and practice accurate pronunciation.',
    startAction: 'Practice',
    loadingMessage: 'Loading your mistakes.',
    errorMessage: 'Unable to load your mistakes.',
    emptyMessage: 'You have no mistakes to review yet.',
    loadMore: {
      action: 'Load more',
      loading: 'Loading...',
      errorMessage: 'Unable to load more mistakes.',
      retryAction: 'Try again',
      ariaLabel: (loaded, total) =>
        `Showing ${loaded} of ${total} mistakes. Load more`,
    },
    difficulties: {
      BEGINNER: 'Beginner',
      INTERMEDIATE: 'Intermediate',
      ADVANCED: 'Advanced',
    },
    categories: {
      syllable: 'Syllable practice',
      word: 'Word practice',
      sentence: 'Sentence practice',
      dailyConversation: 'Daily conversation',
      travelConversation: 'Travel conversation',
      kCulture: 'K-Culture expressions',
      slang: 'Slang/Memes',
    },
  },

  JP: {
    title: '間違いノート',
    description:
      '間違えた表現を復習し、正しい発音を練習しましょう。',
    startAction: '学習する',
    loadingMessage: '間違いリストを読み込んでいます。',
    errorMessage: '間違いリストを読み込めませんでした。',
    emptyMessage: 'まだ間違いの記録がありません。',
    loadMore: {
      action: 'さらに表示',
      loading: '読み込み中...',
      errorMessage: '追加の間違いを読み込めませんでした。',
      retryAction: '再試行',
      ariaLabel: (loaded, total) =>
        `全${total}件中${loaded}件を表示中。さらに表示`,
    },
    difficulties: {
      BEGINNER: '初級',
      INTERMEDIATE: '中級',
      ADVANCED: '上級',
    },
    categories: {
      syllable: '音節学習',
      word: '単語学習',
      sentence: '文章学習',
      dailyConversation: '日常会話',
      travelConversation: '旅行会話',
      kCulture: 'Kカルチャー表現',
      slang: '流行語・ミーム',
    },
  },

  CN: {
    title: '错题整理',
    description: '复习答错的表达，练习正确发音。',
    startAction: '开始学习',
    loadingMessage: '正在加载错题列表。',
    errorMessage: '无法加载错题列表。',
    emptyMessage: '暂无错题记录。',
    loadMore: {
      action: '加载更多',
      loading: '正在加载...',
      errorMessage: '无法加载更多错题。',
      retryAction: '重试',
      ariaLabel: (loaded, total) =>
        `共${total}道错题，已显示${loaded}道。加载更多`,
    },
    difficulties: {
      BEGINNER: '初级',
      INTERMEDIATE: '中级',
      ADVANCED: '高级',
    },
    categories: {
      syllable: '音节学习',
      word: '单词学习',
      sentence: '句子学习',
      dailyConversation: '日常会话',
      travelConversation: '旅行会话',
      kCulture: 'K文化表达',
      slang: '网络流行语/梗',
    },
  },
}
