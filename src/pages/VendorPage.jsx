import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import { useAuth } from '../hooks/useAuth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { filterByCategory } from '../features.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function VendorPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const storageKey = user ? `ce-category-${user.uid}` : null
  const [selectedCategory, setSelectedCategory] = useLocalStorage(storageKey, 'All')
  const { vendor, menu, loading, error } = useVendor(id, selectedCategory)

  const items = useMemo(() => {
    if (!vendor) return []
    const mapped = menu.map((item) => ({
      ...item,
      vendorName: vendor.name,
      vendorOwnerUid: vendor.ownerUid ?? null,
    }))
    return filterByCategory(mapped, selectedCategory)
  }, [menu, vendor, selectedCategory])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">There is no vendor called “{id}”. <Link to="/">Back to vendors</Link></p>
      </section>
    )
  }

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <MenuList
        items={items}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
    </section>
  )
}

export default VendorPage
