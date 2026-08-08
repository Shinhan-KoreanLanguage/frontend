function LearningStats({ wordCount = 0, sentenceCount = 0, completionRate = 0 }) {
  return (
    <section className="flex min-h-[164px] flex-col justify-between rounded-[16px] border border-[#D9D9D9] bg-white p-4">
      <h3 className="font-bold text-gray-800 text-sm">
        나의 학습 현황
      </h3>
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-blue-50/60 p-3 rounded-xl">
          <p className="text-[11px] text-gray-500 font-medium mb-1">
            학습한 단어
          </p>
          <p className="text-2xl font-bold text-blue-600">{wordCount}</p>
        </div>
        <div className="bg-emerald-50/60 p-3 rounded-xl">
          <p className="text-[11px] text-gray-500 font-medium mb-1">
            학습한 문장
          </p>
          <p className="text-2xl font-bold text-emerald-500">{sentenceCount}</p>
        </div>
        <div className="bg-orange-50/60 p-3 rounded-xl">
          <p className="text-[11px] text-gray-500 font-medium mb-1">
            완료한 학습
          </p>
          <p className="text-2xl font-bold text-orange-500">{completionRate}%</p>
        </div>
      </div>
    </section>
  )
}

export default LearningStats
