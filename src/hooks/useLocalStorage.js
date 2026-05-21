import { useEffect, useState, useCallback } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw === null) return typeof initialValue === 'function' ? initialValue() : initialValue
      return JSON.parse(raw)
    } catch {
      return typeof initialValue === 'function' ? initialValue() : initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {}
  }, [key, value])

  const reset = useCallback(() => {
    localStorage.removeItem(key)
    setValue(typeof initialValue === 'function' ? initialValue() : initialValue)
  }, [key, initialValue])

  return [value, setValue, reset]
}
