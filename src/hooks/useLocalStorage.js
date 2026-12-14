import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [stored, setStored] = useState(() => {
    if (!key) return { key, value: initialValue }
    try {
      const saved = localStorage.getItem(key)
      return { key, value: saved !== null ? JSON.parse(saved) : initialValue }
    } catch {
      return { key, value: initialValue }
    }
  })

  // If the key changed (login, logout, or switched user), read the new key's value
  let value = stored.value
  if (stored.key !== key) {
    if (!key) {
      value = initialValue
    } else {
      try {
        const saved = localStorage.getItem(key)
        value = saved !== null ? JSON.parse(saved) : initialValue
      } catch {
        value = initialValue
      }
    }
    setStored({ key, value })
  }

  useEffect(() => {
    if (!key) return
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage full or blocked: keep working in memory
    }
  }, [key, value])

  function setValue(next) {
    setStored((prev) => ({
      key,
      value: typeof next === 'function' ? next(prev.value) : next,
    }))
  }

  return [value, setValue]
}