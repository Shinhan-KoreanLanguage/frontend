import { Link } from 'react-router'
import learningCharacter from '@/assets/images/home-learning-character-hanbok-v2.png'

function StartBanner({ copy }) {
  return (
    <section className="relative flex min-h-[260px] min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-[16px] border border-[#D9D9D9] bg-gradient-to-br from-[#EBF3FE] to-[#F7FAFF] p-5 sm:min-h-[280px] sm:p-6 sm:pr-[42%] xl:min-h-[360px] xl:p-8 xl:pr-[42%]">
      <div className="relative z-10 space-y-3 sm:mt-2 sm:max-w-[58%]">
        <h2 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
          <span className="block sm:whitespace-nowrap">{copy.titleLine1}</span>
          <span className="block sm:whitespace-nowrap">{copy.titleLine2}</span>
        </h2>
        <p className="text-sm text-gray-500 sm:whitespace-nowrap">
          {copy.description}
        </p>
      </div>
      <div className="relative z-10">
        <Link
          className="inline-flex items-center gap-2 rounded-xl bg-[#2B6DFD] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          to="/learning"
        >
          <span>{copy.action}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <img
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 right-0 hidden h-[92%] w-[46%] object-contain object-bottom sm:block xl:right-2 xl:w-[48%]"
        src={learningCharacter}
      />
    </section>
  )
}

export default StartBanner
