function formatDate(year, month, day) {
  return [year, month, day]
    .map((value) => String(value).padStart(2, '0'))
    .join('-')
}

function AttendanceGrid({ attendanceMonths, copy }) {
  const attendedDates = new Set(
    attendanceMonths.flatMap((attendance) => attendance.attendedDates),
  )
  const attendanceData = attendanceMonths.flatMap(({ month, year }) => {
    const daysInMonth = new Date(year, month, 0).getDate()

    return Array.from({ length: daysInMonth }, (_, index) => {
      const date = formatDate(year, month, index + 1)

      return {
        date,
        isAttended: attendedDates.has(date),
      }
    })
  })
  const attendanceCount = attendanceMonths.reduce(
    (count, attendance) => count + attendance.attendedDayCount,
    0,
  )

  return (
    <section className="flex min-h-[184px] min-w-0 flex-1 flex-col justify-between rounded-[16px] border border-[#D9D9D9] bg-white p-4">
      <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="font-bold text-gray-800 text-sm">
          {copy.title}
        </h3>
        <span className="text-xs text-blue-600 font-semibold">
          {copy.summary(attendanceCount, attendanceData.length)}
        </span>
      </div>
      
      <div className="attendance-grid">
        {attendanceData.map(({ date, isAttended }) => (
          <div
            key={date}
            className={`attendance-grid-cell rounded-sm transition-colors ${
              isAttended ? 'bg-[#2B6DFD]' : 'bg-gray-100'
            }`}
            aria-label={copy.dayAria(date, isAttended)}
            role="img"
            title={copy.dayTitle(date, isAttended)}
          />
        ))}
      </div>
    </section>
  )
}

export default AttendanceGrid
