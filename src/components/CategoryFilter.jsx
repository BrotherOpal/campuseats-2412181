function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '0.5rem',
        marginBottom: '1.25rem',
        overflowX: 'auto',
      }}
      role="group"
      aria-label="Filter menu by category"
    >
      {categories.map((category) => {
        const isActive = category === selectedCategory
        return (
          <button
            key={category}
            type="button"
            className={isActive ? 'btn btn-primary' : 'btn'}
            aria-pressed={isActive}
            onClick={() => onSelectCategory(category)}
            style={{
              width: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              padding: '0.45rem 0.9rem',
            }}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}

export default CategoryFilter