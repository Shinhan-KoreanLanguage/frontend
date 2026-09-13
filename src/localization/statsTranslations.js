const formatNumber = (value, locale) =>
  Number(value).toLocaleString(locale)

export const statsTranslations = {
  KR: {
    heading: {
      title: '나의 학습 통계',
      description: '학습 데이터를 분석하여 실력을 확인해 보세요.',
    },
    error: {
      partialFailureMessage: '일부 통계 데이터를 불러오지 못했습니다.',
      retryAction: '다시 시도',
      retryingAction: '다시 불러오는 중...',
    },
    summary: {
      wordTitle: '학습한 단어 수',
      sentenceTitle: '학습한 문장 수',
      errorMessage: '불러오기 실패',
      count: (value) => `${formatNumber(value, 'ko-KR')}개`,
    },
    accuracy: {
      title: '정확도 그래프',
      emptyMessage: '아직 정확도 기록이 없습니다.',
      errorMessage: '정확도 기록을 불러오지 못했습니다.',
      chartAriaLabel: '주차별 학습 정확도 그래프',
      weekLabel: (week) => `${week}주`,
    },
    progress: {
      title: '전체 학습률',
      errorMessage: '학습률을 불러오지 못했습니다.',
      chartAriaLabel: (rate) => `전체 학습률 ${rate}%`,
      overallRateLabel: '전체 완료율',
      count: (value, percentage) =>
        `${formatNumber(value, 'ko-KR')}개 (${percentage}%)`,
      items: {
        completed: {
          label: '완료한 학습',
          description: '정확도 85% 이상으로 완료한 항목입니다.',
        },
        review: {
          label: '재학습 필요',
          description:
            '정확도 85% 미만으로 아직 완료하지 않은 항목입니다.',
        },
        incomplete: {
          label: '미완료',
          description: '아직 한 번도 학습하지 않은 항목입니다.',
        },
      },
    },
    wrongAnswers: {
      title: '최다 오답 리스트',
      emptyMessage: '아직 오답 기록이 없습니다.',
      errorMessage: '최다 오답 목록을 불러오지 못했습니다.',
      moreAction: '전체 오답 리스트 보기',
      moreAriaLabel: '전체 오답 리스트 보기',
      count: (value) => `${formatNumber(value, 'ko-KR')}회`,
    },
  },

  EN: {
    heading: {
      title: 'My Learning Statistics',
      description: 'Analyze your learning data and track your progress.',
    },
    error: {
      partialFailureMessage: 'Some statistics could not be loaded.',
      retryAction: 'Try Again',
      retryingAction: 'Reloading...',
    },
    summary: {
      wordTitle: 'Words Learned',
      sentenceTitle: 'Sentences Practiced',
      errorMessage: 'Failed to load',
      count: (value) => `${formatNumber(value, 'en-US')} items`,
    },
    accuracy: {
      title: 'Accuracy',
      emptyMessage: 'No accuracy records yet.',
      errorMessage: 'Unable to load accuracy records.',
      chartAriaLabel: 'Weekly learning accuracy chart',
      weekLabel: (week) => `Week ${week}`,
    },
    progress: {
      title: 'Overall Learning Progress',
      errorMessage: 'Unable to load learning progress.',
      chartAriaLabel: (rate) => `Overall learning progress ${rate}%`,
      overallRateLabel: 'Completion rate',
      count: (value, percentage) =>
        `${formatNumber(value, 'en-US')} items (${percentage}%)`,
      items: {
        completed: {
          label: 'Completed',
          description: 'Items completed with an accuracy of 85% or higher.',
        },
        review: {
          label: 'Needs Review',
          description: 'Items below 85% accuracy that need more practice.',
        },
        incomplete: {
          label: 'Not Started',
          description: 'Items you have not practiced yet.',
        },
      },
    },
    wrongAnswers: {
      title: 'Most Missed Items',
      emptyMessage: 'No incorrect answers yet.',
      errorMessage: 'Unable to load the most missed items.',
      moreAction: 'View All Incorrect Answers',
      moreAriaLabel: 'View all incorrect answers',
      count: (value) => `${formatNumber(value, 'en-US')} times`,
    },
  },

  JP: {
    heading: {
      title: '私の学習統計',
      description: '学習データを分析して、実力を確認しましょう。',
    },
    error: {
      partialFailureMessage: '一部の統計データを読み込めませんでした。',
      retryAction: '再試行',
      retryingAction: '再読み込み中...',
    },
    summary: {
      wordTitle: '学習した単語数',
      sentenceTitle: '学習した文の数',
      errorMessage: '読み込みに失敗しました',
      count: (value) => `${formatNumber(value, 'ja-JP')}件`,
    },
    accuracy: {
      title: '正確度グラフ',
      emptyMessage: 'まだ正確度の記録がありません。',
      errorMessage: '正確度の記録を読み込めませんでした。',
      chartAriaLabel: '週ごとの学習正確度グラフ',
      weekLabel: (week) => `${week}週目`,
    },
    progress: {
      title: '全体の学習進捗',
      errorMessage: '学習進捗を読み込めませんでした。',
      chartAriaLabel: (rate) => `全体の学習進捗 ${rate}%`,
      overallRateLabel: '全体完了率',
      count: (value, percentage) =>
        `${formatNumber(value, 'ja-JP')}件 (${percentage}%)`,
      items: {
        completed: {
          label: '学習完了',
          description: '正確度85%以上で完了した項目です。',
        },
        review: {
          label: '再学習が必要',
          description: '正確度85%未満で、さらに練習が必要な項目です。',
        },
        incomplete: {
          label: '未完了',
          description: 'まだ一度も学習していない項目です。',
        },
      },
    },
    wrongAnswers: {
      title: '間違いの多い項目',
      emptyMessage: 'まだ間違いの記録がありません。',
      errorMessage: '間違いの多い項目を読み込めませんでした。',
      moreAction: 'すべての間違いを見る',
      moreAriaLabel: 'すべての間違いを見る',
      count: (value) => `${formatNumber(value, 'ja-JP')}回`,
    },
  },

  CN: {
    heading: {
      title: '我的学习统计',
      description: '分析学习数据，了解自己的学习水平。',
    },
    error: {
      partialFailureMessage: '部分统计数据加载失败。',
      retryAction: '重试',
      retryingAction: '正在重新加载...',
    },
    summary: {
      wordTitle: '已学单词数',
      sentenceTitle: '已学句子数',
      errorMessage: '加载失败',
      count: (value) => `${formatNumber(value, 'zh-CN')}项`,
    },
    accuracy: {
      title: '准确率图表',
      emptyMessage: '暂无准确率记录。',
      errorMessage: '无法加载准确率记录。',
      chartAriaLabel: '每周学习准确率图表',
      weekLabel: (week) => `第${week}周`,
    },
    progress: {
      title: '总体学习进度',
      errorMessage: '无法加载学习进度。',
      chartAriaLabel: (rate) => `总体学习进度 ${rate}%`,
      overallRateLabel: '总体完成率',
      count: (value, percentage) =>
        `${formatNumber(value, 'zh-CN')}项 (${percentage}%)`,
      items: {
        completed: {
          label: '已完成',
          description: '准确率达到85%以上的已完成项目。',
        },
        review: {
          label: '需要复习',
          description: '准确率低于85%，需要继续练习的项目。',
        },
        incomplete: {
          label: '未完成',
          description: '尚未进行过学习的项目。',
        },
      },
    },
    wrongAnswers: {
      title: '高频错题',
      emptyMessage: '暂无错题记录。',
      errorMessage: '无法加载高频错题。',
      moreAction: '查看全部错题',
      moreAriaLabel: '查看全部错题',
      count: (value) => `${formatNumber(value, 'zh-CN')}次`,
    },
  },
}
