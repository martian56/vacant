type Entry<V> = { value: V; expiresAt: number }

export class TtlCache<K, V> {
  private store = new Map<K, Entry<V>>()

  constructor(
    private maxEntries: number,
    private ttlMs: number,
  ) {}

  get(key: K): V | undefined {
    const entry = this.store.get(key)
    if (!entry) return undefined

    if (entry.expiresAt <= Date.now()) {
      this.store.delete(key)
      return undefined
    }

    this.store.delete(key)
    this.store.set(key, entry)
    return entry.value
  }

  set(key: K, value: V): void {
    this.store.delete(key)
    this.store.set(key, { value, expiresAt: Date.now() + this.ttlMs })

    while (this.store.size > this.maxEntries) {
      const oldest = this.store.keys().next().value
      if (oldest === undefined) break
      this.store.delete(oldest)
    }
  }

  has(key: K): boolean {
    return this.get(key) !== undefined
  }

  get size(): number {
    return this.store.size
  }
}
