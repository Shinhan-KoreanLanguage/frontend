function AccordionItem({ children, id, isOpen, onToggle, title }) {
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`

  return (
    <div className={`mypage__setting${isOpen ? ' is-open' : ''}`}>
      <button
        aria-controls={panelId}
        aria-expanded={isOpen}
        className="mypage__setting-row"
        id={buttonId}
        onClick={() => onToggle(id)}
        type="button"
      >
        <span>{title}</span>
        <span aria-hidden="true" className="mypage__chevron">
          {isOpen ? '⌃' : '⌄'}
        </span>
      </button>

      {isOpen && (
        <div
          aria-labelledby={buttonId}
          className="mypage__setting-panel"
          id={panelId}
          role="region"
        >
          {children}
        </div>
      )}
    </div>
  )
}

export default AccordionItem
