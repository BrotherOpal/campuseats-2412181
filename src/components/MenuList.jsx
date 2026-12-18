import { useEffect, useState } from 'react'
import MenuItemCard from './MenuItemCard.jsx'
import CategoryFilter from './CategoryFilter.jsx'
import { useCart } from '../hooks/useCart.js'

function MenuList({ items, selectedCategory, onSelectCategory }) {
  const { addToCart } = useCart()
  const [categories, setCategories] = useState(['All'])

  useEffect(() => {
    setCategories((prev) => {
      const next = new Set(prev)
      for (const item of items) {
        if (item.category) next.add(item.category)
      }
      return Array.from(next)
    })
  }, [items])

  if (items.length === 0) {
    return (
      <div>
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
        />
        <p className="muted">No items in “{selectedCategory}”.</p>
      </div>
    )
  }

  return (
    <div>
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />
      <div className="grid">
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
        ))}
      </div>
    </div>
  )
}

export default MenuList
