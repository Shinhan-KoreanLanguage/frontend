export const learningTranslations = {
  KR: {
    title: '공부용 학습',
    description: '학습할 방식을 선택하세요.',
    types: {
      words: {
        title: '단어 학습',
        description: '단어 발음을 단계별로 연습',
      },
      sentences: {
        title: '문장 학습',
        description: '문장 발음을 단계별로 연습',
      },
    },
    wordLearning: {
      title: '단어 학습',
      description: '원하는 난이도를 선택하고 단어를 학습해 보세요.',
      difficultyTitle: '난이도 선택',
      difficultyAriaLabel: '단어 학습 난이도',
      statusFilterLabel: '학습 상태 필터',
      startAction: '학습하기',
      loadingMessage: '단어를 불러오는 중입니다.',
      errorMessage: '단어를 불러오지 못했습니다.',
      emptyMessage: '선택한 조건에 해당하는 단어가 없습니다.',
      levels: {
        beginner: {
          title: '초급',
          description: '기본적인 한국어 단어와 자주 쓰이는 표현을 익힙니다.',
        },
        intermediate: {
          title: '중급',
          description: '일상과 여러 상황에서 사용하는 단어를 연습합니다.',
        },
        advanced: {
          title: '고급',
          description: '복잡하고 전문적인 표현에 필요한 단어를 학습합니다.',
        },
      },
      statuses: {
        all: '전체',
        unlearned: '미학습',
        incorrect: '오답',
        completed: '학습 완료',
      },
    },
    sentenceLearning: {
      title: '문장 학습',
      description: '원하는 난이도를 선택하고 문장을 학습해 보세요.',
      difficultyTitle: '난이도 선택',
      difficultyAriaLabel: '문장 학습 난이도',
      statusFilterLabel: '학습 상태 필터',
      startAction: '학습하기',
      loadingMessage: '문장을 불러오는 중입니다.',
      errorMessage: '문장을 불러오지 못했습니다.',
      emptyMessage: '선택한 조건에 해당하는 문장이 없습니다.',
      levels: {
        beginner: {
          title: '초급',
          description: '인사와 기본적인 일상 표현을 문장으로 익힙니다.',
        },
        intermediate: {
          title: '중급',
          description: '다양한 일상 상황에서 사용하는 문장을 연습합니다.',
        },
        advanced: {
          title: '고급',
          description: '복잡한 주제와 자연스러운 표현의 문장을 학습합니다.',
        },
      },
      statuses: {
        all: '전체',
        unlearned: '미학습',
        incorrect: '오답',
        completed: '학습 완료',
      },
    },
    cultureLearning: {
      title: '문화 학습',
      description: '학습할 방식을 선택하세요.',
      categories: {
        travel: {
          title: '여행 회화',
          description: '여행에서 자주 사용하는 실용적인 한국어 표현을 연습해요.',
        },
        kCulture: {
          title: 'K-문화 표현',
          description: '한국 문화와 일상에서 자주 쓰는 표현을 배워요.',
        },
        slang: {
          title: '신조어/밈',
          description: '최신 유행어와 밈을 통해 자연스러운 한국어를 익혀요.',
        },
      },
    },
    cultureContent: {
      statusFilterLabel: '학습 상태 필터',
      startAction: '학습하기',
      loadingMessage: '문화 학습 콘텐츠를 불러오는 중입니다.',
      errorMessage: '문화 학습 콘텐츠를 불러오지 못했습니다.',
      emptyMessage: '선택한 상태에 해당하는 문화 콘텐츠가 없습니다.',
      invalidCategoryTitle: '지원하지 않는 문화 카테고리입니다.',
      invalidCategoryDescription: '문화 학습 화면으로 돌아가 다른 카테고리를 선택해주세요.',
      backAction: '문화 학습으로 돌아가기',
      statuses: {
        all: '전체',
        unlearned: '미학습',
        incorrect: '오답',
        completed: '학습 완료',
      },
      categories: {
        travel: {
          title: '여행 회화 학습',
          description: '여행에서 자주 사용하는 실용적인 한국어 표현을 연습해요.',
        },
        'k-culture': {
          title: 'K-문화 표현 학습',
          description: '한국 문화와 일상에서 자주 사용하는 표현을 배워요.',
        },
        slang: {
          title: '신조어/밈 학습',
          description: '최신 유행어와 밈을 통해 자연스러운 한국어를 익혀요.',
        },
      },
    },
  },
  EN: {
    title: 'Study Learning',
    description: 'Choose how you want to learn.',
    types: {
      words: {
        title: 'Word Learning',
        description: 'Practice word pronunciation step by step',
      },
      sentences: {
        title: 'Sentence Learning',
        description: 'Practice sentence pronunciation step by step',
      },
    },
    wordLearning: {
      title: 'Word Learning',
      description: 'Choose a difficulty level and start learning words.',
      difficultyTitle: 'Select difficulty',
      difficultyAriaLabel: 'Word learning difficulty',
      statusFilterLabel: 'Learning status filter',
      startAction: 'Start learning',
      loadingMessage: 'Loading words.',
      errorMessage: 'Could not load words.',
      emptyMessage: 'No words match the selected filters.',
      levels: {
        beginner: {
          title: 'Beginner',
          description: 'Learn basic Korean words and commonly used expressions.',
        },
        intermediate: {
          title: 'Intermediate',
          description: 'Practice words used in daily life and various situations.',
        },
        advanced: {
          title: 'Advanced',
          description: 'Learn words used in complex and specialized expressions.',
        },
      },
      statuses: {
        all: 'All',
        unlearned: 'Not started',
        incorrect: 'Incorrect',
        completed: 'Completed',
      },
    },
    sentenceLearning: {
      title: 'Sentence Learning',
      description: 'Choose a difficulty level and start learning sentences.',
      difficultyTitle: 'Select difficulty',
      difficultyAriaLabel: 'Sentence learning difficulty',
      statusFilterLabel: 'Learning status filter',
      startAction: 'Start learning',
      loadingMessage: 'Loading sentences.',
      errorMessage: 'Could not load sentences.',
      emptyMessage: 'No sentences match the selected filters.',
      levels: {
        beginner: {
          title: 'Beginner',
          description: 'Learn greetings and basic everyday expressions in sentences.',
        },
        intermediate: {
          title: 'Intermediate',
          description: 'Practice sentences used in a variety of daily situations.',
        },
        advanced: {
          title: 'Advanced',
          description: 'Learn sentences for complex topics and natural expressions.',
        },
      },
      statuses: {
        all: 'All',
        unlearned: 'Not started',
        incorrect: 'Incorrect',
        completed: 'Completed',
      },
    },
    cultureLearning: {
      title: 'Culture Learning',
      description: 'Choose how you want to learn.',
      categories: {
        travel: {
          title: 'Travel Conversation',
          description: 'Practice practical Korean expressions commonly used while traveling.',
        },
        kCulture: {
          title: 'K-Culture Expressions',
          description: 'Learn expressions often used in Korean culture and everyday life.',
        },
        slang: {
          title: 'Slang and Memes',
          description: 'Learn natural Korean through current slang and memes.',
        },
      },
    },
    cultureContent: {
      statusFilterLabel: 'Learning status filter',
      startAction: 'Start learning',
      loadingMessage: 'Loading culture learning content.',
      errorMessage: 'Could not load culture learning content.',
      emptyMessage: 'No culture content matches the selected status.',
      invalidCategoryTitle: 'Unsupported culture category.',
      invalidCategoryDescription: 'Return to Culture Learning and choose another category.',
      backAction: 'Back to Culture Learning',
      statuses: {
        all: 'All',
        unlearned: 'Not started',
        incorrect: 'Incorrect',
        completed: 'Completed',
      },
      categories: {
        travel: {
          title: 'Travel Conversation Learning',
          description: 'Practice practical Korean expressions commonly used while traveling.',
        },
        'k-culture': {
          title: 'K-Culture Expression Learning',
          description: 'Learn expressions often used in Korean culture and everyday life.',
        },
        slang: {
          title: 'Slang and Meme Learning',
          description: 'Learn natural Korean through current slang and memes.',
        },
      },
    },
  },
  JP: {
    title: '学習',
    description: '学習方法を選択してください。',
    types: {
      words: {
        title: '単語学習',
        description: '単語の発音を段階別に練習',
      },
      sentences: {
        title: '文学習',
        description: '文の発音を段階別に練習',
      },
    },
    wordLearning: {
      title: '単語学習',
      description: '難易度を選択して単語を学習しましょう。',
      difficultyTitle: '難易度選択',
      difficultyAriaLabel: '単語学習の難易度',
      statusFilterLabel: '学習状態フィルター',
      startAction: '学習する',
      loadingMessage: '単語を読み込んでいます。',
      errorMessage: '単語を読み込めませんでした。',
      emptyMessage: '選択した条件に該当する単語がありません。',
      levels: {
        beginner: {
          title: '初級',
          description: '基本的な韓国語の単語とよく使う表現を学びます。',
        },
        intermediate: {
          title: '中級',
          description: '日常生活の様々な場面で使う単語を練習します。',
        },
        advanced: {
          title: '上級',
          description: '複雑で専門的な表現に必要な単語を学びます。',
        },
      },
      statuses: {
        all: 'すべて',
        unlearned: '未学習',
        incorrect: '不正解',
        completed: '学習完了',
      },
    },
    sentenceLearning: {
      title: '文学習',
      description: '難易度を選択して文を学習しましょう。',
      difficultyTitle: '難易度選択',
      difficultyAriaLabel: '文学習の難易度',
      statusFilterLabel: '学習状態フィルター',
      startAction: '学習する',
      loadingMessage: '文を読み込んでいます。',
      errorMessage: '文を読み込めませんでした。',
      emptyMessage: '選択した条件に該当する文がありません。',
      levels: {
        beginner: {
          title: '初級',
          description: 'あいさつと基本的な日常表現を文で学びます。',
        },
        intermediate: {
          title: '中級',
          description: '日常の様々な場面で使う文を練習します。',
        },
        advanced: {
          title: '上級',
          description: '複雑なテーマと自然な表現の文を学びます。',
        },
      },
      statuses: {
        all: 'すべて',
        unlearned: '未学習',
        incorrect: '不正解',
        completed: '学習完了',
      },
    },
    cultureLearning: {
      title: '文化学習',
      description: '学習方法を選択してください。',
      categories: {
        travel: {
          title: '旅行会話',
          description: '旅行でよく使う実用的な韓国語表現を練習します。',
        },
        kCulture: {
          title: 'Kカルチャー表現',
          description: '韓国文化と日常生活でよく使う表現を学びます。',
        },
        slang: {
          title: '新造語・ミーム',
          description: '最新の流行語とミームを通じて自然な韓国語を学びます。',
        },
      },
    },
    cultureContent: {
      statusFilterLabel: '学習状態フィルター',
      startAction: '学習する',
      loadingMessage: '文化学習コンテンツを読み込んでいます。',
      errorMessage: '文化学習コンテンツを読み込めませんでした。',
      emptyMessage: '選択した状態に該当する文化コンテンツがありません。',
      invalidCategoryTitle: 'サポートされていない文化カテゴリーです。',
      invalidCategoryDescription: '文化学習画面に戻って別のカテゴリーを選択してください。',
      backAction: '文化学習に戻る',
      statuses: {
        all: 'すべて',
        unlearned: '未学習',
        incorrect: '不正解',
        completed: '学習完了',
      },
      categories: {
        travel: {
          title: '旅行会話学習',
          description: '旅行でよく使う実用的な韓国語表現を練習します。',
        },
        'k-culture': {
          title: 'Kカルチャー表現学習',
          description: '韓国文化と日常生活でよく使う表現を学びます。',
        },
        slang: {
          title: '新造語・ミーム学習',
          description: '最新の流行語とミームを通じて自然な韓国語を学びます。',
        },
      },
    },
  },
  CN: {
    title: '学习',
    description: '请选择学习方式。',
    types: {
      words: { title: '单词学习', description: '分阶段练习单词发音' },
      sentences: { title: '句子学习', description: '分阶段练习句子发音' },
    },
    wordLearning: {
      title: '单词学习',
      description: '选择难度后开始学习单词。',
      difficultyTitle: '选择难度',
      difficultyAriaLabel: '单词学习难度',
      statusFilterLabel: '学习状态筛选',
      startAction: '开始学习',
      loadingMessage: '正在加载单词。',
      errorMessage: '无法加载单词。',
      emptyMessage: '没有符合所选条件的单词。',
      levels: {
        beginner: { title: '初级', description: '学习基础韩语单词和常用表达。' },
        intermediate: { title: '中级', description: '练习日常生活和各种情况中使用的单词。' },
        advanced: { title: '高级', description: '学习复杂和专业表达所需的单词。' },
      },
      statuses: { all: '全部', unlearned: '未学习', incorrect: '错题', completed: '已完成' },
    },
    sentenceLearning: {
      title: '句子学习',
      description: '选择难度后开始学习句子。',
      difficultyTitle: '选择难度',
      difficultyAriaLabel: '句子学习难度',
      statusFilterLabel: '学习状态筛选',
      startAction: '开始学习',
      loadingMessage: '正在加载句子。',
      errorMessage: '无法加载句子。',
      emptyMessage: '没有符合所选条件的句子。',
      levels: {
        beginner: { title: '初级', description: '通过句子学习问候和基本日常表达。' },
        intermediate: { title: '中级', description: '练习各种日常情况中使用的句子。' },
        advanced: { title: '高级', description: '学习复杂主题和自然表达的句子。' },
      },
      statuses: { all: '全部', unlearned: '未学习', incorrect: '错题', completed: '已完成' },
    },
    cultureLearning: {
      title: '文化学习',
      description: '请选择学习方式。',
      categories: {
        travel: { title: '旅行会话', description: '练习旅行中常用的实用韩语表达。' },
        kCulture: { title: 'K文化表达', description: '学习韩国文化和日常生活中的常用表达。' },
        slang: { title: '新造词/梗', description: '通过最新流行语和网络梗学习自然韩语。' },
      },
    },
    cultureContent: {
      statusFilterLabel: '学习状态筛选',
      startAction: '开始学习',
      loadingMessage: '正在加载文化学习内容。',
      errorMessage: '无法加载文化学习内容。',
      emptyMessage: '没有符合所选状态的文化内容。',
      invalidCategoryTitle: '不支持的文化类别。',
      invalidCategoryDescription: '请返回文化学习页面选择其他类别。',
      backAction: '返回文化学习',
      statuses: { all: '全部', unlearned: '未学习', incorrect: '错题', completed: '已完成' },
      categories: {
        travel: { title: '旅行会话学习', description: '练习旅行中常用的实用韩语表达。' },
        'k-culture': { title: 'K文化表达学习', description: '学习韩国文化和日常生活中的常用表达。' },
        slang: { title: '新造词/梗学习', description: '通过最新流行语和网络梗学习自然韩语。' },
      },
    },
  },
}
