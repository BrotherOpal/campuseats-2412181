import { describe, it, expect } from 'vitest'
import { filterByCategory } from '../features.js'

const items = [
  { id: '1', name: 'Nasi Lemak', category: 'Rice' },
  { id: '2', name: 'Teh Tarik', category: 'Drinks' },
]

describe('filterByCategory', () => {
  it('filters to a single category', () => {
    expect(filterByCategory(items, 'Rice')).toEqual([items[0]])
  })

  it('returns all items for All', () => {
    expect(filterByCategory(items, 'All')).toEqual(items)
  })

  it('returns an empty list for an unknown category', () => {
    expect(filterByCategory(items, 'Desserts')).toEqual([])
  })
})
