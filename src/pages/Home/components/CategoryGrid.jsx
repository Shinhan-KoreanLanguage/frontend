import { Link } from 'react-router'
import { LuBookMarked, LuCompass } from 'react-icons/lu'

function CategoryGrid({ categories, copy }) {
  const iconStyles = {
    blue: 'bg-blue-50 text-[#2f78ff]',
    green: 'bg-emerald-50 text-[#17b967]',
    orange: 'bg-orange-50 text-orange-500',
    purple: 'bg-violet-50 text-violet-500',
  }

  const categoryGroups = [
    {
      id: 'language',
      Icon: LuBookMarked,
      items: categories.slice(0, 2),
      ...copy.groups.language,
    },
    {
      id: 'culture',
      Icon: LuCompass,
      items: categories.slice(2),
      ...copy.groups.culture,
    },
  ]

  return (
    <div className="category-groups">
      {categoryGroups.map((group) => {
        const { Icon: GroupIcon } = group

        return (
          <section
            aria-labelledby={`category-group-${group.id}`}
            className={`category-group category-group--${group.id}`}
            key={group.id}
          >
            <header className="category-group__header">
              <span aria-hidden="true" className="category-group__icon">
                <GroupIcon focusable="false" />
              </span>
              <span>
                <span className="category-group__eyebrow">{group.eyebrow}</span>
                <h2 className="category-group__title" id={`category-group-${group.id}`}>
                  {group.title}
                </h2>
                <p className="category-group__description">{group.description}</p>
              </span>
            </header>

            <div className="category-group__cards">
              {group.items.map((item) => {
                const { Icon } = item
                const CardElement = item.isReady === false ? 'button' : Link
                const navigationProps = item.isReady === false
                  ? { disabled: true, type: 'button' }
                  : { to: item.path }

                return (
                  <CardElement
                    aria-label={item.isReady === false ? copy.readyAria(item.title) : undefined}
                    className={`category-card category-card--${item.variant} group${item.isReady === false ? ' category-card--disabled' : ''}`}
                    key={item.path}
                    {...navigationProps}
                  >
                    <span className="category-card__top">
                      <span aria-hidden="true" className={`category-card__icon ${iconStyles[item.variant]}`}>
                        <Icon focusable="false" />
                      </span>
                      <span aria-hidden="true" className="category-card__arrow">
                        {item.isReady === false ? '···' : '→'}
                      </span>
                    </span>
                    <span>
                      <span className="category-card__title">{item.title}</span>
                      <span className="category-card__description">
                        {item.description}
                      </span>
                    </span>
                  </CardElement>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export default CategoryGrid
