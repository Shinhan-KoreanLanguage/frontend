import { Link } from 'react-router'

const variantStyles = {
  word: {
    card: 'min-h-[138px] p-3',
    title: 'mt-2 truncate text-base',
    description: 'mt-1 truncate text-sm',
  },
  sentence: {
    card: 'h-[208px] p-3',
    title: 'mt-3 line-clamp-2 min-h-12 text-base leading-6',
    description: 'mt-1 line-clamp-2 min-h-10 text-sm leading-5',
  },
}

function LearningContentCard({
  actionLabel,
  badgeLabel,
  description,
  levelLabel,
  title,
  to,
  variant = 'word',
}) {
  const styles = variantStyles[variant] ?? variantStyles.word
  const actionClassName =
    'mt-auto inline-flex h-8 w-full shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-600 transition hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'

  return (
    <article className={`flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white shadow-sm ${styles.card}`}>
      <span className="w-fit rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-600">
        {badgeLabel ?? levelLabel}
      </span>
      <h3 className={`${styles.title} font-bold text-slate-950`}>
        {title}
      </h3>
      {description && (
        <p className={`${styles.description} text-slate-500`}>
          {description}
        </p>
      )}

      {to ? (
        <Link className={actionClassName} to={to}>
          {actionLabel}
        </Link>
      ) : (
        <button className={actionClassName} type="button">
          {actionLabel}
        </button>
      )}
    </article>
  )
}

export default LearningContentCard
