export type Registrar = { name: string; buildUrl: (domain: string) => string }

export function porkbunUrl(domain: string): string {
  return `https://porkbun.com/checkout/search?q=${encodeURIComponent(domain)}`
}

export function namecheapUrl(domain: string): string {
  return `https://www.namecheap.com/domains/registration/results/?domain=${encodeURIComponent(domain)}`
}

export const REGISTRARS: Registrar[] = [
  { name: 'Porkbun', buildUrl: porkbunUrl },
  { name: 'Namecheap', buildUrl: namecheapUrl },
]
