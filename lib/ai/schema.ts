import { z } from 'zod'

export const slotOptionsSchema = z.object({
  options: z.array(z.string()).min(1),
})

export const namedCandidatesSchema = z.object({
  candidates: z
    .array(
      z.object({
        domain: z.string(),
        rationale: z.string(),
        brandability: z.number().min(1).max(5),
      }),
    )
    .min(1),
})
