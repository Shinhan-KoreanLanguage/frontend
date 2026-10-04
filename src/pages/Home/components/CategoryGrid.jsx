import { Link } from 'react-router'

function CategoryGrid({ categories, copy }) {
  const iconStyles = {
    blue: 'bg-blue-50 text-[#2f78ff]',
    green: 'bg-emerald-50 text-[#17b967]',
    orange: 'bg-orange-50 text-orange-500',
    purple: 'bg-violet-50 text-violet-500',
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {categories.map((item) => {
        const { Icon } = item
        const CardElement = item.isReady === false ? 'button' : Link
        const navigationProps = item.isReady === false
          ? { disabled: true, type: 'button' }
          : { to: item.path }

        return (
          <CardElement
            aria-label={item.isReady === false ? copy.readyAria(item.title) : undefined}
            className={`category-card group flex min-h-[176px] flex-col items-center justify-between rounded-[16px] border border-gray-100 bg-white p-4 text-center shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-[190px] xl:h-[208px]${item.isReady === false ? ' category-card--disabled' : ''}`}
            key={item.path}
            {...navigationProps}
          >
            <span aria-hidden="true" className={`flex size-14 items-center justify-center rounded-full transition-colors ${iconStyles[item.variant]}`}>
              <Icon className="size-7" focusable="false" />
            </span>
            <span className="space-y-1">
              <span className="block text-sm font-bold text-gray-800">
                {item.title}
              </span>
              <span className="block text-[11px] leading-tight text-gray-400">
                {item.description}
              </span>
            </span>
            <span aria-hidden="true" className="text-sm font-semibold text-blue-500 transition-transform group-hover:translate-x-1">
              {item.isReady === false ? copy.ready : '→'}
            </span>
          </CardElement>
        )
      })}
    </div>
  )
}

export default CategoryGrid
