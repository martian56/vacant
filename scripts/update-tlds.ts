import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const SOURCE = 'https://data.iana.org/rdap/dns.json'

async function main() {
  const response = await fetch(SOURCE)
  if (!response.ok) {
    throw new Error(`Failed to fetch RDAP bootstrap (${response.status})`)
  }

  const data = (await response.json()) as { services?: unknown }
  if (!Array.isArray(data.services)) {
    throw new Error('Unexpected RDAP bootstrap format')
  }

  const target = join(import.meta.dirname, '..', 'lib', 'tlds.json')
  await writeFile(target, JSON.stringify(data.services))
  console.log(`Wrote ${data.services.length} RDAP services to lib/tlds.json`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
