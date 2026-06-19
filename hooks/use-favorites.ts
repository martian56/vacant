'use client'

import { useCallback } from 'react'
import { usePersistentList } from './use-persistent-list'

const STORAGE_KEY = 'vacant.favorites'

export function useFavorites() {
  const [favorites, setFavorites] = usePersistentList(STORAGE_KEY)

  const toggle = useCallback(
    (domain: string) => {
      setFavorites((prev) =>
        prev.includes(domain) ? prev.filter((entry) => entry !== domain) : [domain, ...prev],
      )
    },
    [setFavorites],
  )

  const remove = useCallback(
    (domain: string) => {
      setFavorites((prev) => prev.filter((entry) => entry !== domain))
    },
    [setFavorites],
  )

  return { favorites, toggle, remove }
}
