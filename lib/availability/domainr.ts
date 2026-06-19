import axios from 'axios'

type DomainrStatus = { domain: string; status: string }

export async function checkDomainr(domain: string): Promise<'available' | 'taken' | null> {
  const apiKey = process.env.DOMAINR_RAPIDAPI_KEY
  if (!apiKey) return null

  try {
    const { data } = await axios.get('https://domainr.p.rapidapi.com/v2/status', {
      params: { domain },
      headers: {
        'x-rapidapi-key': apiKey,
        'x-rapidapi-host': 'domainr.p.rapidapi.com',
      },
      timeout: 10000,
    })

    const statuses = Array.isArray(data?.status) ? (data.status as DomainrStatus[]) : []
    const entry = statuses.find((item) => item.domain === domain)
    if (!entry) return 'taken'
    return entry.status.includes('undelegated') ? 'available' : 'taken'
  } catch {
    return null
  }
}
