'use client'

import { useCallback } from 'react'
import { usePersistentList } from './use-persistent-list'

const STORAGE_KEY = 'vacant.history'
const MAX_ENTRIES = 8

export function useHistory() {
  const [history, setHistory] = usePersistentList(STORAGE_KEY)

  const push = useCallback(
    (query: string) => {
      const trimmed = query.trim()
      if (!trimmed) return
      setHistory((prev) =>
        [trimmed, ...prev.filter((entry) => entry !== trimmed)].slice(0, MAX_ENTRIES),
      )
    },
    [setHistory],
  )

  const clear = useCallback(() => setHistory(() => []), [setHistory])

  return { history, push, clear }
}
