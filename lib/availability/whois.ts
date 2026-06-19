import { lookup } from 'whois'

function whoisLookup(address: string): Promise<string> {
  return new Promise((resolve, reject) => {
    lookup(address, (error, data) => {
      if (error) {
        reject(error)
        return
      }
      resolve(typeof data === 'string' ? data : JSON.stringify(data))
    })
  })
}

const AVAILABLE_MARKERS = [
  'no match for',
  'not found',
  'no entries found',
  'no data found',
  'no object found',
  'status: available',
  'domain status: available',
  'domain not found',
]

const REGISTERED_MARKERS = [
  'domain name:',
  'registry domain id:',
  'registrar:',
  'creation date:',
  'created:',
  'registered on:',
  'registrant name:',
  'registrant organization:',
  'name server:',
  'nserver:',
  'expiry date:',
  'expires:',
]

export function interpretWhois(response: string): 'available' | 'taken' {
  const text = response.toLowerCase()
  if (AVAILABLE_MARKERS.some((marker) => text.includes(marker))) return 'available'
  if (REGISTERED_MARKERS.some((marker) => text.includes(marker))) return 'taken'
  return 'taken'
}

export async function checkWhois(domain: string): Promise<'available' | 'taken'> {
  const response = await whoisLookup(domain)
  return interpretWhois(response)
}
