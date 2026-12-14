import { useMemo } from 'react'
import MenuItemCard from './MenuItemCard.jsx'
import CategoryFilter from './CategoryFilter.jsx'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

// MenuList gets addToCart from context instead of an onAdd prop.
function MenuList({ items }) {
  const { addToCart } = useCart()
  const { user } = useAuth()
  const storageKey = user ? `ce-category-${user.uid}` : null
  const [selectedCategory, setSelectedCategory] = useLocalStorage(storageKey, 'All')

  const categories = useMemo(() => {
    const uniqueCategories = new Set(
      items.map((item) => item.category).filter(Boolean)
    )
    return ['All', ...uniqueCategories]
  }, [items])

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : 'All'

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return items
    return items.filter((item) => item.category === activeCategory)
  }, [items, activeCategory])

  if (items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>
  }

  return (
    <div>
      <CategoryFilter
        categories={categories}
        selectedCategory={activeCategory}
        onSelectCategory={setSelectedCategory}
      />

      {filteredItems.length === 0 ? (
        <p className="muted">No items in “{activeCategory}”.</p>
      ) : (
        <div className="grid">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
          ))}
        </div>
      )}
    </div>
  )
}

export default MenuList