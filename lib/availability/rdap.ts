import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import axios from 'axios'

type RdapService = [string[], string[]]

let services: RdapService[] | null = null

function loadServices(): RdapService[] {
  if (services) return services
  const path = join(process.cwd(), 'lib', 'tlds.json')
  services = JSON.parse(readFileSync(path, 'utf-8')) as RdapService[]
  return services
}

export function getRdapUrl(tld: string): string | null {
  const entry = loadServices().find(([tlds]) => tlds.includes(tld))
  if (!entry) return null
  const url = entry[1][0]
  return url ? url.replace(/\/+$/, '') : null
}

export async function checkRdap(domain: string, rdapUrl: string): Promise<'available' | 'taken'> {
  try {
    await axios.get(`${rdapUrl}/domain/${domain}`, { timeout: 10000 })
    return 'taken'
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return 'available'
    }
    throw error
  }
}
