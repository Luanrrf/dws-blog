import { useEffect, useState } from "react"

interface StoredData<T> {
  value: T
  timestamp: number
}

export function useFetch<T>(
  key: string,
  fetcher: () => Promise<T>,
  cacheTime = 1000 * 60 * 60
) {
  const getStoredData = (): T | null => {
    const item = localStorage.getItem(key)
    if (!item) return null

    try {
      const parsed = JSON.parse(item) as StoredData<T>
      const isExpired = Date.now() - parsed.timestamp > cacheTime
      if (isExpired) {
        localStorage.removeItem(key)
        return null
      }
      return parsed.value
    } catch {
      localStorage.removeItem(key)
      return null
    }
  }

  const [data, setData] = useState<T | null>(getStoredData)
  const [loading, setLoading] = useState(!getStoredData())
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const stored = getStoredData()
    if (stored) return

    let isMounted = true
    setLoading(true)
    setError(null)

    fetcher()
      .then((response) => {
        if (!isMounted) return
        const payload: StoredData<T> = {
          value: response,
          timestamp: Date.now(),
        }
        localStorage.setItem(key, JSON.stringify(payload))
        setData(response)
      })
      .catch((err) => {
        if (isMounted) setError(err.message ?? "Error fetching data")
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })

    return () => {
      isMounted = false
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, fetcher])

  return { data, loading, error }
}
