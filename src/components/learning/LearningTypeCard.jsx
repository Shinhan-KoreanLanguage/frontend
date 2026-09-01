import { LuArrowRight } from 'react-icons/lu'
import { Link } from 'react-router'

const iconStyles = {
  blue: 'bg-blue-50 text-[#2f78ff]',
  green: 'bg-emerald-50 text-[#17b967]',
  orange: 'bg-orange-50 text-orange-500',
  purple: 'bg-violet-50 text-violet-500',
}

function LearningTypeCard({
  ariaLabel,
  description,
  disabled = false,
  Icon,
  layout = 'default',
  showArrow = true,
  title,
  to,
  variant,
}) {
  const CardElement = disabled ? 'button' : Link
  const navigationProps = disabled
    ? { disabled: true, type: 'button' }
    : { to }
  const isCultureCard = layout === 'culture'

  return (
    <CardElement
      aria-label={ariaLabel}
      className={`group flex w-full min-w-0 flex-col items-center rounded-2xl border border-slate-200 bg-white text-center shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
        isCultureCard
          ? 'h-[270px] px-5 py-7 sm:h-[300px] sm:px-6 sm:py-8'
          : 'min-h-[270px] px-6 py-7 sm:min-h-[300px] sm:px-8 sm:py-8'
      } ${
        disabled
          ? 'cursor-default'
          : 'hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md'
      }`}
      {...navigationProps}
    >
      <span
        aria-hidden="true"
        className={`flex size-20 shrink-0 items-center justify-center rounded-full sm:size-24 ${iconStyles[variant]}`}
      >
        <Icon className="size-10 sm:size-12" focusable="false" />
      </span>

      <span className="mt-5 block text-xl font-bold tracking-[-0.02em] text-slate-950 sm:text-2xl">
        {title}
      </span>
      <span className="mt-2 block text-sm leading-6 text-slate-500">
        {description}
      </span>

      {showArrow && (
        <LuArrowRight
          aria-hidden="true"
          className="mt-auto size-6 text-[#2f78ff] transition-transform group-hover:translate-x-1"
          focusable="false"
        />
      )}
    </CardElement>
  )
}

export default LearningTypeCard
