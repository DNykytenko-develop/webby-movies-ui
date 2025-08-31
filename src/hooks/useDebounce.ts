import { useEffect, useState } from 'react'

export const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

export const useDebouncedSearch = (searchValue: string, delay: number = 500) => {
  const debouncedValue = useDebounce(searchValue, delay)
  const [isDebouncing, setIsDebouncing] = useState(false)

  useEffect(() => {
    if (searchValue !== debouncedValue) {
      setIsDebouncing(true)
    } else {
      setIsDebouncing(false)
    }
  }, [searchValue, debouncedValue])

  return {
    debouncedValue,
    isDebouncing
  }
}