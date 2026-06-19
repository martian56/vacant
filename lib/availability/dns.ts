import { promises as dns } from 'node:dns'

export async function checkDns(domain: string): Promise<'taken' | null> {
  try {
    const addresses = await dns.resolve(domain, 'A')
    return addresses.length > 0 ? 'taken' : null
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code
    if (code === 'ENOTFOUND' || code === 'ENODATA') return null
    throw error
  }
}
