'use client'

import { useCallback, useSyncExternalStore } from 'react'

const EMPTY: string[] = []
const cache = new Map<string, string[]>()
const listeners = new Map<string, Set<() => void>>()

function readStorage(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key)
    const parsed = raw ? (JSON.parse(raw) as unknown) : null
    return Array.isArray(parsed) ? (parsed as string[]) : []
  } catch {
    return []
  }
}

function safeWrite(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    return
  }
}

function getSnapshot(key: string): string[] {
  if (!cache.has(key)) cache.set(key, readStorage(key))
  return cache.get(key) ?? EMPTY
}

function emit(key: string): void {
  listeners.get(key)?.forEach((listener) => listener())
}

function subscribe(key: string, listener: () => void): () => void {
  const set = listeners.get(key) ?? new Set<() => void>()
  listeners.set(key, set)
  set.add(listener)

  const onStorage = (event: StorageEvent) => {
    if (event.key === key) {
      cache.set(key, readStorage(key))
      emit(key)
    }
  }
  window.addEventListener('storage', onStorage)

  return () => {
    set.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

function write(key: string, next: string[]): void {
  cache.set(key, next)
  if (typeof window !== 'undefined') safeWrite(key, JSON.stringify(next))
  emit(key)
}

type SetList = (updater: (prev: string[]) => string[]) => void

export function usePersistentList(key: string): [string[], SetList] {
  const value = useSyncExternalStore(
    useCallback((listener: () => void) => subscribe(key, listener), [key]),
    useCallback(() => getSnapshot(key), [key]),
    () => EMPTY,
  )

  const setValue = useCallback<SetList>(
    (updater) => {
      write(key, updater(getSnapshot(key)))
    },
    [key],
  )

  return [value, setValue]
}
