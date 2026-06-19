export type LimitedRunner = <T>(task: () => Promise<T>) => Promise<T>

export function createLimiter(maxConcurrent: number): LimitedRunner {
  let active = 0
  const queue: Array<() => void> = []

  const next = () => {
    if (active >= maxConcurrent) return
    const start = queue.shift()
    if (!start) return
    active += 1
    start()
  }

  return function run<T>(task: () => Promise<T>): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      queue.push(() => {
        task()
          .then(resolve, reject)
          .finally(() => {
            active -= 1
            next()
          })
      })
      next()
    })
  }
}
