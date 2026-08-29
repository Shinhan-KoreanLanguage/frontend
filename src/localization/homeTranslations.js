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
      dayAria: (date, isAttended) => `${date} ${isAttended ? '출석 완료' : '미출석'}`,
      dayTitle: (date, isAttended) => `${date} ${isAttended ? '(출석 완료)' : '(미출석)'}`,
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
      dayAria: (date, isAttended) => `${date}: ${isAttended ? 'attended' : 'not attended'}`,
      dayTitle: (date, isAttended) => `${date} (${isAttended ? 'attended' : 'not attended'})`,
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
  JP: {
    previewNickname: 'プレビューユーザー',
    apiPending: {
      title: 'Home APIは準備中です。',
      description: '開発用の /home-preview パスでHome UIを確認できます。',
    },
    startBanner: {
      titleLine1: '今日も韓国語の発音',
      titleLine2: '学習を始めましょうか？',
      description: '継続的な練習が正確な発音の第一歩です。',
      action: '学習を始める',
    },
    learningStats: {
      title: '私の学習状況',
      wordCount: '学習した単語',
      sentenceCount: '学習した文',
      completionRate: '学習完了率',
    },
    attendance: {
      title: '学習出席表',
      summary: (attendanceCount, totalDays) => `${attendanceCount} / ${totalDays}日出席`,
      dayAria: (date, isAttended) => `${date} ${isAttended ? '出席済み' : '未出席'}`,
      dayTitle: (date, isAttended) => `${date} ${isAttended ? '(出席済み)' : '(未出席)'}`,
    },
    categories: {
      description: '発音と単語を段階別に練習しましょう。',
      ready: '準備中',
      readyAria: (title) => `${title} (準備中)`,
      titles: {
        words: '単語学習',
        sentences: '文学習',
        drama: 'ドラマのセリフ',
        travel: '旅行会話',
        culture: 'Kカルチャー表現',
        newWord: '新造語学習',
      },
    },
  },
  CN: {
    previewNickname: '预览用户',
    apiPending: {
      title: 'Home API 正在准备中。',
      description: '可在开发用 /home-preview 路径查看 Home UI。',
    },
    startBanner: {
      titleLine1: '今天也来学习韩语发音',
      titleLine2: '现在开始吗？',
      description: '持续练习是准确发音的第一步。',
      action: '开始学习',
    },
    learningStats: {
      title: '我的学习情况',
      wordCount: '已学单词',
      sentenceCount: '已学句子',
      completionRate: '学习完成率',
    },
    attendance: {
      title: '学习签到',
      summary: (attendanceCount, totalDays) => `${attendanceCount} / ${totalDays}天已签到`,
      dayAria: (date, isAttended) => `${date} ${isAttended ? '已签到' : '未签到'}`,
      dayTitle: (date, isAttended) => `${date} ${isAttended ? '(已签到)' : '(未签到)'}`,
    },
    categories: {
      description: '分阶段练习发音和单词。',
      ready: '敬请期待',
      readyAria: (title) => `${title} (敬请期待)`,
      titles: {
        words: '单词学习',
        sentences: '句子学习',
        drama: '韩剧台词',
        travel: '旅行会话',
        culture: 'K文化表达',
        newWord: '新造词学习',
      },
    },
  },
}
