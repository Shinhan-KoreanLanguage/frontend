import { Link } from 'react-router'

const variantStyles = {
  word: {
    card: 'h-[208px] p-3',
    title: 'mt-3 line-clamp-2 min-h-12 text-base leading-6',
    description: 'mt-1 line-clamp-2 min-h-10 text-sm leading-5',
  },
  sentence: {
    card: 'h-[208px] p-3',
    title: 'mt-3 line-clamp-2 min-h-12 text-base leading-6',
    description: 'mt-1 line-clamp-2 min-h-10 text-sm leading-5',
  },
}

function WrongAnswerCard({
  actionLabel,
  badgeLabel,
  categoryLabel,
  description,
  levelLabel,
  title,
  to,
  variant = 'sentence',
}) {
  const styles = variantStyles[variant] ?? variantStyles.sentence

  return (
    <article
      className={`flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white shadow-sm ${styles.card}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="w-fit rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-600">
          {badgeLabel ?? levelLabel}
        </span>

        {categoryLabel && (
          <span className="w-fit rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
            {categoryLabel}
          </span>
        )}
      </div>

      <h3 className={`${styles.title} font-bold text-slate-950`}>
        {title}
      </h3>

      {description && (
        <p className={`${styles.description} text-slate-500`}>
          {description}
        </p>
      )}

      <Link
        className="mt-auto inline-flex h-8 w-full shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600 transition hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        to={to}
      >
        {actionLabel}
      </Link>
    </article>
  )
}

export default WrongAnswerCard
