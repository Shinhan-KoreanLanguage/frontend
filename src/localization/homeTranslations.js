export const homeTranslations = {
  KR: {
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
      groups: {
        language: {
          eyebrow: 'Korean Basics',
          title: '한국어 기초 다지기',
          description: '단어에서 문장까지, 말하기의 기본을 쌓아요.',
        },
        culture: {
          eyebrow: 'Real-life Korean',
          title: '실전 한국어 익히기',
          description: '여행과 문화 속 살아 있는 표현을 만나요.',
        },
      },
      descriptions: {
        words: '자주 쓰는 단어의 뜻과 발음을 익혀요.',
        sentences: '문장 속 억양과 자연스러운 표현을 연습해요.',
        travel: '여행에서 바로 쓰는 상황별 회화를 배워요.',
        culture: '콘텐츠로 만나는 한국 문화 표현을 익혀요.',
        newWord: '요즘 자주 쓰는 신조어와 맥락을 배워요.',
      },
      ready: '준비 중',
      readyAria: (title) => `${title} (준비 중)`,
      titles: {
        words: '단어 학습',
        sentences: '문장 학습',
        travel: '여행 회화',
        culture: 'K-문화 표현',
        newWord: '신조어 학습',
      },
    },
  },
  EN: {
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
      groups: {
        language: {
          eyebrow: 'Korean Basics',
          title: 'Build your Korean foundation',
          description: 'Grow from essential words to natural sentences.',
        },
        culture: {
          eyebrow: 'Real-life Korean',
          title: 'Learn Korean for real life',
          description: 'Meet useful expressions from travel and culture.',
        },
      },
      descriptions: {
        words: 'Learn the meaning and pronunciation of useful words.',
        sentences: 'Practice natural expressions, rhythm, and intonation.',
        travel: 'Learn situational phrases you can use while traveling.',
        culture: 'Discover Korean expressions through cultural content.',
        newWord: 'Learn trending slang and when people actually use it.',
      },
      ready: 'Coming soon',
      readyAria: (title) => `${title} (coming soon)`,
      titles: {
        words: 'Word learning',
        sentences: 'Sentence learning',
        travel: 'Travel conversation',
        culture: 'K-culture expressions',
        newWord: 'Slang learning',
      },
    },
  },
  JP: {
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
      groups: {
        language: {
          eyebrow: 'Korean Basics',
          title: '韓国語の基礎を固める',
          description: '単語から文まで、話すための基礎を築きます。',
        },
        culture: {
          eyebrow: 'Real-life Korean',
          title: '実践韓国語を学ぶ',
          description: '旅行と文化の中で使われる表現を学びます。',
        },
      },
      descriptions: {
        words: 'よく使う単語の意味と発音を学びます。',
        sentences: '文のリズムと自然な表現を練習します。',
        travel: '旅行ですぐ使える場面別会話を学びます。',
        culture: '韓国文化のコンテンツから表現を学びます。',
        newWord: '最近よく使われる新語と文脈を学びます。',
      },
      ready: '準備中',
      readyAria: (title) => `${title} (準備中)`,
      titles: {
        words: '単語学習',
        sentences: '文学習',
        travel: '旅行会話',
        culture: 'Kカルチャー表現',
        newWord: '新造語学習',
      },
    },
  },
  CN: {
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
      groups: {
        language: {
          eyebrow: 'Korean Basics',
          title: '打好韩语基础',
          description: '从单词到句子，逐步培养口语基础。',
        },
        culture: {
          eyebrow: 'Real-life Korean',
          title: '学习实用韩语',
          description: '学习旅行与文化中鲜活的韩语表达。',
        },
      },
      descriptions: {
        words: '学习常用单词的含义和发音。',
        sentences: '练习句子的语调和自然表达。',
        travel: '学习旅行中可以直接使用的情景会话。',
        culture: '通过内容学习韩国文化表达。',
        newWord: '学习最近常用的新词及其语境。',
      },
      ready: '敬请期待',
      readyAria: (title) => `${title} (敬请期待)`,
      titles: {
        words: '单词学习',
        sentences: '句子学习',
        travel: '旅行会话',
        culture: 'K文化表达',
        newWord: '新造词学习',
      },
    },
  },
}
