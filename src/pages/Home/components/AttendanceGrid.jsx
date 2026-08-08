function AttendanceGrid({ attendanceCount, totalDays }) {
  const attendanceData = Array.from({ length: totalDays }, (_, index) => ({
    day: index + 1,
    isAttended: index < attendanceCount,
  }))

  return (
    <section className="flex min-h-[184px] min-w-0 flex-1 flex-col justify-between rounded-[16px] border border-[#D9D9D9] bg-white p-4">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-gray-800 text-sm">
          학습 출석부
        </h3>
        <span className="text-xs text-blue-600 font-semibold">
          {attendanceCount} / {totalDays}일 출석
        </span>
      </div>
      
      <div className="attendance-grid">
        {attendanceData.map(({ day, isAttended }) => (
          <div
            key={day}
            className={`w-3 h-3 rounded-sm transition-colors ${
              isAttended ? 'bg-[#2B6DFD]' : 'bg-gray-100'
            }`}
            aria-label={`${day}일차 ${isAttended ? '출석 완료' : '미출석'}`}
            role="img"
            title={`${day}일차 ${isAttended ? '(출석 완료)' : '(미출석)'}`}
          />
        ))}
      </div>
    </section>
  )
}

export default AttendanceGrid
