import { Link } from 'react-router'

function StartBanner({ copy }) {
  return (
    <section className="flex min-h-[260px] min-w-0 flex-1 flex-col justify-between rounded-[16px] border border-[#D9D9D9] bg-[#EBF3FE] p-5 sm:min-h-[280px] sm:p-6 xl:min-h-[360px] xl:p-8">
      <div className="space-y-3 sm:mt-2">
        <h2 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
          {copy.titleLine1}<br />
          {copy.titleLine2}
        </h2>
        <p className="text-gray-500 text-sm">
          {copy.description}
        </p>
      </div>
      <div>
        <Link
          className="inline-flex items-center gap-2 rounded-xl bg-[#2B6DFD] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          to="/learning"
        >
          <span>{copy.action}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}

export default StartBanner
